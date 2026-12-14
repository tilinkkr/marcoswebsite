import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/audit";
import { getAdmin } from "@/lib/auth/admin";
import { invalidateBlockedIpCache } from "@/lib/security/ops";
import { hashIp, isSameOrigin, readJsonWithLimit } from "@/lib/security/request";
import { maskIpAddress } from "@/lib/security/threat-detector";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const createBlockSchema = z
  .object({
    ip_hash: z
      .string()
      .trim()
      .regex(/^[a-f0-9]{64}$/i)
      .optional(),
    raw_ip: z.string().trim().min(3).max(64).optional(),
    ip_masked: z.string().trim().max(48).nullable().optional(),
    reason: z.string().trim().min(3).max(240),
    hours: z.number().int().min(1).max(8760).nullable().optional(),
  })
  .refine((v) => Boolean(v.ip_hash || v.raw_ip), {
    message: "Provide an IP hash or IP address to block",
  });

const toggleBlockSchema = z.object({
  id: z.uuid(),
  active: z.boolean(),
});

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }
  const admin = await getAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const read = await readJsonWithLimit(request, 2_048);
  if (!read.ok) {
    return NextResponse.json(
      { error: "Invalid payload" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsed = createBlockSchema.safeParse(read.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Provide a valid IP or IP hash and reason." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const resolvedHash =
    parsed.data.ip_hash?.toLowerCase() ??
    (parsed.data.raw_ip ? hashIp(parsed.data.raw_ip) : null);
  if (!resolvedHash) {
    return NextResponse.json(
      { error: "AUDIT_IP_HASH_SALT is not configured for raw IP hashing." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const client = createSupabaseAdminClient();
  if (!client) {
    return NextResponse.json(
      { error: "Service unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const expiresAt = parsed.data.hours
    ? new Date(Date.now() + parsed.data.hours * 3600 * 1000).toISOString()
    : null;

  const { data, error } = await client
    .from("security_blocked_ips")
    .upsert(
      {
        ip_hash: resolvedHash,
        ip_masked:
          parsed.data.ip_masked ??
          (parsed.data.raw_ip ? maskIpAddress(parsed.data.raw_ip) : null),
        reason: parsed.data.reason,
        active: true,
        blocked_by: admin.userId,
        expires_at: expiresAt,
      },
      { onConflict: "ip_hash" },
    )
    .select("id,ip_hash,ip_masked,reason,active,expires_at,created_at")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Could not save IP block" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  invalidateBlockedIpCache(resolvedHash);

  await writeAuditEvent(request, admin, {
    action: "security_ip_blocked",
    entityType: "security_blocked_ips",
    entityId: data.id,
    metadata: { ip_masked: data.ip_masked, reason: data.reason, expires_at: expiresAt },
  });

  return NextResponse.json(
    { block: data },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}

export async function PATCH(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }
  const admin = await getAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const read = await readJsonWithLimit(request, 2_048);
  if (!read.ok) {
    return NextResponse.json(
      { error: "Invalid payload" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }
  const parsed = toggleBlockSchema.safeParse(read.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid fields" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const client = createSupabaseAdminClient();
  if (!client) {
    return NextResponse.json(
      { error: "Service unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const { data, error } = await client
    .from("security_blocked_ips")
    .update({ active: parsed.data.active })
    .eq("id", parsed.data.id)
    .select("id,ip_hash,active")
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json(
      { error: "Could not update block entry" },
      { status: error ? 500 : 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  invalidateBlockedIpCache(String(data.ip_hash));

  await writeAuditEvent(request, admin, {
    action: parsed.data.active ? "security_ip_reblocked" : "security_ip_unblocked",
    entityType: "security_blocked_ips",
    entityId: data.id,
  });

  return NextResponse.json(
    { updated: data },
    { headers: { "Cache-Control": "no-store" } },
  );
}

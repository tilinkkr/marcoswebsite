import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/audit";
import { getClientIp, hashIp } from "@/lib/security/request";
import { guardPublicMutation } from "@/lib/security/route-guards";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const handoffSchema = z.object({
  placement: z.string().trim().min(1).max(160),
  page_path: z.string().trim().min(1).max(240),
  intent_tag: z.string().trim().max(80).nullable().optional(),
  caption_variant: z.string().trim().max(120).nullable().optional(),
  device: z.enum(["mobile", "tablet", "desktop"]),
  referrer: z.string().trim().max(160).nullable().optional(),
});

export async function POST(request: NextRequest) {
  const blocked = await guardPublicMutation(request, {
    key: "desk-handoff",
    maxBytes: 2_048,
    requests: 40,
  });
  if (blocked) return blocked;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const parsed = handoffSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  const client = createSupabaseAdminClient();
  if (!client) {
    // Silent 202 in local/CI without Supabase credentials so smoke tests stay clean.
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const data = parsed.data;
  const ipHash = hashIp(getClientIp(request));
  const row = {
    placement: data.placement,
    page_path: data.page_path,
    intent_tag: data.intent_tag ?? null,
    caption_variant: data.caption_variant ?? null,
    device: data.device,
    referrer: data.referrer ?? null,
    ip_hash: ipHash,
  };

  const { error } = await client.from("desk_handoff_events").insert(row);

  // Zero-downtime fallback: if the dedicated migration has not been applied yet,
  // record cleanly inside existing audit_events so Day-1 click telemetry works immediately.
  if (error && (error.code === "42P01" || error.code === "PGRST205")) {
    await writeAuditEvent(request, null, {
      action: "desk_handoff",
      entityType: "whatsapp_cta",
      metadata: {
        placement: row.placement,
        page_path: row.page_path,
        intent_tag: row.intent_tag,
        caption_variant: row.caption_variant,
        device: row.device,
        referrer: row.referrer,
      },
    });
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}

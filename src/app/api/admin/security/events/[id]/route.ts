import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/audit";
import { getAdmin } from "@/lib/auth/admin";
import { isSameOrigin, readJsonWithLimit } from "@/lib/security/request";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type Context = { params: Promise<{ id: string }> };

const uuidSchema = z.uuid();
const patchSchema = z.object({
  status: z.enum(["unsolved", "investigating", "solved"]).optional(),
  severity: z.enum(["critical", "high", "medium", "low"]).optional(),
  resolution_note: z.string().trim().max(500).nullable().optional(),
});

export async function PATCH(request: NextRequest, { params }: Context) {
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

  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json(
      { error: "Invalid event ID" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const read = await readJsonWithLimit(request, 4_096);
  if (!read.ok) {
    return NextResponse.json(
      { error: "Invalid payload" },
      { status: read.tooLarge ? 413 : 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsed = patchSchema.safeParse(read.data);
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

  const updates: Record<string, unknown> = {};
  if (parsed.data.status !== undefined) {
    updates.status = parsed.data.status;
    updates.resolved_by = parsed.data.status === "solved" ? admin.userId : null;
    updates.resolved_at =
      parsed.data.status === "solved" ? new Date().toISOString() : null;
  }
  if (parsed.data.severity !== undefined) {
    updates.severity = parsed.data.severity;
  }
  if (parsed.data.resolution_note !== undefined) {
    updates.resolution_note = parsed.data.resolution_note || null;
  }

  const { data, error } = await client
    .from("security_events")
    .update(updates)
    .eq("id", id)
    .select("id,status,severity,resolution_note,resolved_at")
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json(
      { error: "Could not update security event" },
      { status: error ? 500 : 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  await writeAuditEvent(request, admin, {
    action: "security_event_updated",
    entityType: "security_events",
    entityId: id,
    changedFields: Object.keys(updates),
    metadata: updates,
  });

  return NextResponse.json(
    { updated: data },
    { headers: { "Cache-Control": "no-store" } },
  );
}

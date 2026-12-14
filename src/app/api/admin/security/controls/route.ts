import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/audit";
import { getAdmin } from "@/lib/auth/admin";
import {
  invalidateSecurityControlsCache,
  recordSecurityEvent,
} from "@/lib/security/ops";
import { isSameOrigin, readJsonWithLimit } from "@/lib/security/request";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const controlsPatchSchema = z.object({
  lockdown_public_forms: z.boolean().optional(),
  strict_rate_limits: z.boolean().optional(),
  force_signout_all_admins: z.boolean().optional(),
  incident_banner_note: z.string().trim().max(300).nullable().optional(),
});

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
  const parsed = controlsPatchSchema.safeParse(read.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid control settings" },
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

  const updates: Record<string, unknown> = {
    updated_by: admin.userId,
  };
  if (parsed.data.lockdown_public_forms !== undefined) {
    updates.lockdown_public_forms = parsed.data.lockdown_public_forms;
  }
  if (parsed.data.strict_rate_limits !== undefined) {
    updates.strict_rate_limits = parsed.data.strict_rate_limits;
  }
  if (parsed.data.incident_banner_note !== undefined) {
    updates.incident_banner_note = parsed.data.incident_banner_note || null;
  }
  if (parsed.data.force_signout_all_admins) {
    updates.admin_session_min_iat = new Date().toISOString();
  }

  const { data, error } = await client
    .from("site_security_controls")
    .upsert({ id: "global", ...updates }, { onConflict: "id" })
    .select(
      "lockdown_public_forms,strict_rate_limits,admin_session_min_iat,incident_banner_note,updated_at",
    )
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Could not save security controls. Apply the latest Supabase migration first." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  invalidateSecurityControlsCache();

  await writeAuditEvent(request, admin, {
    action: "security_controls_updated",
    entityType: "site_security_controls",
    entityId: "global",
    changedFields: Object.keys(updates),
    metadata: updates,
  });

  void recordSecurityEvent(request, {
    severity: parsed.data.force_signout_all_admins ? "high" : "low",
    category: "admin_action",
    signature: parsed.data.force_signout_all_admins
      ? "admin:force-signout-all"
      : "admin:controls-updated",
    blocked: false,
    metadata: { admin: admin.displayName, ...updates },
  });

  return NextResponse.json(
    { controls: data },
    { headers: { "Cache-Control": "no-store" } },
  );
}

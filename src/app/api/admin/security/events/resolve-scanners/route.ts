import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { writeAuditEvent } from "@/lib/audit";
import { getAdmin } from "@/lib/auth/admin";
import { isSameOrigin } from "@/lib/security/request";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const AUTO_RESOLVE_SIGNATURES = [
  "probe:env-or-git",
  "probe:cms-scanner",
] as const;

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

  const client = createSupabaseAdminClient();
  if (!client) {
    return NextResponse.json(
      { error: "Service unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const nowIso = new Date().toISOString();
  const resolutionNote =
    "Auto-blocked (403) by Edge WAF. Automated dotfile/CMS scanner probe; Next.js/Vercel never serves .env, .git, or WordPress/PHP files.";

  const { data, error } = await client
    .from("security_events")
    .update({
      severity: "low",
      status: "solved",
      resolved_by: admin.userId,
      resolved_at: nowIso,
      resolution_note: resolutionNote,
    })
    .eq("blocked", true)
    .neq("status", "solved")
    .in("signature", [...AUTO_RESOLVE_SIGNATURES])
    .select("id");

  if (error) {
    return NextResponse.json(
      { error: "Could not bulk-resolve blocked scanner probes" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  const count = data?.length ?? 0;

  await writeAuditEvent(request, admin, {
    action: "security_events_bulk_resolved_scanners",
    entityType: "security_events",
    entityId: "scanner-probes",
    changedFields: ["severity", "status", "resolution_note"],
    metadata: { count, signatures: AUTO_RESOLVE_SIGNATURES },
  });

  return NextResponse.json(
    { resolvedCount: count },
    { headers: { "Cache-Control": "no-store" } },
  );
}

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { writeAuditEvent } from "@/lib/audit";
import { getAdmin } from "@/lib/auth/admin";
import { isSameOrigin } from "@/lib/security/request";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "Invalid request origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  const admin = await getAdmin();
  const client = await createSupabaseServerClient();
  if (client) {
    await client.auth.signOut();
  }

  if (admin) {
    await writeAuditEvent(request, admin, {
      action: "admin_logout",
      entityType: "admin_users",
      entityId: admin.userId,
    });
  }

  return NextResponse.json(
    { signedOut: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}

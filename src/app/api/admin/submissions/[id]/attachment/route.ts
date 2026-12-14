import { NextResponse } from "next/server";
import { z } from "zod";

import { getAdmin } from "@/lib/auth/admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type Context = { params: Promise<{ id: string }> };

const uuidSchema = z.uuid();

export async function GET(_: Request, { params }: Context) {
  const admin = await getAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } },
    );
  }
  const client = createSupabaseAdminClient();
  if (!client) {
    return NextResponse.json(
      { error: "Service unavailable" },
      { status: 503, headers: { "Cache-Control": "private, no-store" } },
    );
  }
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json(
      { error: "Invalid attachment identifier" },
      { status: 400, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  const { data } = await client
    .from("form_submissions")
    .select("form_type,attachment_path")
    .eq("id", id)
    .maybeSingle();
  if (!data?.attachment_path) {
    return NextResponse.json(
      { error: "Attachment not found" },
      { status: 404, headers: { "Cache-Control": "private, no-store" } },
    );
  }
  const bucket =
    data.form_type === "team_application" ? "team-resumes" : "payment-receipts";
  const { data: signed, error } = await client.storage
    .from(bucket)
    .createSignedUrl(data.attachment_path, 60, { download: true });
  if (error) {
    return NextResponse.json(
      { error: "Attachment unavailable" },
      { status: 500, headers: { "Cache-Control": "private, no-store" } },
    );
  }
  const redirect = NextResponse.redirect(signed.signedUrl, 307);
  redirect.headers.set("Cache-Control", "private, no-store");
  return redirect;
}

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { writeAuditEvent } from "@/lib/audit";
import { recordSecurityEvent, recordSiteIssue } from "@/lib/security/ops";
import { readJsonWithLimit } from "@/lib/security/request";
import { guardPublicMutation } from "@/lib/security/route-guards";
import { detectThreatInText } from "@/lib/security/threat-detector";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { contactSubmissionSchema } from "@/lib/validation/submissions";

export async function POST(request: NextRequest) {
  const blocked = await guardPublicMutation(request, {
    key: "contact",
    maxBytes: 12_000,
    requests: 5,
  });
  if (blocked) return blocked;

  const read = await readJsonWithLimit(request, 12_000);
  if (!read.ok) {
    return NextResponse.json(
      { error: read.tooLarge ? "Request is too large" : "Invalid contact form" },
      { status: read.tooLarge ? 413 : 400 },
    );
  }

  const threat = detectThreatInText(read.rawText);
  if (threat) {
    void recordSecurityEvent(request, {
      severity: threat.severity,
      category: threat.category,
      signature: `contact-form:${threat.signature}`,
      payloadSnippet: threat.snippet,
      blocked: true,
    });
    return NextResponse.json(
      { error: "Submission rejected by security filter" },
      { status: 400 },
    );
  }

  const parsed = contactSubmissionSchema.safeParse(read.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid contact form" },
      { status: 400 },
    );
  }
  if (parsed.data.website) {
    return NextResponse.json({ accepted: true }, { status: 202 });
  }

  const client = createSupabaseAdminClient();
  if (!client) {
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }

  const { data, error } = await client
    .from("form_submissions")
    .insert({
      form_type: "contact",
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      payload: {
        topic: parsed.data.topic,
        message: parsed.data.message,
      },
    })
    .select("id")
    .single();

  if (error) {
    void recordSiteIssue({
      source: "db_error",
      severity: "critical",
      routePath: "/api/forms/contact",
      message: "Failed to save contact form submission",
      detail: error.message,
    });
    return NextResponse.json(
      { error: "Could not save message" },
      { status: 500 },
    );
  }
  await writeAuditEvent(request, null, {
    action: "contact_received",
    entityType: "form_submissions",
    entityId: data.id,
    metadata: { form_type: "contact" },
  });
  return NextResponse.json({ accepted: true }, { status: 201 });
}

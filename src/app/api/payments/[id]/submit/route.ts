import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/lib/audit";
import { recordSiteIssue } from "@/lib/security/ops";
import { readJsonWithLimit } from "@/lib/security/request";
import { guardPublicMutation } from "@/lib/security/route-guards";
import { isAllowedReceipt } from "@/lib/security/uploads";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { paymentSubmissionSchema } from "@/lib/validation/submissions";

type Context = { params: Promise<{ id: string }> };

const uuidSchema = z.uuid();

export async function POST(request: NextRequest, { params }: Context) {
  const blocked = await guardPublicMutation(request, {
    key: "payment",
    maxBytes: 2_900_000,
    requests: 6,
  });
  if (blocked) return blocked;

  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) {
    return NextResponse.json(
      { error: "Invalid payment submission" },
      { status: 400 },
    );
  }

  const read = await readJsonWithLimit(request, 2_900_000);
  if (!read.ok) {
    return NextResponse.json(
      {
        error: read.tooLarge
          ? "Payment receipt is too large"
          : "Invalid payment submission",
      },
      { status: read.tooLarge ? 413 : 400 },
    );
  }

  const parsed = paymentSubmissionSchema.safeParse(read.data);
  const accessToken = request.headers.get("x-order-token");
  if (!parsed.success || !accessToken) {
    return NextResponse.json(
      { error: "Invalid payment submission" },
      { status: 400 },
    );
  }

  const client = createSupabaseAdminClient();
  if (!client)
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });

  const { data: payment } = await client
    .from("form_submissions")
    .select("id,payload,status")
    .eq("id", id)
    .eq("form_type", "payment")
    .maybeSingle();
  if (!payment || payment.status !== "new") {
    return NextResponse.json(
      { error: "Payment record not found" },
      { status: 404 },
    );
  }

  const expected = String(
    (payment.payload as Record<string, unknown>).access_token_hash ?? "",
  );
  const actual = createHash("sha256").update(accessToken).digest("hex");
  if (
    expected.length !== actual.length ||
    !timingSafeEqual(Buffer.from(expected), Buffer.from(actual))
  ) {
    return NextResponse.json({ error: "Invalid order token" }, { status: 403 });
  }

  let attachmentPath: string | null = null;
  if (parsed.data.screenshot_base64 && parsed.data.screenshot_content_type) {
    const bytes = Buffer.from(parsed.data.screenshot_base64, "base64");
    if (
      bytes.byteLength > 2_097_152 ||
      !isAllowedReceipt(bytes, parsed.data.screenshot_content_type)
    ) {
      return NextResponse.json(
        { error: "Unsupported payment receipt" },
        { status: 415 },
      );
    }
    const extension =
      parsed.data.screenshot_content_type === "image/png"
        ? "png"
        : parsed.data.screenshot_content_type === "image/webp"
          ? "webp"
          : "jpg";
    attachmentPath = `${new Date().getUTCFullYear()}/${randomUUID()}.${extension}`;
    const { error } = await client.storage
      .from("payment-receipts")
      .upload(attachmentPath, bytes, {
        contentType: parsed.data.screenshot_content_type,
        upsert: false,
      });
    if (error) {
      void recordSiteIssue({
        source: "api_error",
        severity: "critical",
        routePath: "/api/payments/[id]/submit",
        message: "Failed to upload payment receipt to Supabase storage",
        detail: error.message,
      });
      return NextResponse.json(
        { error: "Could not store receipt" },
        { status: 500 },
      );
    }
  }

  const originalPayload = payment.payload as Record<string, unknown>;
  const safePayload = { ...originalPayload };
  delete safePayload.access_token_hash;

  // Atomic conditional update prevents concurrent double-submission / TOCTOU races.
  const { data: updated, error } = await client
    .from("form_submissions")
    .update({
      status: "reviewing",
      attachment_path: attachmentPath,
      payload: {
        ...safePayload,
        reference_number: parsed.data.reference_number,
        submitted_at: new Date().toISOString(),
      },
    })
    .eq("id", id)
    .eq("status", "new")
    .select("id")
    .maybeSingle();

  if (error || !updated) {
    if (attachmentPath) {
      await client.storage.from("payment-receipts").remove([attachmentPath]);
    }
    if (error) {
      void recordSiteIssue({
        source: "db_error",
        severity: "critical",
        routePath: "/api/payments/[id]/submit",
        message: "Failed to update payment submission status",
        detail: error.message,
      });
      return NextResponse.json(
        { error: "Could not submit payment" },
        { status: 500 },
      );
    }
    return NextResponse.json(
      { error: "Payment was already submitted" },
      { status: 409 },
    );
  }

  await writeAuditEvent(request, null, {
    action: "payment_reference_submitted",
    entityType: "form_submissions",
    entityId: id,
    metadata: { has_receipt: Boolean(attachmentPath) },
  });
  return NextResponse.json({ accepted: true });
}

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { recordSecurityEvent, recordSiteIssue } from "@/lib/security/ops";
import { getSafeUserAgent, readJsonWithLimit } from "@/lib/security/request";
import { guardPublicMutation } from "@/lib/security/route-guards";
import { detectThreatInText } from "@/lib/security/threat-detector";

const healthIssueSchema = z.object({
  source: z.enum([
    "client_error",
    "unhandled_rejection",
    "error_boundary",
    "broken_asset",
  ]),
  route_path: z
    .string()
    .trim()
    .min(1)
    .max(240)
    .regex(/^\/[^\s<>]*$/),
  message: z.string().trim().min(3).max(320),
  detail: z.string().trim().max(1_200).nullable().optional(),
  device: z.enum(["mobile", "tablet", "desktop"]).optional(),
});

export async function POST(request: NextRequest) {
  const blocked = await guardPublicMutation(request, {
    key: "desk-health",
    maxBytes: 4_096,
    requests: 20,
  });
  if (blocked) return blocked;

  const read = await readJsonWithLimit(request, 4_096);
  if (!read.ok) {
    return NextResponse.json(
      { error: read.tooLarge ? "Payload too large" : "Invalid payload" },
      { status: read.tooLarge ? 413 : 400 },
    );
  }

  const threat = detectThreatInText(read.rawText);
  if (threat) {
    void recordSecurityEvent(request, {
      severity: threat.severity,
      category: threat.category,
      signature: threat.signature,
      payloadSnippet: threat.snippet,
      blocked: true,
    });
    return NextResponse.json({ error: "Rejected" }, { status: 400 });
  }

  const parsed = healthIssueSchema.safeParse(read.data);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid error payload" }, { status: 400 });
  }

  const data = parsed.data;
  await recordSiteIssue({
    source: data.source,
    severity: data.source === "error_boundary" ? "critical" : "high",
    routePath: data.route_path,
    message: data.message,
    detail: data.detail ?? null,
    device: data.device ?? "desktop",
    userAgent: getSafeUserAgent(request),
  });

  return NextResponse.json(
    { ok: true },
    { status: 202, headers: { "Cache-Control": "no-store" } },
  );
}

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getRequestCountry, recordSecurityEvent } from "@/lib/security/ops";
import {
  getClientIp,
  hashIp,
  readJsonWithLimit,
} from "@/lib/security/request";
import { guardPublicMutation } from "@/lib/security/route-guards";
import { detectThreatInText } from "@/lib/security/threat-detector";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const pulseSchema = z.object({
  kind: z.enum(["view", "dwell"]),
  view_id: z.uuid().optional(),
  session_id: z.string().trim().min(8).max(64).regex(/^[a-zA-Z0-9_-]+$/),
  page_path: z
    .string()
    .trim()
    .min(1)
    .max(240)
    .regex(/^\/[^\s<>]*$/),
  dwell_seconds: z.number().int().min(0).max(7200).optional(),
  scroll_depth_pct: z.number().int().min(0).max(100).optional(),
  device: z.enum(["mobile", "tablet", "desktop"]).default("desktop"),
  referrer_host: z.string().trim().max(120).nullable().optional(),
});

function extractBlogSlug(path: string): { isBlog: boolean; slug: string | null } {
  if (!path.startsWith("/insights/")) return { isBlog: false, slug: null };
  const slug = path.slice("/insights/".length).split("/")[0]?.trim() || "";
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { isBlog: false, slug: null };
  }
  return { isBlog: true, slug };
}

export async function POST(request: NextRequest) {
  const blocked = await guardPublicMutation(request, {
    key: "desk-pulse",
    maxBytes: 2_048,
    requests: 120,
  });
  if (blocked) return blocked;

  const read = await readJsonWithLimit(request, 2_048);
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

  const parsed = pulseSchema.safeParse(read.data);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  const data = parsed.data;
  if (data.page_path.startsWith("/admin")) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const client = createSupabaseAdminClient();
  if (!client) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const ipHash = hashIp(getClientIp(request));
  const country = getRequestCountry(request);
  const { isBlog, slug } = extractBlogSlug(data.page_path);

  if (data.kind === "view") {
    const { data: inserted, error } = await client
      .from("site_page_views")
      .insert({
        session_id: data.session_id,
        page_path: data.page_path,
        is_blog: isBlog,
        blog_slug: slug,
        dwell_seconds: data.dwell_seconds ?? 0,
        scroll_depth_pct: data.scroll_depth_pct ?? 0,
        device: data.device,
        country,
        referrer_host: data.referrer_host ?? null,
        ip_hash: ipHash,
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ ok: true }, { status: 202 });
    }
    return NextResponse.json(
      { ok: true, view_id: inserted?.id ?? null },
      { status: 202, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Dwell update: prefer updating the exact view_id owned by this session_id.
  const dwell = data.dwell_seconds ?? 0;
  const scroll = data.scroll_depth_pct ?? 0;

  if (data.view_id) {
    const { data: existing } = await client
      .from("site_page_views")
      .select("dwell_seconds,scroll_depth_pct")
      .eq("id", data.view_id)
      .eq("session_id", data.session_id)
      .maybeSingle();

    if (existing) {
      await client
        .from("site_page_views")
        .update({
          dwell_seconds: Math.max(Number(existing.dwell_seconds) || 0, dwell),
          scroll_depth_pct: Math.max(
            Number(existing.scroll_depth_pct) || 0,
            scroll,
          ),
        })
        .eq("id", data.view_id)
        .eq("session_id", data.session_id);
      return NextResponse.json({ ok: true }, { status: 202 });
    }
  }

  // Fallback if sendBeacon fired before view_id resolved: update latest matching session + path row.
  const { data: latest } = await client
    .from("site_page_views")
    .select("id,dwell_seconds,scroll_depth_pct")
    .eq("session_id", data.session_id)
    .eq("page_path", data.page_path)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latest) {
    await client
      .from("site_page_views")
      .update({
        dwell_seconds: Math.max(Number(latest.dwell_seconds) || 0, dwell),
        scroll_depth_pct: Math.max(
          Number(latest.scroll_depth_pct) || 0,
          scroll,
        ),
      })
      .eq("id", latest.id);
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}

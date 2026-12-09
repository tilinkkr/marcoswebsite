import type { Metadata } from "next";
import { unstable_noStore as noStore } from "next/cache";

import { requireAdmin } from "@/lib/auth/admin";
import {
  summarizeDeskHandoffs,
  type DeskHandoffRow,
} from "@/lib/desk-handoff-stats";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

import { AdminConsole } from "./AdminConsole";

export const metadata: Metadata = {
  title: "Operations Desk",
  robots: { index: false, follow: false },
};

async function fetchDeskHandoffs(
  client: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
): Promise<DeskHandoffRow[]> {
  const sinceIso = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const dedicated = await client
    .from("desk_handoff_events")
    .select(
      "placement,page_path,intent_tag,caption_variant,device,referrer,ip_hash,created_at",
    )
    .gte("created_at", sinceIso)
    .order("created_at", { ascending: false })
    .limit(2000);

  if (!dedicated.error && dedicated.data) {
    return dedicated.data as DeskHandoffRow[];
  }

  // Fallback to audit_events when desk_handoff_events migration is not applied yet.
  const fallback = await client
    .from("audit_events")
    .select("metadata,ip_hash,created_at")
    .eq("action", "desk_handoff")
    .gte("created_at", sinceIso)
    .order("created_at", { ascending: false })
    .limit(2000);

  if (fallback.error || !fallback.data) return [];

  return fallback.data.map((row) => {
    const meta = (row.metadata ?? {}) as Record<string, unknown>;
    return {
      placement: String(meta.placement ?? "unknown"),
      page_path: String(meta.page_path ?? "/"),
      intent_tag: meta.intent_tag ? String(meta.intent_tag) : null,
      caption_variant: meta.caption_variant
        ? String(meta.caption_variant)
        : null,
      device: String(meta.device ?? "desktop"),
      referrer: meta.referrer ? String(meta.referrer) : null,
      ip_hash: (row.ip_hash as string | null) ?? null,
      created_at: String(row.created_at),
    };
  });
}

export default async function AdminPage() {
  noStore();
  const admin = await requireAdmin();
  const client = createSupabaseAdminClient();
  if (!client) throw new Error("Supabase is not configured");

  const [submissions, blogs, audit, admins, heartbeat, handoffRows] =
    await Promise.all([
      client
        .from("form_submissions")
        .select(
          "id,form_type,status,name,email,phone,payload,attachment_path,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(100),
      client
        .from("blog_posts")
        .select(
          "id,slug,title,excerpt,content_markdown,hero_image,author_name,author_slug,author_proof_url,publication_mode,status,seo_title,seo_description,canonical_url,og_image,featured,category,tags,requires_regulatory_review,reading_time,reviewer_name,reviewer_qualification,reviewer_proof_url,methodology,limitations,conflicts_disclosure,source_urls,editorial_verified,updated_at",
        )
        .order("updated_at", { ascending: false })
        .limit(100),
      client
        .from("audit_events")
        .select(
          "id,action,entity_type,entity_id,changed_fields,metadata,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(100),
      client
        .from("admin_users")
        .select("user_id", { count: "exact", head: true })
        .eq("active", true),
      client
        .from("system_heartbeats")
        .select("last_run_at")
        .eq("id", "vercel-six-day-heartbeat")
        .maybeSingle(),
      fetchDeskHandoffs(client),
    ]);

  const waStats = summarizeDeskHandoffs(handoffRows);

  return (
    <AdminConsole
      adminName={admin.displayName}
      adminCount={admins.count ?? 0}
      submissions={(submissions.data ?? []) as never}
      blogs={(blogs.data ?? []) as never}
      audit={(audit.data ?? []) as never}
      heartbeat={(heartbeat.data?.last_run_at as string | undefined) ?? null}
      waStats={waStats}
    />
  );
}

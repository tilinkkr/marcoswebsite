import { unstable_cache } from "next/cache";

import { CURATED_BLOG_POSTS } from "@/content/curated-blogs";
import {
  applyDbPostOverride,
  applyDbPostSummaryOverride,
} from "@/lib/db-blog-overrides";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import { BLOG_POST_REDIRECTS } from "@/lib/blog-sitemap";

export {
  BLOG_POST_REDIRECTS,
  blogCanonicalUrl,
  blogSitemapEntries,
} from "@/lib/blog-sitemap";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_markdown: string;
  hero_image: string;
  author_name: string;
  author_slug: string | null;
  author_proof_url: string | null;
  publication_mode: "human" | "automated";
  automated_reviewed_at: string | null;
  automated_review_report: Record<string, unknown>;
  status: "draft" | "review" | "published" | "archived";
  published_at: string | null;
  updated_at: string;
  created_at: string;
  seo_title: string;
  seo_description: string;
  canonical_url: string | null;
  og_image: string | null;
  featured: boolean;
  category: string;
  tags: string[];
  last_reviewed_at: string | null;
  requires_regulatory_review: boolean;
  reading_time: number;
  reviewer_name: string;
  reviewer_qualification: string;
  reviewer_proof_url: string | null;
  methodology: string;
  limitations: string;
  conflicts_disclosure: string;
  source_urls: string[];
  editorial_verified: boolean;
  in_language?: string | readonly string[];
  og_locale?: string;
  og_alternate_locales?: readonly string[];
};

export type BlogSummary = Pick<
  BlogPost,
  | "id"
  | "slug"
  | "title"
  | "excerpt"
  | "hero_image"
  | "author_name"
  | "author_slug"
  | "publication_mode"
  | "status"
  | "published_at"
  | "updated_at"
  | "canonical_url"
  | "featured"
  | "category"
  | "reading_time"
> & {
  tags?: string[] | null;
};

const BLOG_SUMMARY_COLUMNS = [
  "id",
  "slug",
  "title",
  "excerpt",
  "hero_image",
  "author_name",
  "author_slug",
  "publication_mode",
  "status",
  "published_at",
  "updated_at",
  "canonical_url",
  "featured",
  "category",
  "tags",
  "reading_time",
].join(",");

// Pre-indexed O(1) lookup structures built once at module load.
const REDIRECTED_SLUGS = new Set(Object.keys(BLOG_POST_REDIRECTS));
const CURATED_BY_SLUG = new Map<string, BlogPost>(
  CURATED_BLOG_POSTS.map((post) => [post.slug, post]),
);

function sortByPublishedDesc<
  T extends Pick<BlogPost, "published_at" | "updated_at">,
>(items: T[]): T[] {
  // Single O(N) pass to precompute numeric timestamps before sorting.
  const stamped = items.map((item) => ({
    item,
    ts: Date.parse(item.published_at ?? item.updated_at) || 0,
  }));
  stamped.sort((a, b) => b.ts - a.ts);
  return stamped.map((entry) => entry.item);
}

// Articles show an image only when they have their own. There is no shared
// fallback: a reused stock image across unrelated articles reads as a
// placeholder to readers and adds nothing for search.
export function blogHeroImage(
  post: Pick<BlogPost, "hero_image">,
): string | null {
  return post.hero_image?.trim() || null;
}

const getPublishedBlogSummaries = unstable_cache(
  async (): Promise<BlogSummary[]> => {
    const client = createSupabasePublicClient();
    if (!client) return [];
    const { data, error } = await client
      .from("blog_posts")
      .select(BLOG_SUMMARY_COLUMNS)
      .eq("status", "published")
      .or(
        "editorial_verified.eq.true,and(publication_mode.eq.automated,automated_reviewed_at.not.is.null)",
      )
      .order("published_at", { ascending: false });
    if (error || !data?.length) return [];
    return data as unknown as BlogSummary[];
  },
  ["published-blog-summaries"],
  { revalidate: 300, tags: ["blogs"] },
);

const getPublishedBlogs = unstable_cache(
  async (): Promise<BlogPost[]> => {
    const client = createSupabasePublicClient();
    if (!client) return [];
    const { data, error } = await client
      .from("blog_posts")
      .select("*")
      .eq("status", "published")
      .or(
        "editorial_verified.eq.true,and(publication_mode.eq.automated,automated_reviewed_at.not.is.null)",
      )
      .order("published_at", { ascending: false });
    if (error || !data?.length) return [];
    return data as BlogPost[];
  },
  ["published-blogs"],
  { revalidate: 300, tags: ["blogs"] },
);

/**
 * Lightweight O(N) summary loader for /insights, /sitemap.xml, and
 * generateStaticParams: avoids fetching megabytes of content_markdown.
 */
export async function getBlogSummaries(): Promise<BlogSummary[]> {
  const dbPosts = await getPublishedBlogSummaries();
  const bySlug = new Map<string, BlogSummary>();

  for (const post of dbPosts) {
    if (!REDIRECTED_SLUGS.has(post.slug)) {
      bySlug.set(post.slug, applyDbPostSummaryOverride(post));
    }
  }
  for (const post of CURATED_BLOG_POSTS) {
    if (!REDIRECTED_SLUGS.has(post.slug) && !bySlug.has(post.slug)) {
      bySlug.set(post.slug, post);
    }
  }

  return sortByPublishedDesc([...bySlug.values()]);
}

export async function getBlogs(): Promise<BlogPost[]> {
  const dbPosts = await getPublishedBlogs();
  const bySlug = new Map<string, BlogPost>();

  for (const post of dbPosts) {
    if (!REDIRECTED_SLUGS.has(post.slug)) {
      bySlug.set(post.slug, applyDbPostOverride(post));
    }
  }
  for (const post of CURATED_BLOG_POSTS) {
    if (!REDIRECTED_SLUGS.has(post.slug) && !bySlug.has(post.slug)) {
      bySlug.set(post.slug, post);
    }
  }

  return sortByPublishedDesc([...bySlug.values()]);
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function getBlog(requested: string): Promise<BlogPost | null> {
  if (!requested || requested.length > 160 || !SLUG_REGEX.test(requested)) {
    return null;
  }
  const dbPost = await unstable_cache(
    async () => {
      const client = createSupabasePublicClient();
      if (!client) return null;
      const { data, error } = await client
        .from("blog_posts")
        .select("*")
        .eq("slug", requested)
        .eq("status", "published")
        .or(
          "editorial_verified.eq.true,and(publication_mode.eq.automated,automated_reviewed_at.not.is.null)",
        )
        .maybeSingle();
      if (error || !data) return null;
      return data as BlogPost;
    },
    ["published-blog", requested],
    { revalidate: 300, tags: ["blogs", `blog:${requested}`] },
  )();

  if (dbPost) return applyDbPostOverride(dbPost);
  return CURATED_BY_SLUG.get(requested) ?? null;
}

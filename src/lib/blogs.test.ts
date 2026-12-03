import { describe, expect, it } from "vitest";

import { CURATED_BLOG_POSTS } from "@/content/curated-blogs";
import { extractFaqs } from "@/lib/faq";

import {
  BLOG_CANONICAL_CONSOLIDATIONS,
  blogCanonicalUrl,
  blogSitemapEntries,
} from "./blog-sitemap";

describe("blog sitemap URLs", () => {
  it("includes every eligible published article once", () => {
    const posts = Array.from({ length: 17 }, (_, index) => ({
      slug: `article-${index + 1}`,
      status: "published" as const,
      updated_at: "2026-11-17T00:00:00.000Z",
      canonical_url: null,
    }));

    const entries = blogSitemapEntries(posts);

    expect(entries).toHaveLength(17);
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(17);
  });

  it("uses same-site canonical URLs and excludes drafts and redirected slugs", () => {
    const entries = blogSitemapEntries([
      {
        slug: "canonical-article",
        status: "published",
        updated_at: "2026-11-17T00:00:00.000Z",
        canonical_url: "https://markos.in/insights/preferred-article",
      },
      {
        slug: "draft-article",
        status: "draft",
        updated_at: "2026-11-17T00:00:00.000Z",
        canonical_url: null,
      },
      {
        slug: "prop-firm-payout-request-12-checks",
        status: "published",
        updated_at: "2026-11-17T00:00:00.000Z",
        canonical_url: null,
      },
    ]);

    expect(entries.map((entry) => entry.url)).toEqual([
      "https://markos.in/insights/preferred-article",
    ]);
  });

  it("rejects cross-origin and lookalike-host CMS canonicals", () => {
    expect(
      blogCanonicalUrl({
        slug: "article",
        canonical_url: "https://markos.in.evil.example/insights/article",
      }),
    ).toBe("https://markos.in/insights/article");

    expect(
      blogCanonicalUrl({
        slug: "article",
        canonical_url: "https://example.com/insights/article",
      }),
    ).toBe("https://markos.in/insights/article");
  });

  it("consolidates overlapping curated slugs onto their canonical GSC winner URLs", () => {
    const sampleSlug =
      "pass-funded-account-with-ai-claude-forex-ea-bot-skills-2026";
    const expectedTarget = BLOG_CANONICAL_CONSOLIDATIONS[sampleSlug];
    expect(expectedTarget).toBe("how-to-use-claude-ai-for-xauusd-trading");

    const entries = blogSitemapEntries([
      {
        slug: expectedTarget,
        status: "published",
        updated_at: "2026-11-26T00:00:00.000Z",
        canonical_url: null,
      },
      {
        slug: sampleSlug,
        status: "published",
        updated_at: "2026-12-01T00:00:00.000Z",
        canonical_url: null,
      },
    ]);

    expect(entries.map((entry) => entry.url)).toEqual([
      `https://markos.in/insights/${expectedTarget}`,
    ]);
  });

  it("enforces SEO, AEO FAQ & anti-stuffing standards across every curated blog", () => {
    expect(CURATED_BLOG_POSTS.length).toBeGreaterThanOrEqual(35);
    for (const post of CURATED_BLOG_POSTS) {
      expect(post.seo_title.length, `${post.slug} seo_title`).toBeLessThanOrEqual(60);
      expect(post.seo_description.length, `${post.slug} seo_description`).toBeLessThanOrEqual(155);
      expect(post.seo_description.length, `${post.slug} seo_description min`).toBeGreaterThanOrEqual(110);
      expect(post.tags.length, `${post.slug} tags`).toBeLessThanOrEqual(6);
      for (const tag of post.tags) {
        expect(tag.length, `${post.slug} tag "${tag}"`).toBeLessThanOrEqual(36);
      }
      expect(
        extractFaqs(post.content_markdown).length,
        `${post.slug} extracted FAQs`,
      ).toBeGreaterThanOrEqual(3);
    }
  });
});

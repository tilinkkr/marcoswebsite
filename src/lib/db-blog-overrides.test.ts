import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { BlogPost, BlogSummary } from "@/lib/blogs";
import {
  applyDbPostOverride,
  applyDbPostSummaryOverride,
  DB_POST_SEO_OVERRIDES,
} from "@/lib/db-blog-overrides";

function makeStubPost(slug: string): BlogPost {
  return {
    id: `test-${slug}`,
    slug,
    title: "Original DB Title",
    excerpt: "Original DB excerpt",
    content_markdown:
      "Intro paragraph.\n\n## Frequently asked questions\n\n### Existing question?\n\nExisting answer.\n",
    hero_image: "",
    og_image: null,
    canonical_url: null,
    category: "Funded Accounts",
    tags: ["Old Tag"],
    author_name: "MARKOS",
    author_slug: null,
    author_proof_url: null,
    publication_mode: "automated",
    automated_reviewed_at: null,
    automated_review_report: {},
    seo_title: "Original SEO Title",
    seo_description: "Original SEO Description",
    reading_time: 4,
    status: "published",
    featured: false,
    published_at: "2026-11-20T00:00:00.000Z",
    updated_at: "2026-11-20T00:00:00.000Z",
    created_at: "2026-11-20T00:00:00.000Z",
    last_reviewed_at: "2026-11-20T00:00:00.000Z",
    requires_regulatory_review: false,
    reviewer_name: "",
    reviewer_qualification: "",
    reviewer_proof_url: null,
    methodology: "",
    limitations: "",
    conflicts_disclosure: "",
    source_urls: [],
    editorial_verified: false,
  };
}

describe("DB_POST_SEO_OVERRIDES", () => {
  const entries = Object.entries(DB_POST_SEO_OVERRIDES);

  it("covers the top 8 DB traffic winners with valid SEO/AEO bounds and zero em-dashes", () => {
    expect(entries.length).toBeGreaterThanOrEqual(8);

    for (const [slug, ov] of entries) {
      expect(ov.seo_title.length, `${slug} seo_title <= 60`).toBeLessThanOrEqual(60);
      expect(ov.seo_title.length, `${slug} seo_title >= 35`).toBeGreaterThanOrEqual(35);
      expect(
        ov.seo_description.length,
        `${slug} seo_description >= 110`,
      ).toBeGreaterThanOrEqual(110);
      expect(
        ov.seo_description.length,
        `${slug} seo_description <= 155`,
      ).toBeLessThanOrEqual(155);

      if (ov.tags) {
        expect(ov.tags.length, `${slug} tags <= 6`).toBeLessThanOrEqual(6);
        for (const tag of ov.tags) {
          expect(tag.length, `${slug} tag "${tag}" <= 36`).toBeLessThanOrEqual(36);
        }
      }

      const fullText = [
        ov.title,
        ov.seo_title,
        ov.seo_description,
        ov.enrichmentBeforeFaq ?? "",
        ov.extraFaqs ?? "",
      ].join("\n");
      expect(fullText, `${slug} must not contain em-dash`).not.toContain("\u2014");

      const publicFile = path.join(process.cwd(), "public", ov.hero_image.replace(/^\//, ""));
      expect(fs.existsSync(publicFile), `${slug} thumbnail exists at ${publicFile}`).toBe(true);
    }
  });

  it("injects enrichment before FAQ idempotently and sets hero/og images", () => {
    const slug = "how-to-trade-xauusd-for-beginners";
    const post = makeStubPost(slug);

    const once = applyDbPostOverride(post);
    const twice = applyDbPostOverride(once);

    expect(once.hero_image).toBe("/images/insights/how-to-trade-xauusd-india-legally-2026.jpg");
    expect(once.og_image).toBe(once.hero_image);
    expect(once.seo_title).toContain("XAUUSD");
    expect(once.seo_title).toContain("India");

    const enrichmentIdx = once.content_markdown.indexOf(
      "## How to Trade XAUUSD in India Legally",
    );
    const faqIdx = once.content_markdown.indexOf("## Frequently asked questions");
    expect(enrichmentIdx).toBeGreaterThan(-1);
    expect(faqIdx).toBeGreaterThan(enrichmentIdx);
    expect(once.content_markdown).toContain("### How can I trade XAUUSD legally in India in 2026?");
    expect(twice.content_markdown).toBe(once.content_markdown);
  });

  it("applies summary override and leaves unrelated slugs untouched", () => {
    const summary: BlogSummary = {
      id: "1",
      slug: "top-10-prop-firms-funded-accounts-compared",
      title: "Old",
      excerpt: "Old",
      hero_image: "",
      author_name: "MARKOS",
      author_slug: null,
      publication_mode: "automated",
      status: "published",
      published_at: "2026-11-22T00:00:00.000Z",
      updated_at: "2026-11-22T00:00:00.000Z",
      canonical_url: null,
      featured: false,
      category: "Funded Accounts",
      reading_time: 5,
    };

    const upgraded = applyDbPostSummaryOverride(summary);
    expect(upgraded.hero_image).toBe("/images/insights/top-10-prop-firms-india-2026-compared.jpg");
    expect(upgraded.title).toContain("Best Funded Accounts");

    const untouched = applyDbPostSummaryOverride({
      ...summary,
      slug: "unrelated-slug-example",
    });
    expect(untouched.hero_image).toBe("");
    expect(untouched.title).toBe("Old");
  });
});

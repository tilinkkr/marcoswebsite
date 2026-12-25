import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { BlogPost, BlogSummary } from "@/lib/blogs";
import {
  applyDbPostOverride,
  applyDbPostSummaryOverride,
  DB_POST_SEO_OVERRIDES,
} from "@/lib/db-blog-overrides";
import { extractFaqs } from "@/lib/faq";

function makeStubPost(slug: string, customBody?: string): BlogPost {
  return {
    id: `test-${slug}`,
    slug,
    title: "Original DB Title",
    excerpt: "Original DB excerpt",
    content_markdown:
      customBody ??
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

  it("covers the top 10 canonical DB traffic winners with valid SEO/AEO bounds and zero em/en-dashes", () => {
    expect(entries.length).toBeGreaterThanOrEqual(10);
    expect(DB_POST_SEO_OVERRIDES["safest-prop-firm-payout-india"]).toBeUndefined();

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
        ov.excerpt ?? "",
        ov.prependMarkdown ?? "",
        ov.enrichmentBeforeFaq ?? "",
        ov.replaceContentMarkdown ?? "",
        ov.extraFaqs ?? "",
      ].join("\n");
      expect(fullText, `${slug} must not contain em-dash`).not.toContain("\u2014");
      expect(fullText, `${slug} must not contain en-dash`).not.toContain("\u2013");

      const publicFile = path.join(
        process.cwd(),
        "public",
        ov.hero_image.replace(/^\//, ""),
      );
      expect(fs.existsSync(publicFile), `${slug} thumbnail exists at ${publicFile}`).toBe(
        true,
      );
    }
  });

  it("replaces legacy toxic DB copy cleanly for top-10-prop-firms-funded-accounts-compared", () => {
    const slug = "top-10-prop-firms-funded-accounts-compared";
    const toxicBody = [
      "This page is not a ranking of prop firms.",
      "We do not quote prices for evaluations.",
      "Guide coming soon for several firms.",
      "",
      "## Frequently asked questions",
      "",
      "### Old question?",
      "",
      "Old answer.",
    ].join("\n");

    const once = applyDbPostOverride(makeStubPost(slug, toxicBody));
    const twice = applyDbPostOverride(once);

    expect(once.title).toContain("Best Funded Accounts");
    expect(once.seo_title).toContain("Best Funded Accounts");
    expect(once.excerpt).toContain("Scored December 2026 comparison");
    expect(once.hero_image).toBe("/images/insights/top-10-prop-firms-india-2026-compared.jpg");
    expect(once.og_image).toBe(once.hero_image);

    expect(once.content_markdown).not.toContain("We do not quote prices");
    expect(once.content_markdown).not.toContain("Guide coming");
    expect(once.content_markdown).not.toContain("not a ranking");
    expect(once.content_markdown).toContain("## Top 10 Best Funded Accounts Scored (December 2026)");
    expect(once.content_markdown).toContain("BLOG-TOP10");

    const guideLinkIdx = once.content_markdown.indexOf("(/funded-account-guide)");
    expect(guideLinkIdx).toBeGreaterThan(-1);
    expect(guideLinkIdx).toBeLessThan(Math.floor(once.content_markdown.length * 0.4));

    expect(once.content_markdown).not.toContain("safest-prop-firm-payout-india");
    expect(once.content_markdown).not.toContain("fundingpips-payout-rules-reward-process-2026");
    expect(once.content_markdown).not.toContain("prop-firms-india-10-names-before-paying");
    expect(once.content_markdown).not.toContain(
      "/insights/top-10-prop-firms-funded-accounts-compared",
    );

    const faqs = extractFaqs(once.content_markdown);
    expect(faqs.length).toBeGreaterThanOrEqual(5);
    expect(twice.content_markdown).toBe(once.content_markdown);
  });

  it("replaces legacy DB copy cleanly for how-to-trade-xauusd-for-beginners with India legal table and FAQs", () => {
    const slug = "how-to-trade-xauusd-for-beginners";
    const post = makeStubPost(slug);

    const once = applyDbPostOverride(post);
    const twice = applyDbPostOverride(once);

    expect(once.hero_image).toBe("/images/insights/how-to-trade-xauusd-india-legally-2026.jpg");
    expect(once.og_image).toBe(once.hero_image);
    expect(once.seo_title).toContain("XAUUSD");
    expect(once.seo_title).toContain("India");
    expect(once.excerpt).toContain("XAUUSD (Gold)");

    const legalIdx = once.content_markdown.indexOf(
      "## How to Trade XAUUSD in India Legally",
    );
    const faqIdx = once.content_markdown.indexOf("## Frequently asked questions");
    expect(legalIdx).toBeGreaterThan(-1);
    expect(faqIdx).toBeGreaterThan(legalIdx);
    expect(once.content_markdown).toContain(
      "### How can I trade XAUUSD legally in India in 2026?",
    );
    expect(once.content_markdown).toContain("BLOG-XAUUSD");

    const guideLinkIdx = once.content_markdown.indexOf("(/funded-account-guide)");
    expect(guideLinkIdx).toBeGreaterThan(-1);
    expect(guideLinkIdx).toBeLessThan(Math.floor(once.content_markdown.length * 0.4));

    const faqs = extractFaqs(once.content_markdown);
    expect(faqs.length).toBeGreaterThanOrEqual(5);
    expect(twice.content_markdown).toBe(once.content_markdown);
  });

  it("preserves injectBeforeFaq and extraFaqs idempotently for non-replacement overrides", () => {
    const slug = "free-funded-accounts-india";
    const once = applyDbPostOverride(makeStubPost(slug));
    const twice = applyDbPostOverride(once);

    expect(once.content_markdown).toContain("Intro paragraph.");
    const enrichmentIdx = once.content_markdown.indexOf(
      "## Free Funded Account vs Best Funded Account Under $10",
    );
    const faqIdx = once.content_markdown.indexOf("## Frequently asked questions");
    expect(enrichmentIdx).toBeGreaterThan(-1);
    expect(faqIdx).toBeGreaterThan(enrichmentIdx);
    expect(once.content_markdown).toContain(
      "### Is there any legitimate best funded account under $10 in India?",
    );
    expect(twice.content_markdown).toBe(once.content_markdown);
  });

  it("prepends verbatim AEO direct answer and inserts extraFaqs inside FAQ section even before trailing disclaimer", () => {
    const slug = "how-to-use-claude-ai-for-xauusd-trading";
    const bodyWithDisclaimer =
      "Legacy intro.\n\n## Frequently asked questions\n\n### Legacy Q?\n\nLegacy A.\n\n## Risk disclaimer\n\nRisk note.\n";
    const once = applyDbPostOverride(makeStubPost(slug, bodyWithDisclaimer));
    const twice = applyDbPostOverride(once);

    expect(once.content_markdown.startsWith("**Direct Answer")).toBe(true);
    const faqs = extractFaqs(once.content_markdown);
    expect(faqs.length).toBeGreaterThanOrEqual(4);
    expect(
      faqs.some((f) => f.question.toLowerCase().includes("claude's capability")),
    ).toBe(true);
    expect(once.content_markdown.indexOf("### What do you think of Claude")).toBeLessThan(
      once.content_markdown.indexOf("## Risk disclaimer"),
    );
    expect(twice.content_markdown).toBe(once.content_markdown);
  });

  it("applies summary override including excerpt and leaves unrelated slugs untouched", () => {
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
    expect(upgraded.excerpt).toContain("Scored December 2026 comparison");

    const untouched = applyDbPostSummaryOverride({
      ...summary,
      slug: "unrelated-slug-example",
    });
    expect(untouched.hero_image).toBe("");
    expect(untouched.title).toBe("Old");
    expect(untouched.excerpt).toBe("Old");
  });
});

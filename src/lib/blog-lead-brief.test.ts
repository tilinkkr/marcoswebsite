import { describe, expect, it } from "vitest";

import { CURATED_BLOG_POSTS } from "@/content/curated-blogs";
import { resolveBlogLeadBrief } from "@/lib/blog-lead-brief";

describe("resolveBlogLeadBrief (per-blog tailored qualification map)", () => {
  it("resolves all 5 Nasdaq slugs to distinct dedicated briefs without BrightFunded on UAE/futures posts", () => {
    const nasdaqSlugs = [
      "wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026",
      "us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026",
      "nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026",
      "nasdaq-mnq-futures-funded-account-india-gcc-usa-2026",
      "nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide",
    ];

    const ids = new Set<string>();
    for (const slug of nasdaqSlugs) {
      const brief = resolveBlogLeadBrief(slug);
      ids.add(brief.id);
      expect(brief.showBrightFundedPartner).toBe(false);
      expect(brief.calculatorPreset.instrument).toBe("mnq");
      expect(brief.chips.length).toBe(3);
    }
    expect(ids.size).toBe(5);
  });

  it("prevents dead-code shadowing on Malayalam, Shark, Chronos, Instant & Payout slugs", () => {
    expect(
      resolveBlogLeadBrief(
        "funded-account-malayalam-guide-challenge-passing-kerala-2026",
      ).id,
    ).toBe("kerala-malayalam-desk");

    expect(
      resolveBlogLeadBrief(
        "best-futures-prop-firms-2026-chronos-funding-topstep-rules-payouts",
      ).id,
    ).toBe("futures-prop-audit-desk");

    expect(
      resolveBlogLeadBrief(
        "funded-firm-3-0-review-shark-funded-strike-60-second-payout-india-2026",
      ).id,
    ).toBe("prop-firm-60s-audit");

    expect(
      resolveBlogLeadBrief(
        "why-you-keep-failing-funded-accounts-got-funded-single-account-payouts-2026",
      ).id,
    ).toBe("live-mentor-passing-desk");

    expect(
      resolveBlogLeadBrief(
        "instant-funding-vs-1-step-vs-2-step-mt5-ctrader-2026",
      ).id,
    ).toBe("pre-checkout-platform-desk");

    expect(
      resolveBlogLeadBrief(
        "prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
      ).id,
    ).toBe("india-payout-safety-desk");

    expect(resolveBlogLeadBrief("/gcc/uae").id).toBe("gcc-abroad-desk");
  });

  it("produces clean, bounded headlines & 3 chips for every curated blog post", () => {
    for (const post of CURATED_BLOG_POSTS) {
      const brief = resolveBlogLeadBrief(post.slug, post.category, post.title);
      const wordCount = brief.headline.trim().split(/\s+/).length;
      expect(wordCount, `${post.slug} headline words`).toBeGreaterThanOrEqual(5);
      expect(wordCount, `${post.slug} headline words`).toBeLessThanOrEqual(10);
      expect(brief.chips.length, `${post.slug} chips`).toBe(3);
      expect(brief.defaultMessage.length).toBeGreaterThan(25);
    }
  });
});

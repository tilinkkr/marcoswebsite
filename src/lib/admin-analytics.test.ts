import { describe, expect, it } from "vitest";

import {
  formatDurationSeconds,
  summarizeSiteAnalytics,
  type PageViewRow,
} from "./admin-analytics";

describe("admin-analytics", () => {
  it("computes blog view ratio, WhatsApp click rate, and average dwell time accurately", () => {
    const nowMs = Date.parse("2026-12-15T10:00:00.000Z");
    const views: PageViewRow[] = [
      {
        session_id: "s1",
        page_path: "/insights/funded-account-guide-2026",
        is_blog: true,
        blog_slug: "funded-account-guide-2026",
        dwell_seconds: 120,
        scroll_depth_pct: 80,
        device: "mobile",
        country: "IN",
        referrer_host: "google.com",
        created_at: "2026-12-15T09:00:00.000Z",
      },
      {
        session_id: "s2",
        page_path: "/insights/funded-account-guide-2026",
        is_blog: true,
        blog_slug: "funded-account-guide-2026",
        dwell_seconds: 240,
        scroll_depth_pct: 90,
        device: "desktop",
        country: "AE",
        referrer_host: "google.com",
        created_at: "2026-12-15T08:00:00.000Z",
      },
      {
        session_id: "s3",
        page_path: "/insights/gold-leverage-math",
        is_blog: true,
        blog_slug: "gold-leverage-math",
        dwell_seconds: 60,
        scroll_depth_pct: 50,
        device: "mobile",
        country: "IN",
        referrer_host: "direct",
        created_at: "2026-12-14T10:00:00.000Z",
      },
      {
        session_id: "s4",
        page_path: "/",
        is_blog: false,
        blog_slug: null,
        dwell_seconds: 20,
        scroll_depth_pct: 40,
        device: "desktop",
        country: "GB",
        referrer_host: "direct",
        created_at: "2026-12-15T07:00:00.000Z",
      },
    ];

    const handoffs = [
      {
        placement: "article-bottom",
        page_path: "/insights/funded-account-guide-2026",
        intent_tag: "funded-account",
        caption_variant: "A",
        device: "mobile",
        referrer: "google.com",
        ip_hash: "h1",
        created_at: "2026-12-15T09:02:00.000Z",
      },
    ];

    const threats = [
      {
        created_at: "2026-12-15T09:30:00.000Z",
        category: "sqli",
      },
    ];

    const summary = summarizeSiteAnalytics(views, handoffs, threats, nowMs);

    expect(summary.last30dViews).toBe(4);
    expect(summary.blogViews30d).toBe(3);
    expect(summary.blogViewRatioPct).toBe(75);
    expect(summary.waClicks30d).toBe(1);
    expect(summary.overallWaClickRatePct).toBe(25);
    expect(summary.blogWaClickRatePct).toBe(33.3);
    expect(summary.avgDwellSecondsAll).toBe(110);
    expect(summary.avgDwellSecondsBlog).toBe(140);
    expect(summary.avgDwellSecondsNonBlog).toBe(20);
    expect(summary.dailySeries).toHaveLength(14);
    expect(summary.topBlogs[0]?.pagePath).toBe(
      "/insights/funded-account-guide-2026",
    );
    expect(summary.topBlogs[0]?.waClickRatePct).toBe(50);
    expect(formatDurationSeconds(140)).toBe("2m 20s");
    expect(formatDurationSeconds(42)).toBe("42s");
  });
});

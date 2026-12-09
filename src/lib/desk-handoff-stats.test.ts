import { describe, expect, it, vi } from "vitest";

import { bucketFromVisitorId, recordDeskHandoff } from "@/lib/desk-handoff";
import {
  summarizeDeskHandoffs,
  type DeskHandoffRow,
} from "@/lib/desk-handoff-stats";

describe("desk-handoff telemetry & analytics", () => {
  it("assigns deterministic A/B/ctrl caption buckets with approximate 45/45/10 distribution", () => {
    const counts = { A: 0, B: 0, ctrl: 0 };
    for (let i = 0; i < 1000; i += 1) {
      const b = bucketFromVisitorId(`visitor-${i}`, "wa-caption-v1");
      counts[b] += 1;
    }
    expect(bucketFromVisitorId("visitor-42", "wa-caption-v1")).toBe(
      bucketFromVisitorId("visitor-42", "wa-caption-v1"),
    );
    expect(counts.A).toBeGreaterThan(380);
    expect(counts.B).toBeGreaterThan(380);
    expect(counts.ctrl).toBeGreaterThan(60);
    expect(counts.ctrl).toBeLessThan(150);
  });

  it("aggregates daily, 7d, 30d, placement, caption variant & device breakdowns cleanly", () => {
    const now = Date.parse("2026-12-09T12:00:00.000Z"); // 17:30 IST on Dec 9
    const rows: DeskHandoffRow[] = [
      {
        placement: "floating-caption-pill:/",
        page_path: "/",
        intent_tag: "funded-compare",
        caption_variant: "pill-A",
        device: "mobile",
        referrer: "www.google.com",
        ip_hash: "h1",
        created_at: "2026-12-09T10:00:00.000Z",
      },
      {
        placement: "floating-caption-pill:/",
        page_path: "/",
        intent_tag: "funded-compare",
        caption_variant: "pill-A",
        device: "mobile",
        referrer: "www.google.com",
        ip_hash: "h1",
        created_at: "2026-12-09T11:00:00.000Z",
      },
      {
        placement: "inline-budget-tool",
        page_path: "/insights/which-funded-account-to-buy-forex-crypto-passing-service-guide-2026",
        intent_tag: "budget-100",
        caption_variant: "pill-B",
        device: "desktop",
        referrer: "direct",
        ip_hash: "h2",
        created_at: "2026-12-08T10:00:00.000Z",
      },
      {
        placement: "old-click",
        page_path: "/old",
        intent_tag: null,
        caption_variant: null,
        device: "desktop",
        referrer: null,
        ip_hash: "h3",
        created_at: "2026-10-01T10:00:00.000Z", // > 30 days ago, excluded
      },
    ];

    const summary = summarizeDeskHandoffs(rows, now);
    expect(summary.todayCount).toBe(2);
    expect(summary.todayUnique).toBe(1);
    expect(summary.last7dCount).toBe(3);
    expect(summary.last30dCount).toBe(3);
    expect(summary.dailySeries).toHaveLength(14);
    expect(summary.byPlacement[0]?.key).toBe("floating-caption-pill:/");
    expect(summary.byCaptionVariant[0]?.key).toBe("pill-A");
    expect(summary.byDevice[0]?.key).toBe("mobile");
  });

  it("posts ad-blocker-safe beacon without throwing", () => {
    const sendBeacon = vi.fn((url: string, data?: BodyInit | null) => {
      void url;
      void data;
      return true;
    });
    const prevWindow = globalThis.window;
    const prevNavigator = globalThis.navigator;
    Object.defineProperty(globalThis, "window", {
      value: {
        location: { pathname: "/insights/test" },
        innerWidth: 1280,
      },
      configurable: true,
    });
    Object.defineProperty(globalThis, "navigator", {
      value: { sendBeacon },
      configurable: true,
    });

    try {
      expect(() =>
        recordDeskHandoff({
          placement: "floating-caption-pill:/",
          intentTag: "budget-100",
          captionVariant: "pill-A",
        }),
      ).not.toThrow();

      expect(sendBeacon).toHaveBeenCalledTimes(1);
      expect(sendBeacon.mock.calls[0]?.[0]).toBe("/api/desk/handoff");
    } finally {
      Object.defineProperty(globalThis, "window", {
        value: prevWindow,
        configurable: true,
      });
      Object.defineProperty(globalThis, "navigator", {
        value: prevNavigator,
        configurable: true,
      });
    }
  });
});

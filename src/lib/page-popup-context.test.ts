import { describe, expect, it } from "vitest";

import { resolvePagePopupContext } from "./page-popup-context";

describe("resolvePagePopupContext", () => {
  it("routes trading bot & AI pages to the custom trading bot popup", () => {
    const botPaths = [
      "/services/ai-trading-bot-development",
      "/services/mt5-and-deriv-trading-bot-development",
      "/services/indian-stock-market-trading-bot",
      "/insights/ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
      "/insights/algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027",
      "/insights/how-to-use-claude-ai-for-xauusd-trading",
      "/indicators",
    ];
    for (const p of botPaths) {
      const ctx = resolvePagePopupContext(p);
      expect(ctx.vertical).toBe("trading-bots");
      expect(ctx.ctaLabel.toLowerCase()).toContain("trading bot");
      expect(ctx.tiles).toHaveLength(4);
      expect(ctx.quickChips).toHaveLength(3);
    }
  });

  it("routes study-more trading terms, killzones, 5AM CRT, MSNR & liquidity guides cleanly", () => {
    const studyPaths = [
      "/insights/trading-terms-forex-sessions-killzones-free-tradingview-tools-2027",
      "/insights/5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027",
    ];
    for (const p of studyPaths) {
      const ctx = resolvePagePopupContext(p);
      expect(ctx.vertical).toBe("study-more");
      expect(ctx.shortTitle.toLowerCase()).toContain("want to study more");
      expect(ctx.imageSrc).toBe("/images/popups/study-more-trading-desk-card.jpg");
      expect(ctx.tiles).toHaveLength(4);
      expect(ctx.quickChips).toHaveLength(3);
    }
  });

  it("routes services hub, order-flow, regional mentor/community, payout, and funded routes cleanly", () => {
    expect(resolvePagePopupContext("/services").vertical).toBe("services-hub");
    expect(
      resolvePagePopupContext(
        "/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
      ).vertical,
    ).toBe("order-flow");
    expect(resolvePagePopupContext("/kerala").vertical).toBe("mentor-community");
    expect(resolvePagePopupContext("/services/trading-community-india-bangalore").vertical).toBe(
      "mentor-community",
    );
    expect(
      resolvePagePopupContext(
        "/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
      ).vertical,
    ).toBe("payout-legal");
    expect(resolvePagePopupContext("/funded-account-guide").vertical).toBe(
      "funded-passing",
    );
    expect(resolvePagePopupContext("/").vertical).toBe("funded-passing");
  });
});

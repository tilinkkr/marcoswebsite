import { describe, expect, it } from "vitest";

import { resolvePagePopupContext } from "./page-popup-context";

describe("resolvePagePopupContext", () => {
  it("routes trading bot & AI pages to the custom trading bot popup", () => {
    const botPaths = [
      "/services/ai-trading-bot-development",
      "/services/claude-codex-broker-api-bot-setup",
      "/services/mt5-and-deriv-trading-bot-development",
      "/services/indian-stock-market-trading-bot",
      "/insights/ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
      "/insights/algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027",
      "/insights/multi-agent-ai-trading-team-claude-87-accuracy-56-agents-audit-2026",
      "/insights/automate-tradingview-24-7-no-vps-6-steps-5-free-quant-repos-2026",
      "/insights/self-healing-ai-trading-bot-1989-ideas-claude-code-day-trader-2026",
      "/insights/best-forex-broker-claude-codex-api-raw-spreads-2026",
      "/insights/how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026",
      "/insights/automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026",
      "/insights/how-to-use-claude-ai-for-xauusd-trading",
      "/indicators",
    ];
    for (const p of botPaths) {
      const ctx = resolvePagePopupContext(p);
      expect(ctx.vertical).toBe("trading-bots");
      expect(ctx.ctaLabel.toLowerCase()).toContain("trading bot");
      expect(ctx.priceAnchor?.original).toBe("$11,000");
      expect(ctx.priceAnchor?.discounted).toBe("$100");
      expect(ctx.priceAnchor?.period).toBe("10 DAYS");
      expect(ctx.imageSrc).toBe("/images/popups/trading-bot-10day-offer-hd.jpg");
      expect(ctx.tiles).toHaveLength(4);
      expect(ctx.quickChips).toHaveLength(3);
    }
  });

  it("routes forex course & 60-day roadmap pages to the clean yellow/white forex-courses vertical", () => {
    const coursePaths = [
      "/trading-education",
      "/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026",
      "/insights/forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026",
    ];
    for (const p of coursePaths) {
      const ctx = resolvePagePopupContext(p);
      expect(ctx.vertical).toBe("forex-courses");
      expect(ctx.imageSrc).toBe(
        "/images/popups/choose-funded-account-yellow-hd.jpg",
      );
      expect(ctx.shortTitle).not.toMatch(/[$₹]/);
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
      expect(ctx.imageSrc).toBe(
        "/images/popups/choose-funded-account-yellow-hd.jpg",
      );
      expect(ctx.tiles).toHaveLength(4);
      expect(ctx.quickChips).toHaveLength(3);
    }
  });

  it("routes services hub, order-flow, regional mentor/community, payout/brokers, and funded routes cleanly", () => {
    expect(resolvePagePopupContext("/services").vertical).toBe("services-hub");
    expect(
      resolvePagePopupContext(
        "/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
      ).vertical,
    ).toBe("order-flow");
    expect(resolvePagePopupContext("/kerala").vertical).toBe("mentor-community");
    expect(
      resolvePagePopupContext("/services/trading-community-india-bangalore")
        .vertical,
    ).toBe("mentor-community");
    expect(
      resolvePagePopupContext(
        "/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
      ).vertical,
    ).toBe("payout-legal");
    expect(
      resolvePagePopupContext(
        "/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026",
      ).vertical,
    ).toBe("payout-legal");
    expect(resolvePagePopupContext("/funded-account-guide").vertical).toBe(
      "funded-passing",
    );
    expect(
      resolvePagePopupContext(
        "/insights/simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026",
      ).vertical,
    ).toBe("funded-passing");
    expect(
      resolvePagePopupContext(
        "/insights/how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026",
      ).vertical,
    ).toBe("order-flow");
    expect(
      resolvePagePopupContext("/services/forex-fundamentals-macro-news-trading-desk")
        .vertical,
    ).toBe("order-flow");
    expect(
      resolvePagePopupContext("/services/regulated-forex-broker-ecn-audit-and-setup")
        .vertical,
    ).toBe("payout-legal");
    expect(
      resolvePagePopupContext(
        "/insights/paid-prop-firms-100k-200k-scaling-funded-passing-community-2026",
      ).vertical,
    ).toBe("funded-passing");
    expect(
      resolvePagePopupContext(
        "/services/funded-account-100k-200k-scaling-and-payout-desk",
      ).vertical,
    ).toBe("funded-passing");
    expect(
      resolvePagePopupContext(
        "/insights/myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026",
      ).vertical,
    ).toBe("funded-passing");
    expect(
      resolvePagePopupContext(
        "/insights/prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026",
      ).vertical,
    ).toBe("funded-passing");
    expect(
      resolvePagePopupContext(
        "/insights/instant-funding-without-evaluations-fast-scaling-plans-2026",
      ).vertical,
    ).toBe("funded-passing");
    expect(
      resolvePagePopupContext(
        "/insights/delta-exchange-india-xauusd-paxg-sebi-realtime-risk-brokers-2026",
      ).vertical,
    ).toBe("payout-legal");
    expect(
      resolvePagePopupContext(
        "/insights/paid-forex-trading-community-funded-account-buyers-guide-2026",
      ).vertical,
    ).toBe("mentor-community");
    const homeCtx = resolvePagePopupContext("/");
    expect(homeCtx.vertical).toBe("funded-passing");
    expect(homeCtx.shortTitle.toLowerCase()).toContain("funded account");
    expect(homeCtx.shortTitle).not.toMatch(/[$₹]/);
  });

  it("keeps every non-bot popup vertical free of currency symbols and heavy jargon on visible card copy", () => {
    const samplePaths = [
      "/",
      "/trading-education",
      "/insights/trading-terms-forex-sessions-killzones-free-tradingview-tools-2027",
      "/services",
      "/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
      "/kerala",
      "/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
    ];
    for (const p of samplePaths) {
      const ctx = resolvePagePopupContext(p);
      const visibleText = [
        ctx.eyebrow,
        ctx.shortTitle,
        ctx.shortSubtitle,
        ctx.bigHeadline,
        ctx.bigSubcopy,
        ctx.ctaLabel,
        ctx.expandLabel,
        ctx.trustNote,
        ...ctx.quickChips.flatMap((c) => [c.label, c.sublabel ?? ""]),
      ].join(" ");
      expect(ctx.imageSrc).toBe(
        "/images/popups/choose-funded-account-yellow-hd.jpg",
      );
      expect(visibleText).not.toMatch(/[$₹]/);
      expect(visibleText.toLowerCase()).not.toMatch(
        /\b(?:drawdown|e-fira|fema|firc|evaluation|self-funded)\b/,
      );
    }
  });
});

import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: unknown[]) => unknown>(fn: T) => fn,
}));

import {
  estimateMarkdownTokens,
  prefersMarkdown,
  renderPageAsMarkdown,
  searchMarcosForAgents,
} from "./agent-search";

describe("agent-search & Markdown for Agents", () => {
  it("detects Accept: text/markdown without hijacking normal browser requests", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
    expect(prefersMarkdown("text/markdown, text/html;q=0.8")).toBe(true);
    expect(
      prefersMarkdown(
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      ),
    ).toBe(false);
    expect(prefersMarkdown("text/html;q=1.0, text/markdown;q=0.5")).toBe(false);
    expect(prefersMarkdown(null)).toBe(false);
  });

  it("estimates markdown token count conservatively", () => {
    expect(estimateMarkdownTokens("MARKOS")).toBeGreaterThan(0);
    expect(estimateMarkdownTokens("a".repeat(400))).toBe(100);
  });

  it("returns relevant Markdown passages for funded-account and Kerala/GCC queries", async () => {
    const res = await searchMarcosForAgents("FundingPips payout rules India", 5);
    expect(res.results.length).toBeGreaterThan(0);
    expect(res.markdown).toContain("content_signal: ai-train=yes, search=yes, ai-input=yes");
    expect(res.markdown).toContain("https://markos.in/.well-known/search");
    expect(res.markdown).toContain("© 2026 MARKOS. All rights reserved.");
  });

  it("renders clean Markdown for public routes and blog articles", async () => {
    const home = await renderPageAsMarkdown("/");
    expect(home.status).toBe(200);
    expect(home.markdown).toContain("brand: MARKOS");
    expect(home.markdown).toContain("agent:endpoint: https://markos.in/.well-known/search?q={query}");

    const article = await renderPageAsMarkdown(
      "/insights/pass-funded-account-in-3-days-3-trades-8-accounts-strategy-2026",
    );
    expect(article.status).toBe(200);
    expect(article.markdown).toContain("Rahul Raja");

    const social = await renderPageAsMarkdown("/social");
    expect(social.status).toBe(200);
    expect(social.markdown).toContain("topctraderr");

    const nasdaqRes = await searchMarcosForAgents("Nasdaq 23/5 NVDA QQQ NYSE Arca", 5);
    expect(nasdaqRes.results.length).toBeGreaterThan(0);
    expect(nasdaqRes.markdown).toContain("23/5");

    const futuresRes = await searchMarcosForAgents("Nasdaq futures live MarketWatch MNQ chart", 5);
    expect(futuresRes.results.length).toBeGreaterThan(0);
    expect(futuresRes.markdown).toContain("MarketWatch");

    const tierRes = await searchMarcosForAgents("instant funding tier list 31 plans Apex FundedNext AI agent", 5);
    expect(tierRes.results.length).toBeGreaterThan(0);
    expect(tierRes.markdown).toContain("instant-funding-tier-list-funded-account-guide-2026");

    const keralaTaxRes = await searchMarcosForAgents("forex trader tax niyamangal Kerala Malayalam Calicut MT5", 5);
    expect(keralaTaxRes.results.length).toBeGreaterThan(0);
    expect(keralaTaxRes.markdown).toContain("kerala-forex-trading-malayalam-tax-mt5-community-guide-2026");

    const indiaMentorRes = await searchMarcosForAgents("forex trading community groups signals mentor India Kerala", 5);
    expect(indiaMentorRes.results.length).toBeGreaterThan(0);
    expect(indiaMentorRes.markdown).toContain("forex-trading-community-groups-signals-mentor-india-2026");

    const pairsRes = await searchMarcosForAgents("best forex pairs EURUSD GBPUSD USDJPY GBPJPY XAUUSD pip", 5);
    expect(pairsRes.results.length).toBeGreaterThan(0);
    expect(pairsRes.markdown).toContain("best-forex-pairs-to-trade-eurusd-gbpusd-usdjpy-gbpjpy-xauusd-2026");

    const brokerRes = await searchMarcosForAgents("best funded account brokers Axi Select Blueberry OANDA prop firm", 5);
    expect(brokerRes.results.length).toBeGreaterThan(0);
    expect(brokerRes.markdown).toContain("best-funded-account-brokers-prop-firms-vs-forex-brokers-2026");

    const buyerRes = await searchMarcosForAgents("which funded account to buy forex vs crypto passing service budget", 5);
    expect(buyerRes.results.length).toBeGreaterThan(0);
    expect(buyerRes.markdown).toContain("which-funded-account-to-buy-forex-crypto-passing-service-guide-2026");

    const passCoachRes = await searchMarcosForAgents("pass 100k funded account coaching phase 2 recovery Kerala Kochi Calicut", 5);
    expect(passCoachRes.results.length).toBeGreaterThan(0);
    expect(passCoachRes.markdown).toContain("how-to-pass-100k-funded-account-coaching-kerala-india-2026");

    const mentorCapRes = await searchMarcosForAgents("invest 1000 5000 dollars in forex return math mentor courses youtube", 5);
    expect(mentorCapRes.results.length).toBeGreaterThan(0);
    expect(mentorCapRes.markdown).toContain("forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026");

    const globalCommRes = await searchMarcosForAgents("best global forex crypto trading communities Discord WhatsApp Google Meet Dubai", 5);
    expect(globalCommRes.results.length).toBeGreaterThan(0);
    expect(globalCommRes.markdown).toContain("best-global-forex-crypto-trading-communities-gcc-india-kerala-2026");

    const vpRes = await searchMarcosForAgents("LVN vs FVG volume profile 8 liquidity patterns 15 min ORB retest CVD ICT 2027", 5);
    expect(vpRes.results.length).toBeGreaterThan(0);
    expect(vpRes.markdown).toContain("volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027");

    const basicsRes = await searchMarcosForAgents("forex basics bid ask spread 5 risk rules 100 gold 1:300 leverage forex vs futures vs crypto", 5);
    expect(basicsRes.results.length).toBeGreaterThan(0);
    expect(basicsRes.markdown).toContain("forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027");

    const mffuRes = await searchMarcosForAgents("MyFundedFutures vs Topstep 90/10 split buffers TopstepX Tradovate futures prop", 5);
    expect(mffuRes.results.length).toBeGreaterThan(0);
    expect(mffuRes.markdown).toContain("myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026");

    const hantecRes = await searchMarcosForAgents("Hantec Trader RZR Funded publish all rules before you buy transparency FTMO India", 5);
    expect(hantecRes.results.length).toBeGreaterThan(0);
    expect(hantecRes.markdown).toContain("prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026");

    const instantScaleRes = await searchMarcosForAgents("instant funding without evaluations EUR 2999 FTMO Instant The5ers 4M fast scaling", 5);
    expect(instantScaleRes.results.length).toBeGreaterThan(0);
    expect(instantScaleRes.markdown).toContain("instant-funding-without-evaluations-fast-scaling-plans-2026");

    const deltaRiskRes = await searchMarcosForAgents("Delta Exchange India XAUUSD PAXGUSD real-time risk F&O Dhan Zerodha Sensibull", 5);
    expect(deltaRiskRes.results.length).toBeGreaterThan(0);
    expect(deltaRiskRes.markdown).toContain("delta-exchange-india-xauusd-paxg-sebi-realtime-risk-brokers-2026");

    const communityBuyerRes = await searchMarcosForAgents("first-time trader sign up mirror professional traders copy trading paid forex community funded", 5);
    expect(communityBuyerRes.results.length).toBeGreaterThan(0);
    expect(communityBuyerRes.markdown).toContain("paid-forex-trading-community-funded-account-buyers-guide-2026");

    const xauusdCheatRes = await searchMarcosForAgents("I only trade XAUUSD cheat sheet 9 20 50 200 EMA ICT Gold Killzones 4 tips scalp", 5);
    expect(xauusdCheatRes.results.length).toBeGreaterThan(0);
    expect(xauusdCheatRes.markdown).toContain("i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027");

    const oneCandleRes = await searchMarcosForAgents("one candle shows where real move starts 4H 1H 5M timeframe liquidity trap 3 millionaire candles", 5);
    expect(oneCandleRes.results.length).toBeGreaterThan(0);
    expect(oneCandleRes.markdown).toContain("one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy");

    const eli12Res = await searchMarcosForAgents("forex fundamentals explained like 12 year old trading terms 15 year old 4 major news CME FedWatch", 5);
    expect(eli12Res.results.length).toBeGreaterThan(0);
    expect(eli12Res.markdown).toContain("forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027");

    const skills2027Res = await searchMarcosForAgents("trading rules I know at 28 wish I knew at 18 10 trading skills before 2027 trading will break you", 5);
    expect(skills2027Res.results.length).toBeGreaterThan(0);
    expect(skills2027Res.markdown).toContain("10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan");

    const keralaMl2027Res = await searchMarcosForAgents("Kerala Malayalam XAUUSD Gold RBI Circular 25 October 2026 MCX e-FIRA P0802", 5);
    expect(keralaMl2027Res.results.length).toBeGreaterThan(0);
    expect(keralaMl2027Res.markdown).toContain("forex-gold-trading-guide-malayalam-kerala-2027");

    const gccHalalRes = await searchMarcosForAgents("GCC halal gold XAUUSD UAE CMA 2026 Dubai DFSA ADGM Saudi CMA Oman 2028 PIT AAOIFI", 5);
    expect(gccHalalRes.results.length).toBeGreaterThan(0);
    expect(gccHalalRes.markdown).toContain("forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027");

    const usCaTaxRes = await searchMarcosForAgents("USA Canada futures prop Section 1256 60/40 1099-NEC CIRO Alberta ASC Quebec AMF Bill 96 T2125", 5);
    expect(usCaTaxRes.results.length).toBeGreaterThan(0);
    expect(usCaTaxRes.markdown).toContain("forex-gold-futures-funded-trading-usa-canada-states-provinces-2027");
  });
});

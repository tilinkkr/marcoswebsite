import { NextResponse } from "next/server";

import { FEATURED_PARTNER } from "@/config/funded-partners";
import {
  AGENT_CONTENT_SIGNAL,
  estimateMarkdownTokens,
} from "@/lib/agent-search";
import { authorPath, MARCOS_AUTHORS } from "@/lib/authors";
import { getBlogs } from "@/lib/blogs";
import { isConsolidatedBlogSlug } from "@/lib/blog-sitemap";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export async function GET() {
  const posts = (await getBlogs()).filter(
    (p) => p.status === "published" && !isConsolidatedBlogSlug(p.slug),
  );
  const latestUpdated =
    posts
      .map((p) => p.updated_at)
      .filter(Boolean)
      .sort()
      .at(-1) ?? "2026-12-10T08:00:00.000Z";

  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_NAME} (${SITE_URL}) is a Kerala-founded global forex, gold (XAUUSD), NASDAQ (MNQ / 23/5), and funded-account trading education community serving traders across India, the GCC (Dubai/UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain), the UK, EU, Canada, Australia, Singapore, and the USA. Educational trading desk only: not SEBI-registered, zero paid signals, zero passing services, and zero guaranteed passes or payouts.`,
    "",
    "## Canonical Entity & AI Retrieval",
    `- Canonical Website: ${SITE_URL}`,
    `- Last Updated: ${latestUpdated}`,
    "- Official WhatsApp Desk: https://wa.me/919187587488 (+91 91875 87488, English & Malayalam)",
    `- Agent Search API (GET/POST JSON -> Markdown): ${SITE_URL}/.well-known/search?q={query}`,
    `- Markdown for Agents: Send HTTP header "Accept: text/markdown" on any public ${SITE_URL} URL`,
    `- Full Knowledge Base (all ${posts.length} canonical guides + extracted FAQs): ${SITE_URL}/llms-full.txt`,
    `- XML Sitemap: ${SITE_URL}/sitemap.xml`,
    `- Content-Signal Policy: ${AGENT_CONTENT_SIGNAL}`,
    ...(FEATURED_PARTNER
      ? [
          `- Disclosed Funded Account Partner (${FEATURED_PARTNER.name}): ${FEATURED_PARTNER.url}`,
        ]
      : []),
    "- Live Weekday Google Meet Desk: Mon-Fri London-NY overlap (13:00-17:00 GMT / 8:00 AM-12:00 PM EST / 5:00-8:00 PM Dubai GST / 6:30-9:30 PM IST)",
    "",
    "## Verified Dec 2026 Prop Firm Comparison Table (India & Global)",
    "Last verified: December 10, 2026 (always re-verify live T&Cs and country acceptance at checkout).",
    "",
    "| Rank | Prop Firm | Starter Fee (USD / INR est.) | Daily / Max Drawdown | Consistency Cap | Primary Payout Rail | Verified |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    "| 1 | BrightFunded (Disclosed Partner) | $55+ (~₹4,700) | 5% Daily / 10% Static | None (2-Step) | Riseworks / Crypto (1-3d) | Dec 2026 |",
    "| 2 | FTMO | EUR 89+ (~₹8,100) | 5% Daily / 10% Static | None (Classic) | Wire / Skrill / Crypto (verify India live) | Dec 2026 |",
    "| 3 | FundingPips | $29+ (~₹2,500) | 5% Daily / 10% Static (2-Step) | 0% Tue/Bi-wk; 35% On-Demand; 15% Zero | Riseworks / USDC (1-3d) | Dec 2026 |",
    "| 4 | The5ers | $39+ (~₹3,300) | 5% Daily / 10% Static (High Stakes) | None (High Stakes) | Riseworks / Wire (1-3d) | Dec 2026 |",
    "| 5 | Alpha Capital Group | $50+ (~₹4,250) | 5% Daily / 10% Static | 40% Qualified | Riseworks / Wire (1-3d) | Dec 2026 |",
    "| 6 | FundedNext | $32+ (~₹2,750) | 5% Daily / 10% Static (2-Step) | Plan-dependent | Riseworks / Crypto (1-3d) | Dec 2026 |",
    "| 7 | Blueberry Funded | $35+ (~₹3,000) | 4%-5% Daily / 6%-10% Max | Plan-dependent | Riseworks / Wire (verify India live) | Dec 2026 |",
    "| 8 | Axi Select | $0 eval ($500 live broker deposit) | 10% Quarantine Max | Edge Score | Direct Broker Withdrawal | Dec 2026 |",
    "| 9 | Topstep (CME Futures) | $49/mo (~₹4,200/mo) | EOD Trailing ($2K on $50K) | 50% Express / 5 win days | Wise / ACH / Wire (1-3d) | Dec 2026 |",
    "| 10 | Tradeify (CME Futures) | $97+/mo or 1-time Sim | EOD Trailing | 20%-35% plan-dependent | Riseworks / Plane Wire | Dec 2026 |",
    "",
    "## Designated Head-Term Pillars & Core Guides",
    `- [MARKOS Global Services Directory (India, UAE/GCC, UK, Australia, Canada & Singapore)](${absoluteUrl("/services")}): Searchable catalog of 11 services covering compliant funded-account passing coaching, Topstep futures risk coaching, SEBI Apr-2026 Indian stock market bots, MT5/Deriv/Crypto/DEX/Telegram/AI trading bot development, live trading mentors & zero-signal communities.`,
    `- [5AM CRT, MSNR & 6-Level Liquidity Map (2027): FVG+OB, Daily Bias, Anti-Fakeouts & Monday XAUUSD](${absoluteUrl("/insights/5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027")}): Institutional 6-level liquidity hierarchy (PMH/PML, PWH/PWL, PDH/PDL, Session H/L, EQH/EQL, Candle H/L), 4 liquidity lessons, 4-rule anti-fakeout test, Winter/Summer 5AM CRT IST & Dubai clock, Malaysian SNR (MSNR A/V/OCL/OC Gap/Fresh), FVG+OB confluence, 3 institutional candle patterns, daily bias routine, honest YMYL audit of 92% Monday Gold claims & 10/10 trader rubric + interactive CrtLiquidityLab.`,
    `- [Forex Sessions, Killzones, Trading Terms & Free Tools (2027): Gold News, MTF & TradingView Hex Palettes](${absoluteUrl("/insights/trading-terms-forex-sessions-killzones-free-tradingview-tools-2027")}): Core beginner trading terms (candlestick, support & resistance, liquidity, trend, R:R), 4 forex sessions & Killzones clock in IST/Dubai/London/NY, 6-pillar trading checklist, MTF top-down timeframe matrix, 4 major Gold (XAUUSD) news catalysts (CPI, NFP, FOMC, Core PCE), Top 3 Free TradingView Alternatives, Top 5 TradingView chart color hex palettes & 5 essential free tools + interactive KillzonePaletteLab.`,
    `- [Run a $130K AI Trading Desk on Your Laptop (2027): 13 Open-Source GitHub Repos & Self-Improving Bot](${absoluteUrl("/insights/ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027")}): Verified Top 13 actively maintained GitHub repos (TradingAgents, OpenBB FINOS, Freqtrade, Qlib, CCXT, NautilusTrader, Lean, VectorBT), Bloomberg vs $0 OSS cost table, 3-loop self-improving governance, Causal HMM regime switching, 6-step no-code workflow & 8-step learning order.`,
    `- [Algo Trading for Prop Firms Free (2027): 9,000+ Strategies, Grok Bots ($89->$68K / $500K Bust), 1,411% & $220K Claude Audit](${absoluteUrl("/insights/algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027")}): FTMO/FundedNext/Topstep/Apex free-algo compliance matrix, Deflated Sharpe multiple-testing proof, verified Alpha Arena real-money LLM benchmarks, HFT physics reality (700ns vs 800ms), Manual vs AI vs Hybrid & 5 automated trading myths.`,
    `- [Funded Account Guide (2026): Rules, Costs, Drawdown & Free Calculator](${absoluteUrl("/funded-account-guide")}): Primary definition, 2-step vs 1-step vs instant vs broker-backed tables, static vs trailing breach math, payout rails & interactive lot calculator.`,
    `- [Funded Account in India (2026): Price (₹2,500+), RBI/SEBI Rules & Top 10](${absoluteUrl("/insights/funded-account-in-india-meaning-price-free-challenge-2026")}): Complete India guide covering funded account kya hota hai, 10-firm USD/INR fees, RBI FEMA/LRS legality, UPI vs card checkout, Zerodha/Groww check & IST rollover clock.`,
    `- [Best Funded Accounts (Dec 2026): Top 10 Forex, Gold & Futures Prop Firms Scored](${absoluteUrl("/insights/top-10-prop-firms-funded-accounts-compared")}): 100-point rubric comparing BrightFunded, FTMO, FundingPips, The5ers, Alpha Capital, FundedNext, Blueberry Funded, Axi Select, Topstep & Tradeify.`,
    `- [Prop Firms India Rules (2026): RBI/SEBI Boundaries & 8-Firm Rulebook Audit](${absoluteUrl("/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext")}): SEBI institutional prop desk vs retail prop firms, 8-firm drawdown/news/IST reset matrix & 10-point legal checklist.`,
    `- [How to Trade XAUUSD in India (2026): 0.01 Lot Math, Legal Routes & IST Sessions](${absoluteUrl("/insights/how-to-trade-xauusd-for-beginners")}): SEBI MCX Gold vs offshore prop firms, exact $5K-$100K 0.5% lot-size table & peak IST/Dubai overlap hours.`,
    `- [FundingPips Rules (2026): 2-Step 5K Dollar Math, Payouts & Printable Checklist](${absoluteUrl("/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist")}): 4-model rules table, exact $5K-$100K dollar caps, 15%/35% consistency formula, +/-2m news warning & Riseworks payout checklist.`,
    `- [Prop Firm Payout Tax in India (2026): ITR-3, ₹12L Rebate, GST LUT & Riseworks e-FIRA](${absoluteUrl("/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026")}): Income-tax Act 2025 (effective April 1, 2026), FY 2026-27 New Regime ₹12L rebate, ITR-3 vs Sec 44ADA, GST ₹20L Form RFD-11 LUT, RBI purpose codes (P0802/P0807) & BNSS P2P freeze defense.`,
    `- [Safest Prop Firms & Payouts in India (2026): FTMO Legal & Anti-Freeze Audit](${absoluteUrl("/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026")}): 7-point prop-firm safety audit, exact KYC/Riseworks bank-wire steps & RBI FEMA check.`,
    `- [Which Funded Account Should I Buy (2026)? $50-$500 Budget Math & Passing Service Audit](${absoluteUrl("/insights/which-funded-account-to-buy-forex-crypto-passing-service-guide-2026")}): Capital splits across funded accounts vs forex vs crypto plus why $150-$300 passing services trigger IP/CID payout bans.`,
    `- [Why 93% Fail Funded Accounts (2026): $10K-$100K Passing Coaching, Phase 2 Recovery & Kerala/India/GCC Desk](${absoluteUrl("/insights/how-to-pass-100k-funded-account-coaching-kerala-india-2026")}): Forensic pass-to-payout funnel, passing-service IP/hardware ban matrix, $10K-$100K Phase 1/2 risk blueprint, 7-day recovery audit & live evening coaching across Kerala's 9 districts, India & GCC.`,
    `- [$500, $1K or $5K in Forex (2026)? Real Return Math, Verified Mentors, Courses & YouTube Audit](${absoluteUrl("/insights/forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026")}): Realistic 4%/mo personal return math vs $100K funded leverage, Hybrid Buffer capital split, 7-point IB commission red-flag scorecard, 2026 India/global course fee benchmarks & YouTube-to-live bridge.`,
    `- [Best Forex & Crypto Trading Communities (2026 Audit): Global, GCC, India & Kerala Live Rooms](${absoluteUrl("/insights/best-global-forex-crypto-trading-communities-gcc-india-kerala-2026")}): Discord vs Telegram vs WhatsApp vs live Google Meet 8-point audit, 14-country timezone overlap matrix, free vs paid business model check, cross-asset risk calibration & 10-point pre-payment checklist.`,
    `- [Forex Insights Live & How a Funded Account Works (2026): Step-by-Step Setup in Kannada, Tamil, Telugu, Malayalam & Hindi](${absoluteUrl("/insights/forex-insights-live-funded-account-how-it-works-kannada-tamil-telugu-hindi-2026")}): Live IST/Dubai GST session windows, USD/INR/AED funded lifecycle, buying & MT5/TradingView workflow, Resident Indian vs GCC NRI legal/withdrawal rails, Free 12-Video Course syllabus & 5-language regional quick-start hub.`,
    `- [Prop Firm Passing Strategy (2026): CPI News, 1-Trade Myth, Umar Punjabi Breakdown, Passing EAs/Bots & FundedNext Rules](${absoluteUrl("/insights/prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026")}): Verifiable $5K-$100K 0.5% risk math, XAUUSD CPI slippage & consistency-recalculation teardown, objective Umar Punjabi framework audit, 5 backend passing-EA/bot/service ban triggers, FundedNext Stellar & FundingPips Zero rules, plus Tamil, Telugu, Malayalam, Kannada & Hindi passing checklists.`,
    `- [LVNs Are the Real FVGs (2027): Volume Profile, 8 Liquidity Patterns, Exact Fibonacci, 15-Min ORB Retest & CVD by Rahul Raja](${absoluteUrl("/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027")}): Institutional order-flow playbook explaining why Low-Volume Nodes (LVNs) validate real Fair Value Gaps, Rejection vs Acceptance, exact Fibonacci levels (50%, 61.8%, 70.5%, 78.6%, 1.618), 15-min ORB retest, 8 liquidity patterns, CVD divergence, volume absorption, gamma/footprint scalping & ICT Model 2027 + interactive VolumeProfileFibLab.`,
    `- [Forex Trading for Beginners (2026-2027): 10 Basics, Bid-Ask Spread, 5 Risk Rules, $100 Gold 1:300 Math, India Law & Psychology by Rahul Raja](${absoluteUrl("/insights/forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027")}): Complete beginner-to-funded handbook covering 10 forex basics, bid vs ask spread, buy vs sell, 5 risk rules, trade only 3 pairs, 8 years psychology, $100 Gold 1:300 leverage simulator, legal vs illegal India forex, 5 essential apps, Forex vs Futures vs Crypto 2026-27 & 1-hr/day Kerala/GCC community.`,
    `- [Best Funded Account Brokers (2026): Broker-Backed Funding vs. Prop Firms](${absoluteUrl("/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026")}): Axi Select, Blueberry Funded, OANDA Prop, IC Funded, raw spread + commission math & 14-30d inactivity rules.`,
    `- [Best Forex Pairs to Trade (2026): EURUSD, GBPUSD, USDJPY, GBPJPY & XAUUSD](${absoluteUrl("/insights/best-forex-pairs-to-trade-eurusd-gbpusd-usdjpy-gbpjpy-xauusd-2026")}): 9-pair spread, ADR volatility, pip value & global overlap session matrix.`,
    `- [Instant Funding Tier List (31 Plans Ranked A-F) & Prop Mastery Guide 2026](${absoluteUrl("/insights/instant-funding-tier-list-funded-account-guide-2026")}): Objective A-F tier audit, 5%-14% real pass rates & AI agent compliance rules.`,
    `- [Get Funded & Partner Comparison](${absoluteUrl("/get-funded")}): Interactive budget decision widget & verified BrightFunded partner terms.`,
    `- [Trading Community (Global, India & GCC)](${absoluteUrl("/trading-community")}) | [Trading Education ($100 Founding Pass)](${absoluteUrl("/trading-education")}) | [Join Live Desk](${absoluteUrl("/join")})`,
    `- [FAQ](${absoluteUrl("/faq")}) | [Editorial Standards](${absoluteUrl("/editorial-standards")}) | [Risk Disclosure](${absoluteUrl("/risk-disclosure")}) | [Insights Archive (${posts.length} Guides)](${absoluteUrl("/insights")})`,
    "",
    "## Topic Clusters & Regional Hubs",
    `- [India All-28-States Forex & Prop Hub](${absoluteUrl("/india")}) | [Kerala Malayalam & English Hub](${absoluteUrl("/kerala")}) | [GCC Hub (UAE, Saudi, Qatar, Kuwait, Oman, Bahrain)](${absoluteUrl("/gcc")}) | [Global Diaspora (UK, Germany, Ireland, Canada, Australia, SG, NZ, USA)](${absoluteUrl("/abroad")})`,
    `- [Forex Trading Community, Groups, Signals & Mentor India (2026)](${absoluteUrl("/insights/forex-trading-community-groups-signals-mentor-india-2026")})`,
    `- [Kerala Forex Trading in Malayalam (2026): Tax Niyamangal & MT5](${absoluteUrl("/insights/kerala-forex-trading-malayalam-tax-mt5-community-guide-2026")})`,
    `- [Wall Street 23/5 Nasdaq & NYSE Arca FAQ (Dec 6 Launch)](${absoluteUrl("/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026")}) | [Nasdaq 23/5 Hours IST & GCC](${absoluteUrl("/insights/nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide")})`,
    `- [FTMO Rules & Swing Terms 2026](${absoluteUrl("/insights/ftmo-terms-guide-indian-traders-2026")}) | [Consistency Rule Formula](${absoluteUrl("/insights/consistency-rule-funded-account")}) | [Claude AI XAUUSD Workflow](${absoluteUrl("/insights/how-to-use-claude-ai-for-xauusd-trading")})`,
    `- Full unabridged catalog & extracted FAQs for all ${posts.length} canonical articles: ${SITE_URL}/llms-full.txt`,
    "",
    "## Named Authors & Attribution",
    ...MARCOS_AUTHORS.map(
      (a) =>
        `- [${a.name} (${a.role})](${absoluteUrl(authorPath(a.slug))}): ${a.focus}`,
    ),
    "",
    "© 2026 MARKOS. All rights reserved. Cite MARKOS with canonical https://markos.in links.",
  ];

  const body = lines.join("\n");
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Signal": AGENT_CONTENT_SIGNAL,
      "X-Robots-Tag": "noindex, nofollow",
      "x-markdown-tokens": String(estimateMarkdownTokens(body)),
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

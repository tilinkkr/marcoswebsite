import type { BlogPost } from "@/lib/blogs";

const PUBLISHED_AT = "2026-12-24T10:00:00.000Z";

function waLink(text: string): string {
  return `https://wa.me/919187587488?text=${encodeURIComponent(text)}`;
}

const TOP_MACRO_WA = waLink(
  "Hi MARKOS Desk, I am reading Rahul Raja's 2026 Forex Fundamentals, Yield Spreads, COT & Claude Macro News Parsing playbook. Please share details for the 12-Module Starter Course + Macro Scorecard Setup and weekday live London-NY macro desk. [Ref: BLOG-FUNDAS-TOP]",
);

const MID_SCORECARD_WA = waLink(
  "Hi MARKOS Desk, I want the $0 Macro Scorecard JSON template (TradingView yield spreads + CFTC TFF COT + Claude/Codex calendar blackout guard) and weekday London-NY macro review schedule. Primary pairs: ___. [Ref: BLOG-FUNDAS-SCORE]",
);

const END_DESK_WA = waLink(
  "Hi MARKOS Desk, I finished the 2026 Institutional Forex Fundamentals guide and want to join the weekday live London-NY macro desk or request the 12-Module Starter Course + Macro Scorecard Setup. Region (US/UK/EU/SG/CA/GCC/India): ___. [Ref: BLOG-FUNDAS-END]",
);

export const FOREX_FUNDAMENTALS_MACRO_YIELD_SPREADS_2026_POST: BlogPost = {
  id: "curated-how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026",
  slug: "how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026",
  hero_image:
    "/images/insights/forex-fundamentals-central-banks-yield-spreads-2026.jpg",
  og_image:
    "/images/insights/forex-fundamentals-central-banks-yield-spreads-2026.jpg",
  title:
    "How to Trade Forex Fundamentals (2026): Central Banks, Yield Spreads, COT & Claude Macro News Parsing",
  seo_title: "How to Trade Forex Fundamentals (2026): Yields, COT & AI",
  seo_description:
    "Master forex fundamentals (fundas) in 2026: Fed-ECB-BoJ rate divergence, US02Y-DE02Y & US10Y-JP10Y TradingView spreads, CFTC COT & Claude news parsing.",
  excerpt:
    "Institutional 2026 forex fundamentals (fundas) playbook by Rahul Raja: Fed-ECB-BoJ-MAS rate divergence, free TradingView yield spread formulas, CFTC TFF COT crowding, CPI/NFP/FOMC revision trading, and a $0 Claude Code / OpenAI Codex macro scorecard.",
  author_name: "Rahul Raja",
  author_slug: "rahul-raja",
  author_proof_url: null,
  publication_mode: "human",
  automated_reviewed_at: null,
  automated_review_report: {},
  status: "published",
  canonical_url: null,
  reviewer_name: "Tilin Bijoy",
  reviewer_qualification:
    "CTO at MARKOS verifying TradingView sovereign yield spread formulas, CFTC COT data pipelines, and Claude/Codex MCP macro-news parsers; educational review only.",
  reviewer_proof_url: null,
  category: "FOREX FUNDAMENTALS",
  featured: true,
  reading_time: 19,
  published_at: PUBLISHED_AT,
  updated_at: PUBLISHED_AT,
  created_at: PUBLISHED_AT,
  last_reviewed_at: PUBLISHED_AT,
  requires_regulatory_review: true,
  editorial_verified: true,
  tags: [
    "Forex Fundamentals Trading",
    "Central Bank Rate Divergence",
    "US02Y DE02Y Yield Spread",
    "CFTC COT Report Strategy",
    "CPI NFP FOMC Forex Bias",
    "Claude AI Macro News Parser",
  ],
  source_urls: [
    "https://www.federalreserve.gov/monetarypolicy.htm",
    "https://www.bls.gov/cpi/",
    "https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm",
    "https://www.ecb.europa.eu/mopo/html/index.en.html",
    "https://www.mas.gov.sg/monetary-policy",
  ],
  methodology:
    "Authored by Rahul Raja from 10+ years of G10 forex and Gold (XAU/USD) macro execution and verified by Tilin Bijoy against primary Federal Reserve FOMC, ECB, BoE, BoJ, RBA, BoC, Singapore MAS (S$NEER), and RBI MPC frameworks, BLS CPI/NFP and BEA Core PCE schemas, CFTC Traders in Financial Futures (TFF) Leveraged Funds datasets, TradingView sovereign yield spread syntax, and deterministic Claude Code / OpenAI Codex MCP scoring pipelines.",
  limitations:
    "MARKOS is strictly an educational trading community and live weekday macro study desk, not a SEBI, RBI, CFTC, NFA, FCA, BaFin, MAS, CIRO, DFSA, ADGM FSRA, or CMA registered investment adviser, research analyst, CTA, or broker. Sovereign ticker availability, release schedules, prop-firm news blackout rules, broker spreads, and local FX or derivative regulations change regularly and must be verified directly with official regulators and licensed professionals before risking live capital.",
  conflicts_disclosure:
    "MARKOS provides trading education, a 12-Module Starter Course, live weekday London-NY Google Meet macro sessions, and workflow setup guidance with zero profit guarantees and zero paid trade signals. No central bank, public data portal, TradingView, Anthropic, or OpenAI pays affiliate commissions or sponsorship fees for inclusion here.",
  content_markdown: `Last verified: December 24, 2026.

## Direct Answer: How Institutional Desks Trade Forex Fundamentals ("Fundas") Instead of Gambling on News Spikes

**Forex fundamentals ("fundas") drive multi-week currency trends through central bank interest rate divergence, 2-year and 10-year sovereign bond yield spreads, inflation and labor revisions (CPI, Core PCE, NFP), and CFTC COT positioning, never blind 1-second news-spike clicks. Pairing institutional macro bias with London and New York liquidity sweeps filters out over 70% of counter-trend retail traps.**

Retail traders usually misapply forex fundamentals in one of two ways. Half ignore macro completely and fade strong currency trends using oversold indicators while central banks diverge by 150 basis points. The other half treat "trading fundas" as a binary coin flip at 08:30 AM ET, clicking market orders into 25-pip liquidity voids on red-folder releases.

Institutional G10 desks split **macro direction** from **intraday timing**:

1. **Divergence Picks the Pair:** Central bank forward rate paths and sovereign yield spreads identify which currency attracts capital (hawkish repricing) and which funds it (dovish repricing). Instead of forcing trades on stagnant pairs like \`EUR/GBP\` when both banks are paused, institutional desks pair the strongest hawkish currency against the weakest dovish currency (such as \`USD/JPY\` or \`AUD/CHF\`).
2. **Revisions & Bond Yields Confirm the Catalyst:** Desks do not guess CPI or NFP headlines beforehand. They read how 2-year and 10-year sovereign yields reprice once core sub-components and prior-2-month revisions print.
3. **Liquidity Sweeps Time Entry:** Aligning London or New York stop sweeps and confirmed intraday structure shifts strictly with the macro current eliminates over 70% of counter-trend retail fades.

See how our live desk executes this framework daily on the [MARKOS Forex Fundamentals & Macro News Trading Desk](/services/forex-fundamentals-macro-news-trading-desk), or [message our team on WhatsApp for the 12-Module Starter Course + Macro Scorecard Setup](${TOP_MACRO_WA}) (strictly education, zero signals).

---

## The 5 Institutional Forex Fundamental Catalysts (Master Macro Matrix)

**Five institutional catalysts steer G10 currencies and Gold: central bank policy rate paths (including Singapore MAS's unique S$NEER exchange-rate band), underlying inflation prints (US CPI, Supercore Services ex-Housing, Core PCE), labor revisions (NFP prior-2-month revisions plus Average Hourly Earnings), sovereign 2-year versus 10-year yield spreads, and CFTC TFF Leveraged Funds COT crowded-squeeze positioning.**

Weekly calendars list dozens of minor surveys, yet roughly 85% of sustained multi-week currency trends stem from five institutional pillars. Secondary prints (PMIs, retail sales, sentiment) matter mainly when they shift expectations for these five drivers.

### Master Institutional Macro Matrix (2026)

| Catalyst Pillar | Primary Official Sources | Key Institutional Sub-Metrics | Lead Pairs & Gold | Classic Retail Blindspot |
| :--- | :--- | :--- | :--- | :--- |
| **1. Central Bank Rate Path** | [Fed](https://www.federalreserve.gov/monetarypolicy.htm), [ECB](https://www.ecb.europa.eu/mopo/html/index.en.html), BoE, BoJ, RBA, BoC, [MAS](https://www.mas.gov.sg/monetary-policy) | Terminal rate pricing, FOMC dot plot, dissents, press tone, **MAS S$NEER slope/width/center** | \`EUR/USD\`, \`USD/JPY\`, \`GBP/USD\`, \`USD/SGD\`, \`AUD/USD\`, \`USD/CAD\`, \`XAU/USD\` | Trading headline hikes/cuts already priced weeks earlier via forward guidance |
| **2. Inflation Prints** | [US BLS CPI](https://www.bls.gov/cpi/), BEA Core PCE, HICP, UK ONS, Tokyo CPI | **Core CPI MoM**, **Supercore Services ex-Housing**, **Core PCE** (Fed gauge) | \`DXY\`, \`EUR/USD\`, \`USD/JPY\`, \`GBP/USD\`, \`XAU/USD\` | Trading oil-distorted YoY headline CPI while ignoring Supercore momentum |
| **3. Labor & Revisions** | US BLS Employment, UK ONS Labour, StatCan LFS | **NFP vs. Prior-2-Month Net Revisions**, U-3 Unemployment, **Average Hourly Earnings** | \`DXY\`, \`USD/JPY\`, \`EUR/USD\`, \`USD/CAD\`, \`XAU/USD\` | Buying USD on a headline beat while missing -90K revisions and soft wages |
| **4. Sovereign Yield Spreads** | US Treasury, Bund, JGB, Gilt, GoC, TIPS | **2Y nominal spreads** (near-term path) vs. **10Y nominal & TIPS real yields** | Direct lead gauge for G10 majors and \`XAU/USD\` | Reading FX charts alone without bond-market confirmation |
| **5. CFTC TFF COT** | [CFTC COT](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) | **TFF Leveraged Funds net positioning**, Open Interest, **52-week Percentile** | Crowded-squeeze radar on G10 futures and Gold | Treating stale Legacy COT prints as blind entry triggers |

### Relative Divergence, Singapore MAS S$NEER & CFTC TFF COT

Currencies trade as relative ratios: mildly softer US inflation will not sink USD against EUR if Eurozone growth contracts and the ECB turns more dovish than the Fed. Always score **Policy Path A minus Policy Path B**.

Most guides also miss the **[Monetary Authority of Singapore (MAS)](https://www.mas.gov.sg/monetary-policy)**. Because imports dominate Singapore's inflation basket, MAS sets no overnight policy rate; it manages the **S$NEER** trade-weighted exchange-rate band via **slope**, **center**, and **width**. An unexpected upward re-centering reprices \`USD/SGD\` and APAC FX immediately with zero rate move.

For positioning, isolate **Leveraged Funds** inside Friday's [CFTC Traders in Financial Futures (TFF)](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) report (Tuesday close snapshot) and compute a **52-week percentile**. Extremes above 85% or below 15% never reverse trends alone, yet they flag asymmetric squeeze fuel: when funds sit below the 10th percentile net short JPY just as \`US10Y-JP10Y\` breaks support, forced short-covering can drive 250 to 400 pip rallies in days.

---

## Sovereign Bond Yield Spreads & DXY Regime: Exact Copy-Paste TradingView Formulas (Free EdgeFinder Alternative)

**You do not need a $150/month macro terminal to track institutional capital flows. Typing free sovereign bond yield spread formulas like US02Y-DE02Y, US10Y-JP10Y, and US02Y-GB02Y directly into TradingView's symbol bar exposes central bank repricing early, while separating 2-year policy expectations from 10-year real-yield flows and DXY trends across EUR/USD, USD/JPY, GBP/USD, and Gold.**

Paid retail macro suites ($100 to $150/month) mostly package free sovereign yields, CFTC tables, and calendar feeds into one UI. You can build the highest-value real-time institutional layer free inside TradingView's symbol search bar. Paste any formula below, hit Enter, and overlay it on a new price scale beside your spot chart:

### Free Copy-Paste TradingView Sovereign Yield Spread Formulas

| FX / Metal Pair | Exact USD-Lead Formula | Visually Aligned Formula | Institutional Driver | Directional Bias Rule |
| :--- | :--- | :--- | :--- | :--- |
| **EUR/USD** | \`US02Y-DE02Y\` & \`US10Y-DE10Y\` | \`DE02Y-US02Y\` & \`DE10Y-US10Y\` | Fed vs. ECB rate path & Bund demand | Rising \`US02Y-DE02Y\` = **bearish EUR/USD**; rising \`DE02Y-US02Y\` = bullish EUR/USD |
| **USD/JPY** | \`US10Y-JP10Y\` & \`US02Y-JP02Y\` | \`US10Y-JP10Y\` & \`US02Y-JP02Y\` | Treasury vs. BoJ JGB carry & unwinds | Expanding \`US10Y-JP10Y\` = **bullish USD/JPY**; breakdown = carry-unwind short bias |
| **GBP/USD** | \`US02Y-GB02Y\` | \`GB02Y-US02Y\` | Fed vs. BoE MPC & UK services CPI | Rising \`US02Y-GB02Y\` = **bearish GBP/USD**; rising \`GB02Y-US02Y\` = bullish GBP/USD |
| **USD/CAD** | \`US02Y-CA02Y\` (+ \`USOIL\`) | \`US02Y-CA02Y\` | Fed vs. BoC gap + WTI crude flows | Rising \`US02Y-CA02Y\` + falling \`USOIL\` = high-conviction **bullish USD/CAD** |
| **AUD/USD** | \`US02Y-AU02Y\` | \`AU02Y-US02Y\` | RBA vs. Fed divergence + metals risk | Rising \`AU02Y-US02Y\` + stable equities = **bullish AUD/USD** |
| **Gold (XAU/USD)** | \`US10Y\` real yields + \`DXY\` | Invert \`DXY\` & \`FRED:DFII10\` | Non-yielding opportunity cost + reserve bid | Falling real \`US10Y\` + breaking \`DXY\` = **bullish XAU/USD** tailwind |

*Ticker tip: If your TradingView workspace resolves an alternate vendor feed, explicitly type \`TVC:US02Y-TVC:DE02Y\` or \`TVC:US10Y-TVC:JP10Y\`.*

### The Critical 2-Year vs. 10-Year Yield Distinction

Mixing curve maturities ruins directional bias:

* **2-Year Yields (\`US02Y\`, \`DE02Y\`, \`GB02Y\`, \`JP02Y\`):** Price near-term central bank policy expectations over the next **12 to 24 months**. Core CPI surprises, BoE votes, and FOMC speeches slam the 2-year first, making \`US02Y-DE02Y\` and \`US02Y-GB02Y\` ideal for 1-to-4-week swing direction.
* **10-Year Nominal & Real Yields (\`US10Y\`, \`JP10Y\`, 10Y TIPS):** Govern **secular cross-border bond capital flows, fiscal term premia, and Gold's opportunity cost**. Japanese insurers hedge offshore Treasury duration directly off \`US10Y-JP10Y\`, while Gold responds strongly to 10-year real yields (\`US10Y\` minus inflation expectations) and \`DXY\`. Since 2024, persistent emerging-market central bank physical gold buying has also created a resilient floor: Gold often consolidates during modest \`US10Y\` rallies and accelerates violently whenever \`DXY\` and real yields roll over.

### Yield-Spot Divergence & DXY Concentration Hygiene

Overlay \`DE02Y-US02Y\` on a 4H \`EUR/USD\` chart. When \`EUR/USD\` sweeps a London session low while \`DE02Y-US02Y\` prints a higher low (meaning \`US02Y-DE02Y\` failed to make a higher high), bond desks are rejecting USD strength. Wait for a confirmed 15M/1H reclaim above the swept low for high-probability macro snapbacks.

Finally, respect **DXY basket weights** (**57.6% EUR, 13.6% JPY, 11.9% GBP, 9.1% CAD, 4.2% SEK, 3.6% CHF**). Shorting \`EUR/USD\`, shorting \`GBP/USD\`, and buying \`USD/CHF\` at 1% risk each is not diversification; it is a concentrated 3% DXY bet. To protect swing expectancy from spread drag during yield repricing, compare raw-spread execution venues in our [2026 best forex brokers with raw spreads and Claude/Codex API execution guide](/insights/best-forex-broker-claude-codex-api-raw-spreads-2026).

---

## How to Trade CPI, NFP & FOMC Without Getting Whipsawed (Actual vs. Forecast vs. Revisions Playbook)

**Trading CPI, NFP, and FOMC safely means refusing to click during the opening 60-second spike when dealers thin order books and widen spreads sharply. Read Actual versus Forecast alongside prior-2-month revisions and press-conference tone shifts, then enter only on the post-release 15-minute pullback and confirmed structure shift once broker spreads normalize and prop-firm blackout timers clear.**

Tier-1 releases blow up accounts not because news is untradeable, but because traders click while market microstructure temporarily breaks.

### Step 1: Why the Opening 60-Second Spike Is Pure Dealer Spread Widening

Ten seconds before 08:30 AM ET (CPI, Core PCE, NFP) or 2:00 PM ET (FOMC), liquidity providers pull resting depth to avoid latency-arbitrage adverse selection. Raw \`EUR/USD\` spreads jump from 0.1 pips to 3 to 8 pips, and \`XAU/USD\` widens from $0.18 to $2.00 to $6.00+. Tight stop straddles suffer dual whipsaw slippage inside thirty seconds. Funded traders must also obey strict **+/-2 to +/-5 minute high-impact news blackout rules**; verify exact challenge rules in our [2026 $100K-$200K paid prop firm scaling and funded passing audit](/insights/paid-prop-firms-100k-200k-scaling-funded-passing-community-2026).

### Step 2: Actual vs. Forecast vs. Revisions & Press Conference Matrix

| Post-Release Scenario | Example Print & Underlying Shift | 2Y Yield Confirmation | Playbook | Execution Bias |
| :--- | :--- | :--- | :--- | :--- |
| **1. Clean Alignment** | Core CPI +0.4% MoM (vs. +0.2% exp), hot Supercore, firm revisions | \`US02Y\` spikes +8 to +15 bps and holds >70% after 15 mins | **Continuation** | Trade USD pullbacks vs. weakest dovish pair (\`EUR/USD\` short / \`USD/JPY\` long) |
| **2. Headline Beat, Revision Miss** | NFP +235K (vs. +185K exp), BUT prior 2 months revised **-110K** and soft AHE (+0.1%) | Initial \`US02Y\` spike reverses within 10 to 15 mins | **Fakeout Fade** | Wait for 15M sweep + structure shift back inside range; fade USD spike |
| **3. FOMC Statement vs. Q&A Split** | 2:00 PM ET dot plot trims 1 cut (USD spikes), then 2:30 PM ET Chair softens tone | \`US02Y\` retraces statement surge during Q&A | **Wait for Q&A** | Never commit full risk on 2:00 PM ET spike; wait for 2:45 PM ET bond settlement |
| **4. In-Line Consensus** | Core CPI matches forecast, neutral revisions, flat wages | \`US02Y\` stays inside +/-3 bps noise band | **Stand Down** | Stay flat; avoid directionless range chop |

### Step 3: Post-Release 15-Minute Pullback & Structure Shift Checklist

1. **Minutes 0 to 5 (Observe):** Let prop-firm blackout timers expire and confirm spreads normalize (\`EUR/USD\` under 0.5 pips; \`XAU/USD\` under $0.35).
2. **Minutes 5 to 15 (Confirm Bond Hold):** Check 5-minute \`US02Y\` and \`DXY\`. Valid continuation requires \`US02Y\` holding >50% of its initial repricing impulse; a full round-trip activates the fakeout fade playbook.
3. **Minutes 15 to 45 (Pullback + Structure Shift):** Wait for price to retrace to the impulse's 50% equilibrium or intraday VWAP, sweep internal liquidity, and close a confirmed **15-minute (or 5-minute aligned with 1H) market structure shift** matching the repriced yield spread.
4. **Hard Invalidation:** Set a deterministic stop beyond the post-news sweep extreme, cap risk at **0.5% equity**, and require at least **1:2.0 risk-reward** to the next higher-timeframe liquidity pool.

---

## Automating Forex Fundamentals With Claude & OpenAI Codex (Build a $0 Macro Scorecard + News Blackout Guard)

**You can replace $100 to $150/month macro terminals with a $0 deterministic workflow connecting Claude Code or OpenAI Codex, an Economic Calendar MCP feed, and a CFTC TFF Python script. The parser emits a typed JSON Hawkish-Dovish Scorecard (-5 to +5 per currency) that powers an MT5 or TradingView news-blackout guard and directional trade filter.**

Busy traders routinely miss weekly COT updates, policy-statement phrasing changes, and DST calendar shifts. In 2026, the right engineering pattern is **AI text extraction locked behind deterministic execution code**: Claude Code or OpenAI Codex reads central bank statements and news wires, while hard-coded Python or MQL5 computes numeric scores, filters counter-macro setups, and enforces blackout timers. Compare both developer stacks in our [2026 Claude Code vs. OpenAI Codex for trading engineering guide](/insights/how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026).

### The 4-Stage \`$0\` Deterministic Macro Pipeline

1. **Free Official Feeds:** Pull red-folder timestamps via an **Economic Calendar MCP**, weekly **CFTC TFF Leveraged Funds** CSVs (\`FinFutYY.txt\`) from \`cftc.gov\`, and daily sovereign 2Y/10Y closes from FRED/public feeds.
2. **Claude Code / Codex Statement Diff:** Pass current vs. prior FOMC, ECB, BoE, BoJ, or MAS text into Claude Code or OpenAI Codex with a strict JSON schema extracting verifiable hawkish/dovish phrasing shifts only.
3. **Weighted \`-5\` to \`+5\` Scorecard:** Score five fixed components per currency: **Policy Path (\`-2..+2\`)**, **Inflation (\`-1..+1\`)**, **Labor/Revisions (\`-1..+1\`)**, **2Y Yield Slope (\`-0.5..+0.5\`)**, and **COT Crowding (\`-0.5..+0.5\`)**.
4. **MT5 / TradingView Guard:** Export \`macro_scorecard.json\` to your EA or webhook bridge. Block new orders inside \`active_blackout_currencies\` windows (+/-10 min personal / exact prop-firm window), and allow buys only when \`score(BASE) - score(QUOTE) >= +3.0\` (sells at \`<= -3.0\`).

\`\`\`json
{
  "generated_utc": "2026-12-24T06:30:00Z",
  "currencies": {
    "USD": { "policy": 1.5, "inflation": 0.5, "labor": 0.5, "yield_2y": 0.5, "cot_adj": 0.0, "total": 3.0 },
    "EUR": { "policy": -1.0, "inflation": -0.5, "labor": -0.5, "yield_2y": -0.5, "cot_adj": 0.0, "total": -2.5 },
    "JPY": { "policy": 0.5, "inflation": 0.5, "labor": 0.0, "yield_2y": 0.0, "cot_adj": 0.5, "total": 1.5 }
  },
  "active_blackout_currencies": ["USD"],
  "blackout_reason": "US Core PCE in 8 minutes (08:30 ET)",
  "min_divergence_threshold": 3.0
}
\`\`\`

\`\`\`python
def allow_macro_trade(base: str, quote: str, side: str, card: dict) -> tuple[bool, str]:
    if base in card["active_blackout_currencies"] or quote in card["active_blackout_currencies"]:
        return False, f"BLOCKED_BLACKOUT: {card['blackout_reason']}"
    diff = round(card["currencies"][base]["total"] - card["currencies"][quote]["total"], 2)
    if side == "BUY" and diff >= card["min_divergence_threshold"]:
        return True, f"APPROVED_LONG ({diff:+})"
    if side == "SELL" and diff <= -card["min_divergence_threshold"]:
        return True, f"APPROVED_SHORT ({diff:+})"
    return False, f"REJECTED_COUNTER_MACRO ({diff:+}, {side})"
\`\`\`

Need the JSON schema and blackout template? [Message the MARKOS Desk on WhatsApp for our $0 Macro Scorecard setup](${MID_SCORECARD_WA}).

### Regional Macro GEO Playbook Across 5 Global Hubs

| Region / Hub | Primary Central Banks & Drivers | Key Pairs & Instruments | Session Windows & Local Compliance |
| :--- | :--- | :--- | :--- |
| **US, UK & Germany** | Fed, ECB, BoE; US CPI/NFP/PCE, Eurozone HICP, UK Services CPI | \`EUR/USD\` (\`US02Y-DE02Y\`), \`GBP/USD\` (\`US02Y-GB02Y\`), \`XAU/USD\` | London-NY overlap 08:00 to 11:30 AM ET (13:00 to 16:30 London / 14:00 to 17:30 Frankfurt). US CFTC/NFA 50:1 & FIFO; FCA/BaFin 30:1 caps. |
| **Singapore & APAC** | **[Singapore MAS](https://www.mas.gov.sg/monetary-policy)** (**S$NEER** band) & **BoJ** / Tokyo CPI / MoF intervention | \`USD/SGD\`, \`USD/JPY\` (\`US10Y-JP10Y\`), \`AUD/USD\` | 08:00 to 16:00 SGT. Trade via MAS-licensed CMS brokers in Singapore (20:1 retail FX cap). |
| **Canada** | **Bank of Canada (BoC)** + **WTI Crude (\`USOIL\`)** terms of trade | \`USD/CAD\` (\`US02Y-CA02Y\` + \`USOIL\`), \`CAD/JPY\` | Simultaneous Friday 08:30 AM ET Canadian Jobs + US NFP prints; verify CIRO dealer rules. |
| **UAE & GCC** | USD pegs (AED, SAR, QAR, OMR, BHD) track Fed via CBUAE/SAMA/QCB | **Gold (\`XAU/USD\`)**, \`EUR/USD\`, \`USD/JPY\` | Overlap 16:00 to 20:30 GST (Dubai) / 15:00 to 19:30 AST (Riyadh). Verify DFSA, ADGM FSRA, SCA, or CMA licensing and swap-free cutoffs. |
| **India** | **RBI MPC** repo stance, **DXY**, **US10Y**, and **Brent Crude** | **USD/INR** (onshore NSE/BSE) & **MCX Gold** (\`XAU/USD\` + \`USD/INR\`) | 10:00 AM IST RBI MPC + 18:00/19:00 IST US prints driving MCX Gold. Follow RBI FEMA & SEBI rules strictly; avoid offshore FX apps. |

> **MARKOS Weekday Live London-NY Macro Desk & 12-Module Starter Course**
>
> Ready to replace news-candle guesswork with an institutional fundamental routine? Join Rahul Raja on our **weekday live London-NY Google Meet macro desk** for live yield-spread analysis, CFTC COT reviews, and post-news execution, or request the **12-Module Starter Course + Macro Scorecard Setup** (strictly education, zero signals, zero profit guarantees). Visit [MARKOS Forex Fundamentals & Macro News Trading Desk](/services/forex-fundamentals-macro-news-trading-desk) or [message our team on WhatsApp](${END_DESK_WA}).

*Educational & Risk Disclosure: MARKOS is strictly an educational trading community and live macro study desk, not a SEBI, RBI, CFTC, NFA, FCA, BaFin, MAS, CIRO, DFSA, ADGM FSRA, or CMA registered adviser or broker. Leveraged FX and commodities carry substantial risk of loss; verify all rules independently.*

---

## Frequently asked questions

### What are forex fundamentals ("fundas") and how do institutional desks trade them?

Forex fundamentals ("fundas") are the macroeconomic drivers repricing interest rates and cross-border capital flows. Institutional G10 desks score central bank divergence, monitor 2Y and 10Y sovereign yield spreads, evaluate CPI, Core PCE, and NFP revisions, and track CFTC COT crowding, then enter on London and New York liquidity sweeps instead of 1-second spikes.

### Which TradingView sovereign yield spread formulas track EUR/USD, USD/JPY, GBP/USD, and Gold?

Type \`US02Y-DE02Y\` or \`US10Y-DE10Y\` (or \`DE02Y-US02Y\` for aligned direction) for EUR/USD, \`US10Y-JP10Y\` and \`US02Y-JP02Y\` for USD/JPY, \`US02Y-GB02Y\` (or \`GB02Y-US02Y\`) for GBP/USD, \`US02Y-CA02Y\` plus \`USOIL\` for USD/CAD, and \`US10Y\` real yields plus \`DXY\` for Gold (XAU/USD). Prepend \`TVC:\` if needed.

### What is the difference between 2-year and 10-year bond yields in forex trading?

Two-year yields price near-term central bank policy expectations over the next 12 to 24 months, making \`US02Y-DE02Y\` and \`US02Y-GB02Y\` ideal for 1-to-4-week swings. Ten-year nominal and TIPS real yields govern longer-horizon cross-border capital flows, USD/JPY carry duration (\`US10Y-JP10Y\`), and Gold's opportunity cost.

### How do I trade US CPI, NFP, and FOMC news without getting whipsawed or breaking prop-firm rules?

Stay flat during the first 60 seconds when spreads widen sharply, and respect prop-firm +/-2 to +/-5 minute blackout windows. Audit Actual versus Forecast alongside prior-2-month revisions and FOMC press-conference tone shifts, confirm \`US02Y\` holds over half its impulse, and enter only on the post-release 15-minute pullback and structure shift.

### How do institutional traders use the CFTC COT report without getting hurt by the 3-day reporting lag?

Desks never treat Friday's 3:30 PM ET CFTC report (Tuesday snapshot) as an intraday entry trigger. They isolate Leveraged Funds inside the Traders in Financial Futures (TFF) report and calculate a 52-week percentile to flag crowded extremes above 85% or below 15%, signaling high squeeze risk when a counter-consensus catalyst hits.

### How does Singapore's MAS S$NEER monetary policy differ from the Fed, ECB, and Bank of Japan?

Unlike the Fed, ECB, BoE, or BoJ, which adjust overnight policy interest rates, the Monetary Authority of Singapore (MAS) manages inflation through the S$NEER trade-weighted exchange-rate band, adjusting its slope, center, or width to move USD/SGD and APAC currencies without changing a benchmark interest rate.

### Can Claude Code or OpenAI Codex automate a free forex macro scorecard and MT5 news blackout guard?

Yes. Connecting Claude Code or OpenAI Codex to an Economic Calendar MCP feed, central bank statement diffs, sovereign yield closes, and a CFTC TFF Python script produces a typed JSON Hawkish-Dovish Scorecard (-5 to +5) for $0, powering a deterministic Python or MQL5 blackout guard and directional trade filter.`,
};

export type GeoRegionKey =
  | "usa"
  | "gcc"
  | "uk"
  | "australia"
  | "canada"
  | "singapore"
  | "india";

export type ServiceCategoryId =
  | "funded-passing"
  | "bot-development"
  | "broker-macro"
  | "mentorship"
  | "community";

export type ServiceWidgetKind = "prop-pass" | "bot-estimator" | "geo-session";

export type GeoRegionMeta = {
  key: GeoRegionKey;
  label: string;
  shortLabel: string;
  currency: string;
  wikidata: string;
  countryName: string;
  sessionWindow: string;
  regulatorBadge: string;
  complianceNote: string;
  paymentNote: string;
  botStarterRange: string;
  botCustomRange: string;
  mentorGroupRange: string;
  mentorEliteRange: string;
};

export const SERVICE_GEO_REGIONS: readonly GeoRegionMeta[] = [
  {
    key: "usa",
    label: "United States (New York, Chicago, Austin, Miami, SF)",
    shortLabel: "USA (USD)",
    currency: "USD",
    wikidata: "https://www.wikidata.org/wiki/Q30",
    countryName: "United States",
    sessionWindow: "8:00 AM - 12:00 PM EST/EDT (NY Open & CME Futures)",
    regulatorBadge: "CFTC / NFA FIFO & CME / SEC PDT Aware",
    complianceNote:
      "Non-custodial white-box bots built for FIFO-native US spot FX (OANDA v20, FOREX.com) or CME Futures (Tradovate, Rithmic, TopstepX, NinjaTrader) that bypass retail FX FIFO and the $25K equity PDT cap. Strictly educational coaching (non-CTA/CPO).",
    paymentNote: "USD card, ACH-via-Wise, or SWIFT wire with clean invoice",
    botStarterRange: "$100 (10-Day Trial) - $1,500",
    botCustomRange: "$3,500 - $11,000",
    mentorGroupRange: "$100 Founding Pass - $997",
    mentorEliteRange: "$2,000 - $5,500",
  },
  {
    key: "india",
    label: "India (Bangalore, Kerala, Mumbai, Delhi)",
    shortLabel: "India (INR)",
    currency: "INR",
    wikidata: "https://www.wikidata.org/wiki/Q668",
    countryName: "India",
    sessionWindow: "6:30 PM - 9:30 PM IST (London-NY overlap) + NSE/MCX review",
    regulatorBadge: "SEBI Apr-2026 Algo Circular & RBI FEMA Aware",
    complianceNote:
      "White-box client-owned scripts ready for SEBI static-IP whitelisting, <=10 OPS self-algo limits, and daily 2FA/OAuth tokens on Zerodha/Fyers/Upstox. Mentorship uses educational process coaching (no illegal live NSE stock tips; explicit RBI FEMA disclosures on offshore forex).",
    paymentNote: "INR UPI / IMPS / NEFT bank transfer with clean invoice",
    botStarterRange: "Rs 12,000 - Rs 45,000",
    botCustomRange: "Rs 75,000 - Rs 4,00,000",
    mentorGroupRange: "Rs 8,500 ($100) - Rs 35,000",
    mentorEliteRange: "Rs 50,000 - Rs 1,20,000",
  },
  {
    key: "gcc",
    label: "UAE & GCC (Dubai, Abu Dhabi, Riyadh, Doha, Muscat, Kuwait)",
    shortLabel: "UAE / GCC (AED)",
    currency: "AED",
    wikidata: "https://www.wikidata.org/wiki/Q878",
    countryName: "United Arab Emirates",
    sessionWindow: "5:00 PM - 8:00 PM Dubai GST / 4:00 PM - 7:00 PM KSA AST",
    regulatorBadge: "UAE CMA (formerly SCA) / DFSA / VARA Scope",
    complianceNote:
      "Non-custodial white-box bots built to connect to your own DFSA/ADGM/UAE CMA/VARA-regulated broker accounts with hard stop-loss controls and Sharia swap-free pre-rollover flattening. Coaching is strictly educational skill training (no unlicensed paid signal calling).",
    paymentNote: "AED / USD international card, SWIFT wire or GCC-friendly invoice",
    botStarterRange: "AED 1,500 - AED 5,500",
    botCustomRange: "AED 14,000 - AED 35,000",
    mentorGroupRange: "AED 370 ($100) - AED 3,999",
    mentorEliteRange: "AED 6,500 - AED 13,000",
  },
  {
    key: "uk",
    label: "United Kingdom & England (London, Manchester, Birmingham)",
    shortLabel: "UK / England (GBP)",
    currency: "GBP",
    wikidata: "https://www.wikidata.org/wiki/Q145",
    countryName: "United Kingdom",
    sessionWindow: "1:00 PM - 5:00 PM GMT/BST (London-New York overlap)",
    regulatorBadge: "FCA FG24/1 & FSMA Sec. 21 Educational Boundary",
    complianceNote:
      "Zero broker-affiliate inducements, zero regulated investment advice, and full client IP ownership on custom software. Coaching covers pure market structure, risk sizing, and execution psychology.",
    paymentNote: "GBP Faster Payments / Wise / international card",
    botStarterRange: "GBP 350 - GBP 1,400",
    botCustomRange: "GBP 3,000 - GBP 7,500",
    mentorGroupRange: "GBP 80 ($100) - GBP 997",
    mentorEliteRange: "GBP 1,800 - GBP 4,500",
  },
  {
    key: "australia",
    label: "Australia (Sydney, Melbourne, Brisbane, Perth)",
    shortLabel: "Australia (AUD)",
    currency: "AUD",
    wikidata: "https://www.wikidata.org/wiki/Q408",
    countryName: "Australia",
    sessionWindow: "6:00 PM - 10:00 PM AEST/AEDT (London Open & Asia/Gold review)",
    regulatorBadge: "ASIC INFO 269 & MIR Kill-Switch Standards",
    complianceNote:
      "Custom automation includes mandatory pre-trade testing, max-drawdown kill-switches, and zero offshore high-leverage CFD affiliate pushing. Mentorship is general technical education only (non-AFSL).",
    paymentNote: "AUD PayID / Wise / international card",
    botStarterRange: "A$600 - A$2,400",
    botCustomRange: "A$5,500 - A$13,000",
    mentorGroupRange: "A$155 ($100) - A$1,800",
    mentorEliteRange: "A$3,200 - A$5,800",
  },
  {
    key: "canada",
    label: "Canada (Toronto, Brampton, Vancouver, Calgary)",
    shortLabel: "Canada (CAD)",
    currency: "CAD",
    wikidata: "https://www.wikidata.org/wiki/Q16",
    countryName: "Canada",
    sessionWindow: "8:00 AM - 12:00 PM EST/EDT (New York & CME Futures open)",
    regulatorBadge: "CIRO / CSA Notice 31-369 Compliant Education",
    complianceNote:
      "Zero copy-trading rooms, zero stock-picking signals, and zero broker kickback links. Clients receive transparent source code for custom algos and structured CME/FX execution discipline coaching.",
    paymentNote: "CAD Interac-via-Wise / international card",
    botStarterRange: "C$550 - C$2,200",
    botCustomRange: "C$5,000 - C$11,500",
    mentorGroupRange: "C$140 ($100) - C$1,500",
    mentorEliteRange: "C$2,800 - C$5,500",
  },
  {
    key: "singapore",
    label: "Singapore (APAC Financial Hub)",
    shortLabel: "Singapore (SGD)",
    currency: "SGD",
    wikidata: "https://www.wikidata.org/wiki/Q334",
    countryName: "Singapore",
    sessionWindow: "9:00 PM - 12:00 AM SGT (London-NY) + Asia Open prep",
    regulatorBadge: "MAS SFA/FAA Non-Custodial Engineering & Education",
    complianceNote:
      "Strict non-custodial architecture (clients run code on their own API keys and accounts; zero managed-account custody or directional signal rooms). Quantitative workflow and execution rigor.",
    paymentNote: "SGD PayNow-via-Wise / SWIFT / international card",
    botStarterRange: "S$550 - S$2,200",
    botCustomRange: "S$5,000 - S$12,000",
    mentorGroupRange: "S$135 ($100) - S$1,800",
    mentorEliteRange: "S$3,000 - S$5,200",
  },
] as const;

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceMiniBlog = {
  id: string;
  categoryIds: readonly ServiceCategoryId[];
  badge: string;
  title: string;
  readTime: string;
  summary: string;
  keyTakeaways: readonly string[];
  fullGuideSlug: string;
  fullGuideLabel: string;
};

export type MarcosService = {
  slug: string;
  categoryId: ServiceCategoryId;
  categoryLabel: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  directAnswer: string;
  alsoSearchedAs: readonly string[];
  widgetKind: ServiceWidgetKind;
  startingPriceUsd: string;
  deliveryTimeline: string;
  complianceTag: string;
  highlights: readonly string[];
  deliverables: readonly string[];
  realityCheck: string;
  whatsappPrompt: string;
  relatedBlogSlugs: readonly { slug: string; label: string }[];
  faqs: readonly ServiceFaq[];
};

export const SERVICE_CATEGORIES: readonly {
  id: ServiceCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: "funded-passing",
    label: "FUNDED ACCOUNT COACHING & PASSING",
    description:
      "Compliant personal-device funded challenge coaching, drawdown math, and prop-firm rule architecture.",
  },
  {
    id: "bot-development",
    label: "AI TRADING BOT & ALGO DEVELOPMENT",
    description:
      "100% client-owned white-box trading bots for Claude/Codex APIs, MT5, Indian stocks, Deriv, Crypto, DEX & HFT architecture.",
  },
  {
    id: "broker-macro",
    label: "FOREX BROKERS, API & MACRO DESK",
    description:
      "Regulated raw-spread ECN broker audits, Claude/Codex MCP broker wiring & institutional forex fundamentals (fundas) coaching.",
  },
  {
    id: "mentorship",
    label: "LIVE TRADING MENTORSHIP (GLOBAL GEO)",
    description:
      "Weekday live Google Meet execution rooms & journal audits aligned to India, GCC, UK, Australia, Canada & Singapore.",
  },
  {
    id: "community",
    label: "TRADING COMMUNITIES (NEAR ME & ONLINE)",
    description:
      "Zero-signal peer trading desks across Bangalore, Kerala, pan-India, GCC, Discord, Telegram, WhatsApp & web app.",
  },
] as const;

export const MARCOS_SERVICES: readonly MarcosService[] = [
  {
    slug: "funded-account-passing-coaching",
    categoryId: "funded-passing",
    categoryLabel: "FUNDED ACCOUNT COACHING & PASSING",
    shortTitle: "Funded Account Passing Strategy & Coaching",
    title: "Funded Account Passing Strategy & Compliant Coaching Service",
    seoTitle: "Funded Account Passing Strategy & Coaching [2026-27]",
    seoDescription:
      "Pass FTMO, FundingPips & FundedNext from your own device: 0.5% drawdown math, live coaching & why 99% of account-takeover passing services fail payout.",
    directAnswer:
      "Third-party login passing services and buying already-passed funded accounts trigger IP, HWID, and KYC payout confiscation across FTMO, FundingPips, and FundedNext. MARKOS provides compliant personal-device funded account passing coaching, exact 0.5% risk-sizing matrices, and daily live Google Meet execution reviews so you earn a genuine passing certificate on your own IP.",
    alsoSearchedAs: [
      "funded account passing service",
      "funded account passing strategy",
      "funded account passing percentage",
      "funded account passing certificate",
      "funded account already passed",
    ],
    widgetKind: "prop-pass",
    startingPriceUsd: "$100 Founding Pass (Rs 8,500 / AED 370)",
    deliveryTimeline: "Immediate onboarding + weekday live desk",
    complianceTag: "100% Personal-Device Execution · Zero Remote Logins",
    highlights: [
      "Industry data shows only 5% to 15% pass per attempt and ~78% fail from daily drawdown breaches, not bad entries.",
      "Every trade stays on your own laptop, IP, and KYC identity so your passing certificate survives Payout #1 forensic review.",
      "Calibrated 0.25% to 0.50% risk plans for $5K, $10K, $25K, $50K, and $100K evaluations plus Phase 2 recovery protocols.",
      "Includes Free 12-Video Funded Passing Curriculum plus daily pre-London and London-NY Google Meet review rooms.",
    ],
    deliverables: [
      "Custom $5K-$100K Drawdown & Lot-Sizing Sheet calibrated to your exact firm (FTMO, FundingPips, FundedNext, BrightFunded, The5ers).",
      "Daily 2-loss hard cutoff & consistency-score tracker so single-day profits never breach 15%-40% payout caps.",
      "Weekly line-by-line trade journal audit covering XAUUSD, EURUSD, GBPUSD, and MNQ execution mistakes.",
      "Pre-payout KYC, Riseworks / e-FIRA / local tax-readiness checklist for India, UAE/GCC, UK, Australia, Canada & Singapore.",
    ],
    realityCheck:
      "Honest disclosure: MARKOS never logs into your prop account, never uses remote desktop (AnyDesk/TeamViewer), and never sells already-passed accounts. Buying pre-passed accounts fails KYC bank-name checks instantly.",
    whatsappPrompt:
      "Hi MARKOS Desk, I want compliant Funded Account Passing Strategy & Coaching on my own device (not risky login-passing). Account size & firm: ___ | Country: ___",
    relatedBlogSlugs: [
      {
        slug: "prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026",
        label: "2026 Prop Firm Passing Strategy: CPI, 1-Trade, Bots & FundedNext",
      },
      {
        slug: "how-to-pass-100k-funded-account-coaching-kerala-india-2026",
        label: "Why 93% Fail Funded Accounts & $10K-$100K Passing Coaching",
      },
    ],
    faqs: [
      {
        question: "What is the real funded account passing percentage in 2026?",
        answer:
          "Published prop-firm audits show 5% to 15% pass evaluations per attempt (~12% industry average), roughly 7% of unique buyers reach Payout #1, and ~78% of mechanical failures are caused by breaching daily drawdown limits.",
      },
      {
        question: "Why should I avoid buying an already passed funded account or login passing service?",
        answer:
          "Modern prop firms verify IP geolocation, device hardware fingerprints (HWID/MAC), trade-cluster timing, and KYC payout bank names before wiring profits. Login passers and pre-passed accounts almost always get confiscated at Payout #1.",
      },
      {
        question: "Does MARKOS help me earn a legitimate funded account passing certificate?",
        answer:
          "Yes. Through personal-device 0.5% risk rules, daily live Google Meet execution structure, and journal audits, you execute every trade cleanly under your own KYC identity so your passing certificate and payouts stay 100% compliant.",
      },
    ],
  },
  {
    slug: "topstep-futures-passing-coaching",
    categoryId: "funded-passing",
    categoryLabel: "FUNDED ACCOUNT COACHING & PASSING",
    shortTitle: "Topstep & Futures Passing Coaching",
    title: "Topstep Funded Account Passing Coaching & MNQ Futures Risk Desk",
    seoTitle: "Topstep Funded Account Passing Coaching & Rules [2026-27]",
    seoDescription:
      "Pass Topstep Trading Combine & Express Funded cleanly from your own device: EOD trailing drawdown math, MNQ/MES sizing, zero VPS/VPN bans & API rules.",
    directAnswer:
      "Topstep strictly bans VPS, VPNs, remote servers, and third-party account sharing under its Prohibited Conduct rules. MARKOS coaches futures traders across India, UAE/GCC, Canada, UK, Australia, and Singapore to pass Topstep $50K-$150K Combines on their own local machine using EOD trailing drawdown math, MNQ/MES micro-contract scaling, and 50% consistency discipline.",
    alsoSearchedAs: [
      "topstep funded account passing service",
      "topstep combine passing strategy",
      "funded account passing bot",
      "futures prop firm passing coaching",
      "mnq funded account risk plan",
    ],
    widgetKind: "prop-pass",
    startingPriceUsd: "$100 Founding Pass (Rs 8,500 / C$140)",
    deliveryTimeline: "Same-day Combine risk blueprint + live NY Open desk",
    complianceTag: "Topstep No-VPS / Local-Device Rule Compliant",
    highlights: [
      "Calibrated strictly for Topstep's $2,000 EOD trailing Maximum Loss Limit on $50K Combines and 5-winning-day payout structure.",
      "Explicitly teaches TopstepX API automation boundaries (permitted locally on Combine/XFA, manual required on Live Funded; zero VPS/VPN).",
      "Micro-futures position sizing (1 to 3 MNQ / MES / MGC contracts) designed to eliminate 2-minute New York Open blowups.",
      "Covers Nasdaq 23/5 flatten cutoffs, daily loss lockouts, and Apex intraday trailing vs Topstep EOD drawdown differences.",
    ],
    deliverables: [
      "Topstep $50K / $100K / $150K Combine Micro-Contract Scaling Matrix (MNQ, MES, MGC).",
      "50% Consistency Target Calculator preventing single-day profit overshoots that raise your required target.",
      "Live New York Open & 15-Min ORB + Volume Profile LVN order-flow review sessions.",
      "Personal-device TopstepX risk lockout configuration guide (daily max loss + max contract cap).",
    ],
    realityCheck:
      "Important Topstep compliance notice: Topstep enforces a strict ban on VPS, VPN, remote desktop, and third-party passing bots/services. All coaching and local TopstepX setup is executed exclusively by you on your own hardware.",
    whatsappPrompt:
      "Hi MARKOS Desk, I want compliant Topstep / Futures Funded Passing Coaching (local device, MNQ/MES risk plan). Combine size: ___ | Country: ___",
    relatedBlogSlugs: [
      {
        slug: "best-futures-prop-firms-2026-chronos-funding-topstep-rules-payouts",
        label: "Best Futures Prop Firms 2026: Topstep & Chronos Rules",
      },
      {
        slug: "nasdaq-mnq-futures-funded-account-india-gcc-usa-2026",
        label: "NASDAQ (MNQ) Futures Funded Account Playbook",
      },
    ],
    faqs: [
      {
        question: "Can I use a Topstep passing service or VPS bot to pass a Trading Combine?",
        answer:
          "No. Topstep explicitly prohibits account sharing, third-party passing services, HFT bots, and any VPS or VPN execution. Violations result in immediate account closure and payout forfeiture.",
      },
      {
        question: "How many MNQ contracts should I trade on a $50K Topstep Combine?",
        answer:
          "With a $2,000 EOD Maximum Loss Limit, risking $200 to $300 per trade (1 to 2 MNQ contracts with a 50-75 point stop) gives you 6 to 10 consecutive loss buffers instead of blowing out on one volatile Nasdaq candle.",
      },
    ],
  },
  {
    slug: "ai-trading-bot-development",
    categoryId: "bot-development",
    categoryLabel: "AI TRADING BOT & ALGO DEVELOPMENT",
    shortTitle: "AI Trading Bot Development Service",
    title: "AI Trading Bot Development & Custom Algo Engineering Service",
    seoTitle: "AI Trading Bot Development Service & Transparent Cost [2027]",
    seoDescription:
      "Custom AI trading bot development with 100% source-code ownership: TradingView, Python, MT5 & LLM regime filters. Transparent INR, AED, GBP, AUD, CAD & SGD pricing.",
    directAnswer:
      "MARKOS builds custom, white-box AI trading bots and algorithmic execution systems with 100% client source-code ownership across Python, Pine Script, MQL5, and Node/Rust. Unlike opaque SaaS or curve-fitted black boxes, every bot ships with deterministic drawdown kill-switches, walk-forward backtest audits, realistic slippage modeling, and transparent regional pricing.",
    alsoSearchedAs: [
      "trading bot ai service",
      "trading bot development",
      "trading bot development strategies",
      "trading bot service",
      "best trading bot service",
      "ai trading bot development",
      "trading bot price",
      "how much does a trading bot cost",
      "trading bot success rate",
      "what does a trading bot do",
      "trading bot developer in india",
    ],
    widgetKind: "bot-estimator",
    startingPriceUsd: "$250 - $4,500+ (scope-based, 100% IP yours)",
    deliveryTimeline: "5 days (Pine/Webhook) to 4-8 weeks (Full AI/Python Engine)",
    complianceTag: "White-Box Source Code · Deterministic Kill-Switches",
    highlights: [
      "Full GitHub source-code ownership: no recurring monthly lock-in or hidden SaaS fees on your proprietary edge.",
      "Honest trading bot success rate framework: we run out-of-sample walk-forward validation and Deflated Sharpe audits to eliminate backtest overfitting.",
      "Clean AI architecture: LLMs (Claude/Grok/OpenAI/local Ollama) handle macro/regime filtering & journal auditing while deterministic code controls execution and risk.",
      "India engineering velocity at 40%-60% below UK, Australia, Canada, UAE & Singapore agency quotes.",
    ],
    deliverables: [
      "Strategy Specification & Edge Audit (converting your manual rules into unambiguous entry, exit, spread, and session logic).",
      "Vectorized + Event-Driven Backtest Report including realistic broker commissions, 2-tick slippage, and max drawdown stress testing.",
      "Production Bot Codebase (Python / Pine Script v6 / MQL5 / n8n Webhook) with hard daily loss circuit breakers and Telegram/Discord alerts.",
      "VPS deployment documentation, paper-trade soak checklist (100+ fills), and 30-day post-launch stability support.",
    ],
    realityCheck:
      "What a trading bot actually does: it enforces disciplined, emotion-free rule execution 24/7 with millisecond risk guards. No legitimate bot guarantees a fixed monthly return; live performance always depends on strategy expectancy and market regime.",
    whatsappPrompt:
      "Hi MARKOS Engineering Desk, I want a quote for Custom AI Trading Bot Development. Market (Forex/Crypto/India/Futures): ___ | Platform (MT5/TV/Python): ___ | Country: ___",
    relatedBlogSlugs: [
      {
        slug: "ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
        label: "Run a $130K AI Trading Desk on Your Laptop: 13 Open-Source Repos",
      },
      {
        slug: "algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027",
        label: "Algo Trading for Prop Firms Free: 9,000 Strategies & Grok Audit",
      },
    ],
    faqs: [
      {
        question: "How much does a custom trading bot cost in 2026-2027?",
        answer:
          "A TradingView Pine Script strategy/webhook bot runs Rs 5,000-Rs 45,000 ($150-$600), a custom MT5 EA runs Rs 12,000-Rs 1,20,000 ($350-$1,500), a Python multi-broker or Telegram bot runs Rs 40,000-Rs 4,00,000 ($800-$5,000), and full DEX/AI engines range from $5,000 to $25,000+ depending on exchange integrations.",
      },
      {
        question: "What is a realistic trading bot success rate?",
        answer:
          "Win rate alone is meaningless without risk-reward ratio. Trend-following bots commonly succeed with 38%-48% win rates at 1:2.5+ R:R, while mean-reversion bots run 58%-70% win rates with strict tail-risk stops. Any vendor promising 90%+ guaranteed returns is curve-fitting history.",
      },
      {
        question: "Do I own 100% of my trading bot source code?",
        answer:
          "Yes. Every MARKOS engineering engagement delivers full white-box source code directly to your private GitHub repository under NDA so your strategy stays exclusively yours.",
      },
    ],
  },
  {
    slug: "indian-stock-market-trading-bot",
    categoryId: "bot-development",
    categoryLabel: "AI TRADING BOT & ALGO DEVELOPMENT",
    shortTitle: "Trading Bot for Indian Stock Market",
    title: "Trading Bot for Indian Stock Market (SEBI April-2026 Compliant)",
    seoTitle: "Trading Bot for Indian Stock Market: SEBI 2026 Ready",
    seoDescription:
      "SEBI April-2026 compliant white-box algo trading bots for NSE, BSE & MCX (Zerodha Kite, Fyers, Upstox, Angel One): static IP, <=10 OPS & daily OAuth.",
    directAnswer:
      "Under SEBI Circular SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013 (mandatory from April 1, 2026), retail Indian algo bots require static-IP whitelisting, daily 2FA/OAuth token authentication, Algo ID tagging, and <=10 Orders Per Second throttling for self-built scripts. MARKOS engineers client-owned white-box Python bots for Zerodha Kite, Fyers, Upstox, and Angel One built natively for these rules.",
    alsoSearchedAs: [
      "trading bot for indian stock market",
      "trading bot developer in india",
      "nse algo trading bot development",
      "zerodha kite python bot developer",
      "sebi compliant algo trading bot",
    ],
    widgetKind: "bot-estimator",
    startingPriceUsd: "Rs 15,000 - Rs 1,50,000 (white-box build)",
    deliveryTimeline: "1 to 3 weeks including paper & static-IP VPS setup",
    complianceTag: "SEBI Apr-2026 Static-IP & <=10 OPS Ready",
    highlights: [
      "Built for Zerodha Kite Connect, Fyers API, Upstox, Dhan, and Angel One SmartAPI with clean daily OAuth login workflows.",
      "Pre-configured for Indian cloud static-IP whitelisting (Mumbai AWS/DigitalOcean/VPS) and strict <=10 OPS rate throttling.",
      "100% white-box code owned by the trader (no opaque black-box tipster algorithms requiring SEBI RA licensing).",
      "Supports Nifty, BankNifty, FinNifty options hedging, equity swing scanners, and MCX Gold/Crude oil systematic rules.",
    ],
    deliverables: [
      "Client-owned Python execution engine with broker adapter, order-state reconciliation, and slippage/fill logger.",
      "Mandatory hard MTM daily stop-loss, max open lots cap, and 3:15 PM IST auto-square-off safety daemon.",
      "Historical NSE/MCX backtest report factoring STT, brokerage, exchange txn charges, and GST.",
      "Static-IP Mumbai VPS deployment + Telegram live fill & error alert integration.",
    ],
    realityCheck:
      "Regulatory clarity: MARKOS provides pure software engineering for your own documented trading rules (white-box tooling). We are not a SEBI Research Analyst or Investment Adviser and do not sell pre-packaged black-box NSE return strategies.",
    whatsappPrompt:
      "Hi MARKOS Engineering Desk, I need a SEBI-compliant white-box Trading Bot for Indian Stock Market (NSE/MCX). Broker (Zerodha/Fyers/Dhan/Angel): ___ | Strategy type: ___",
    relatedBlogSlugs: [
      {
        slug: "trading-platforms-india-beginners",
        label: "Best SEBI-Registered Trading Apps & Brokers in India (2026)",
      },
      {
        slug: "automatic-stock-trading-with-claude",
        label: "Automatic Stock Trading With Claude AI: Architecture & Risk",
      },
    ],
    faqs: [
      {
        question: "Are retail trading bots legal in the Indian stock market in 2026?",
        answer:
          "Yes, when built and operated in compliance with SEBI's retail algo framework: white-box personal scripts running via approved broker APIs from a whitelisted static IP, daily 2FA/OAuth session refresh, and staying within the <=10 OPS self-execution threshold.",
      },
      {
        question: "Why choose a custom Python bot over Tradetron or Streak?",
        answer:
          "No-code tools like Tradetron or Streak are great for testing basic indicators, but custom Python bots eliminate monthly per-strategy SaaS fees, support bespoke options adjustments/MTM guards, and give you 100% private IP ownership on your own static-IP server.",
      },
    ],
  },
  {
    slug: "mt5-and-deriv-trading-bot-development",
    categoryId: "bot-development",
    categoryLabel: "AI TRADING BOT & ALGO DEVELOPMENT",
    shortTitle: "Trading Bot for MT5 & Deriv (EAs)",
    title: "Custom Trading Bot for MT5 (MQL5) & Deriv API Development",
    seoTitle: "Trading Bot for MT5 & Deriv: Prop-Safe Custom EAs [2027]",
    seoDescription:
      "Hire MQL5 & Deriv API developers for custom MT5 trading bots, prop-firm daily equity kill-switches, TradingView bridges & synthetic-index risk automation.",
    directAnswer:
      "MARKOS builds custom MetaTrader 5 (MQL5) Expert Advisors, prop-firm equity risk guards, and Deriv WebSocket/DBot automation tailored to your personal rules. Every MT5 EA enforces unique non-shared execution fingerprints, <2,000 requests/day server hygiene, spread/news filters, and hard daily equity stop-outs so your personal automation stays compliant.",
    alsoSearchedAs: [
      "trading bot for mt5",
      "trading bot for deriv",
      "mql5 expert advisor developer",
      "funded account passing bot",
      "mt5 risk manager ea development",
    ],
    widgetKind: "bot-estimator",
    startingPriceUsd: "$300 - $1,500 (Rs 12,000 - Rs 1,20,000)",
    deliveryTimeline: "5 to 14 days with Strategy Tester tick report",
    complianceTag: "Unique Client Logic · Zero Shared Magic-Number Clusters",
    highlights: [
      "Custom MQL5 Expert Advisors & Risk-Manager Panels with hard daily equity lockouts (e.g., auto-flat at -2.5% before a -5% prop limit).",
      "Deriv API (Python/WebSocket) & DBot automation for Volatility 75 / Crash & Boom indices with strict anti-martingale exposure caps.",
      "Built-in FTMO/The5ers compliance hygiene: throttled order modifications (<2,000/day), spread ceilings, and +/-10 min red-folder news locks.",
      "Explicit pre-build prop-firm TOS verification (e.g., warning clients not to run EAs on FundedNext >=$50K accounts where manual-only applies).",
    ],
    deliverables: [
      "Compiled `.ex5` plus full clean `.mq5` source code (or Python Deriv WebSocket repo) owned 100% by you.",
      "99% tick-quality MT5 Strategy Tester backtest report with variable spread & commission modeling.",
      "On-chart Risk Guard dashboard (live lot calculator, break-even trigger, partial close & daily drawdown meter).",
      "Step-by-step installation guide + remote walkthrough on your own MT5 terminal.",
    ],
    realityCheck:
      "We strictly refuse to build HFT latency-arbitrage bots, cross-account reverse hedgers, or identical mass-resold 'challenge passer' EAs that get prop accounts terminated at payout.",
    whatsappPrompt:
      "Hi MARKOS Engineering Desk, I want a custom MT5 (MQL5) or Deriv Trading Bot / Risk Guard EA. Platform (MT5/Deriv): ___ | Prop Firm or Personal Broker: ___",
    relatedBlogSlugs: [
      {
        slug: "how-to-link-funded-account-tradingview-mt5-tradovate",
        label: "How to Link a Funded Account to MT5, TradingView & Tradovate",
      },
      {
        slug: "prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026",
        label: "Prop Firm Passing EAs & Bots: 5 Payout-Denial Triggers Exposed",
      },
    ],
    faqs: [
      {
        question: "Are custom MT5 trading bots allowed on prop firms like FTMO or The5ers?",
        answer:
          "Yes, FTMO and The5ers allow custom personal EAs that trade real market structure without HFT/latency exploits, server request spam (>2,000/day), or identical third-party trade clusters. Note that FundedNext restricts EAs on accounts $50K and above, so always verify live firm rules first.",
      },
      {
        question: "Can you automate my Deriv Volatility 75 or Crash/Boom strategy without martingale blowups?",
        answer:
          "Yes. We build clean Deriv WebSocket API bots with fixed-fractional stop-losses, volatility-adjusted position sizing, and hard daily loss cutoffs instead of dangerous stake-doubling martingale loops.",
      },
    ],
  },
  {
    slug: "crypto-dex-and-telegram-trading-bot",
    categoryId: "bot-development",
    categoryLabel: "AI TRADING BOT & ALGO DEVELOPMENT",
    shortTitle: "Crypto, DEX & Telegram Trading Bots",
    title: "Crypto, DEX & Telegram Trading Bot Development Service",
    seoTitle: "Crypto, DEX & Telegram Trading Bot Development [2027]",
    seoDescription:
      "Custom non-custodial crypto CEX (CCXT/Freqtrade), Solana/EVM DEX & Telegram execution trading bots with slippage guards, MEV protection & 100% source code.",
    directAnswer:
      "MARKOS engineers non-custodial crypto trading bots across Binance, Bybit, OKX, Hyperliquid (via CCXT & Freqtrade), Solana/EVM DEX routers, and interactive Telegram control bots. All keys stay strictly on your private server with slippage caps, funding-rate monitors, and automated emergency flatten commands.",
    alsoSearchedAs: [
      "trading bot for crypto",
      "crypto trading bot development",
      "telegram trading bot development",
      "dex trading bot development",
      "24/7 crypto trading app",
    ],
    widgetKind: "bot-estimator",
    startingPriceUsd: "$800 - $12,000+ (CEX / Telegram / DEX scope)",
    deliveryTimeline: "2 to 6 weeks with testnet & mainnet dry-run",
    complianceTag: "Non-Custodial Keys · Slippage & MEV Protection",
    highlights: [
      "CEX Perpetual & Spot Automation built on battle-tested CCXT, Freqtrade/FreqAI, or custom Python/Rust WebSockets.",
      "Telegram Bot Command Centers: check live PnL, adjust risk %, approve alerts, or trigger instant kill-switches straight from Telegram.",
      "DEX Execution Engineering (Solana Jupiter / Raydium & EVM Uniswap V3) with private RPC routing, gas/priority-fee bounds, and honeypot/liquidity checks.",
      "Built-in 24/7 outage resilience: auto-reconnect WebSockets, exchange-side hard stop-loss orders, and funding-rate bleed alerts.",
    ],
    deliverables: [
      "Non-custodial Dockerized bot codebase with encrypted `.env` key handling (never stored on third-party clouds).",
      "Telegram control & telemetry bot with live fill receipts, daily drawdown summaries, and panic-flat command.",
      "Exchange-fee + funding-rate adjusted backtest suite plus 7-day testnet / paper-trade verification log.",
      "Dedicated RPC/VPS setup guide tailored for global, UAE/VARA, Singapore, UK, Canada & Australia jurisdictions.",
    ],
    realityCheck:
      "Crypto & DEX markets carry smart-contract, liquidity-rug, and liquidation risks. We engineer strict position limits, honeypot filters, and non-custodial key separation, never unaudited black-box snipers.",
    whatsappPrompt:
      "Hi MARKOS Engineering Desk, I want to build a Crypto, DEX, or Telegram Trading Bot. Type (CEX/DEX/Telegram): ___ | Chain or Exchange: ___ | Country: ___",
    relatedBlogSlugs: [
      {
        slug: "ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
        label: "24/7 Crypto Automation & Top 13 Open-Source GitHub Repos",
      },
      {
        slug: "best-global-forex-crypto-trading-communities-gcc-india-kerala-2026",
        label: "Best Global Forex & Crypto Trading Communities (2026 Audit)",
      },
    ],
    faqs: [
      {
        question: "How much does a custom Telegram or DEX trading bot cost?",
        answer:
          "A CEX/TradingView Telegram control and execution bot typically ranges from Rs 40,000 to Rs 1,50,000 ($800-$3,000). A full Solana or EVM DEX execution engine with private RPC routing, wallet management, and anti-MEV slippage protection ranges from $4,000 to $15,000+.",
      },
      {
        question: "Do you hold my exchange API keys or private wallets?",
        answer:
          "Never. Every MARKOS crypto and DEX bot is 100% non-custodial and deployed directly to your own VPS or hardware with trade-only API permissions (withdrawal permissions disabled).",
      },
    ],
  },
  {
    slug: "hft-and-low-latency-algo-architecture",
    categoryId: "bot-development",
    categoryLabel: "AI TRADING BOT & ALGO DEVELOPMENT",
    shortTitle: "HFT Systems, Bot Course & Quant Jobs Prep",
    title: "Low-Latency / HFT Architecture, Trading Bot Course & Quant Developer Prep",
    seoTitle: "HFT Trading Bot Architecture, Course & Quant Career [2027]",
    seoDescription:
      "Build production Rust/Python/NautilusTrader low-latency bots, learn our 8-step trading bot development course & prepare a real portfolio for quant developer jobs.",
    directAnswer:
      "True microsecond HFT requires colocated C++/Rust/FPGA infrastructure, not slow LLM API calls or retail MT5 scripts. MARKOS delivers honest low-latency execution architecture (Rust/NautilusTrader/Hummingbot) alongside a hands-on 8-step Trading Bot Development Course that helps engineers and traders build verifiable GitHub portfolios for quant & trading bot developer jobs.",
    alsoSearchedAs: [
      "hft trading bot development",
      "trading bot development course",
      "trading bot developer jobs",
      "quant trading developer roadmap",
      "nautilus trader rust python engineering",
    ],
    widgetKind: "bot-estimator",
    startingPriceUsd: "$100 Course Track | Custom Enterprise Rust/C++ Quotes",
    deliveryTimeline: "8-week guided build track or custom engineering sprint",
    complianceTag: "Event-Driven Parity · Zero Latency Myths",
    highlights: [
      "Honest physics-first HFT engineering: explains sub-millisecond colocated C++/Rust architecture vs 5-40ms retail VPS vs 800ms LLM latency.",
      "Hands-on Trading Bot Development Course covering Python, CCXT, VectorBT, NautilusTrader, Walk-Forward Validation, and live risk ops.",
      "Portfolio-ready projects for trading bot developer jobs in India (Bangalore/Mumbai/Hyderabad), Dubai, London, Singapore & Toronto.",
      "Production market-making & statistical-arbitrage scaffolding on Hummingbot and QuantConnect LEAN.",
    ],
    deliverables: [
      "8-Step Zero-to-Quant Curriculum with real open-source repos (OpenBB, VectorBT, NautilusTrader, Qlib, Freqtrade).",
      "Code review of your event-driven backtest engine ensuring zero look-ahead bias and purged cross-validation.",
      "Architecture blueprint for low-latency WebSocket order books, rate-limit queues, and asynchronous risk monitors.",
      "Quant portfolio & technical interview prep guide for algorithmic developer roles.",
    ],
    realityCheck:
      "We never market fake 'HFT prop-passing bots.' Real low-latency systems belong on personal exchange/DMA accounts with proper maker-fee tiers, never against retail prop-firm TOS bans.",
    whatsappPrompt:
      "Hi MARKOS Systems Desk, I am interested in Low-Latency / HFT Architecture or the 8-Step Trading Bot Development Course. Goal (Build System / Learn & Quant Jobs): ___",
    relatedBlogSlugs: [
      {
        slug: "ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
        label: "8-Step Zero-to-AI Quant Learning Roadmap & 13 GitHub Repos",
      },
      {
        slug: "algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027",
        label: "Why Claude Code Cannot Run True HFT (700ns vs 800ms Proof)",
      },
    ],
    faqs: [
      {
        question: "Can Claude Code or Python build a true HFT trading bot?",
        answer:
          "No LLM API can execute true microsecond HFT because token generation takes 100ms-2,000ms versus 700ns-3us for colocated FPGAs. However, you can use Claude Code offline to write and audit high-speed Rust/C++/NautilusTrader engines for low-latency crypto market-making and systematic intraday execution.",
      },
      {
        question: "What portfolio projects help land trading bot developer jobs?",
        answer:
          "Hiring prop desks and quant funds look for event-driven backtesters with backtest-to-live parity (NautilusTrader/LEAN), leak-proof walk-forward validation, clean WebSocket order-book handlers, and documented live paper-trade slippage telemetry.",
      },
    ],
  },
  {
    slug: "live-trading-mentor-online-india-gcc",
    categoryId: "mentorship",
    categoryLabel: "LIVE TRADING MENTORSHIP (GLOBAL GEO)",
    shortTitle: "Live Trading Mentor (India & UAE/GCC)",
    title: "Live Trading Mentor Online & Near Me (India, Kerala, Bangalore & UAE/GCC)",
    seoTitle: "Live Trading Mentor Online: India, Kerala & UAE/GCC [2026]",
    seoDescription:
      "Weekday live Google Meet trading mentorship across India, Bangalore, Kerala & Dubai/GCC with Rahul Raja & Linu Babu: 0.5% risk rules, journal audits & 5 languages.",
    directAnswer:
      "MARKOS offers structured live online trading mentorship led by named mentors Rahul Raja and Linu Babu across India (Kerala, Bangalore, Mumbai, Delhi, Hyderabad, Chennai) and the UAE/GCC (Dubai, Abu Dhabi, Riyadh, Doha, Muscat). Sessions run live Mon-Fri at 6:30 PM IST / 5:00 PM Dubai GST with strict zero-signal discipline, journal audits, and regional language support.",
    alsoSearchedAs: [
      "trading mentor near me",
      "trading mentor online",
      "trading mentor live",
      "trading mentor india",
      "trading mentor academy",
      "trading mentor dubai gcc",
    ],
    widgetKind: "geo-session",
    startingPriceUsd: "$100 Founding Pass (Rs 8,500 / AED 370)",
    deliveryTimeline: "Weekday live rooms Mon-Fri + 12-video starter syllabus",
    complianceTag: "Zero Paid Signals · Education & Process Audits Only",
    highlights: [
      "Live evening Google Meet sessions built for working professionals in India (6:30 PM IST) and UAE/GCC (5:00 PM GST / 4:00 PM AST).",
      "Real named mentors with transparent loss reviews, never anonymous Telegram tipsters or broker-rebate IB funnels.",
      "Multilingual trader desk support across English, Malayalam, Tamil, Telugu, Kannada, and Hindi.",
      "Includes Free 12-Video Starter Course on WhatsApp before you ever spend a rupee on mentorship.",
    ],
    deliverables: [
      "Weekday live screen-shared execution analysis (XAUUSD, EURUSD, GBPUSD, NASDAQ MNQ) focusing on Volume Profile LVNs, liquidity & 15m ORB.",
      "Personal weekly trade-journal review fixing over-leveraging, revenge trading, and daily drawdown breaches.",
      "6-Module structured syllabus plus India Resident vs UAE/GCC NRI compliance, Riseworks & tax awareness checklists.",
      "Direct WhatsApp desk accountability for pre-trade risk sanity checks.",
    ],
    realityCheck:
      "Compliance note: MARKOS is strictly an educational mentorship academy (not a SEBI Research Analyst/Investment Adviser and not an SCA/DFSA licensed signal provider). We teach repeatable risk processes, never buy/sell calls.",
    whatsappPrompt:
      "Hi MARKOS Desk, I am looking for a Live Trading Mentor Online (India / Kerala / Bangalore / UAE-GCC). Please send the Free 12-Video Course & evening Google Meet schedule. City: ___",
    relatedBlogSlugs: [
      {
        slug: "forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026",
        label: "Verified Trading Mentors, Courses & YouTube Audit (2026)",
      },
      {
        slug: "forex-insights-live-funded-account-how-it-works-kannada-tamil-telugu-hindi-2026",
        label: "Live IST/GST Sessions & 5-Language India/GCC Trading Guide",
      },
    ],
    faqs: [
      {
        question: "How do I choose a legitimate trading mentor near me in India or Dubai?",
        answer:
          "Reject any mentor who requires you to deposit into an offshore affiliate broker link for 'free mentorship' or sells paid Telegram signals. Look for named instructors, transparent risk rules (<=0.5% per trade), live recorded reviews, and clear educational disclaimers.",
      },
      {
        question: "What timings do MARKOS live trading mentor sessions run for India and GCC?",
        answer:
          "Weekday Google Meet sessions align with the peak London-New York overlap: 6:30 PM to 9:30 PM IST for India (Kerala, Bangalore, Mumbai, Delhi, Hyderabad) and 5:00 PM to 8:00 PM GST for Dubai/UAE & Oman (4:00 PM AST for Saudi/Qatar/Kuwait).",
      },
    ],
  },
  {
    slug: "global-trading-mentor-uk-australia-canada-singapore",
    categoryId: "mentorship",
    categoryLabel: "LIVE TRADING MENTORSHIP (GLOBAL GEO)",
    shortTitle: "Global Mentor (UK, Australia, Canada & SG)",
    title: "Global Live Trading Mentor for UK, Australia, Canada & Singapore",
    seoTitle: "Live Trading Mentor: UK, Australia, Canada & Singapore",
    seoDescription:
      "Anti-guru live online trading mentorship for UK/England, Australia, Canada & Singapore: journal audits, 0.5% risk math, Reddit reality check & local session times.",
    directAnswer:
      "Traders across the UK/England, Australia, Canada, and Singapore choose MARKOS for one reason Reddit threads constantly demand: zero fake lifestyle hype, zero signal-room dependency, and rigorous trade-journal & risk-parameter audits synced to London (GMT), Sydney (AEST), Toronto (EST), and Singapore (SGT) session opens.",
    alsoSearchedAs: [
      "trading mentor uk",
      "trading mentor england",
      "trading mentor australia",
      "trading mentor canada",
      "trading mentor singapore",
      "trading mentor reddit",
      "trading mentor online",
    ],
    widgetKind: "geo-session",
    startingPriceUsd: "$100 Founding Pass (GBP 80 / A$155 / C$140 / S$135)",
    deliveryTimeline: "Live weekday sessions + async global journal reviews",
    complianceTag: "FCA / ASIC / CIRO / MAS Educational Boundary Compliant",
    highlights: [
      "Directly addresses the #1 Reddit r/Daytrading & r/Forex critique: we audit your actual journal, drawdown math, and execution discipline instead of reselling free YouTube basics.",
      "Zero broker-affiliate pushing or unlicensed signal calling: strictly general trading process education compliant with FCA FG24/1, ASIC INFO 269, CIRO 31-369 & MAS.",
      "Costs a fraction of $3,999-$6,000 US/UK/AU bootcamps while giving live screen-shared execution reviews.",
      "Supports London/NY Forex & Gold (UK/SG/AU evening) plus NY Open CME Nasdaq Futures (Canada/UK).",
    ],
    deliverables: [
      "Live London-NY overlap execution rooms (1 PM UK / 8 AM Toronto / 9 PM Singapore / Australia evening replay + Asia review).",
      "Weekly quantified journal review diagnosing stop placement, session timing, and win-rate vs R:R asymmetry.",
      "Order-flow & Volume Profile (LVN + 15m ORB + CVD) technical playbook for XAUUSD, EURUSD, GBPUSD, and MNQ.",
      "Prop-firm rules & drawdown protection system tailored for UK, AU, CA & SG traders.",
    ],
    realityCheck:
      "Anti-Guru Pledge: We do not promise overnight income, do not offer regulated personal financial advice (non-FCA / non-AFSL / non-CIRO / non-MAS), and never lock you into offshore broker deposits.",
    whatsappPrompt:
      "Hi MARKOS Global Desk, I am based in UK / Australia / Canada / Singapore and want transparent, anti-guru live trading mentorship & the Free 12-Video Course. Country: ___",
    relatedBlogSlugs: [
      {
        slug: "best-global-forex-crypto-trading-communities-gcc-india-kerala-2026",
        label: "Global Trading Communities & Live Rooms Audit (14 Countries)",
      },
      {
        slug: "volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
        label: "LVNs Are the Real FVGs: Institutional Order-Flow Playbook",
      },
    ],
    faqs: [
      {
        question: "Why do Reddit traders warn against 95% of trading mentors, and how is MARKOS different?",
        answer:
          "Reddit threads rightly criticize mentors who sell $3,000+ repackaged YouTube basics or make money from offshore broker affiliate losses. MARKOS charges a flat $100 Founding Pass with zero broker-deposit traps and focuses strictly on live execution transparency and personal journal audits.",
      },
      {
        question: "Are live sessions convenient for UK, Australia, Canada, and Singapore timezones?",
        answer:
          "Yes. Our core London-New York overlap room runs at 1:00 PM GMT/BST (UK), 8:00 AM EST/EDT (Toronto/Canada), 9:00 PM SGT (Singapore), and 11:00 PM AEST with dedicated London Open / Asia prep recordings and direct WhatsApp desk review for Sydney/Melbourne/Perth traders.",
      },
    ],
  },
  {
    slug: "trading-community-india-bangalore",
    categoryId: "community",
    categoryLabel: "TRADING COMMUNITIES (NEAR ME & ONLINE)",
    shortTitle: "Trading Community (India & Bangalore)",
    title: "Trading Community in India & Bangalore (Near Me Execution Desk)",
    seoTitle: "Trading Community in India & Bangalore: Zero-Signal Desk",
    seoDescription:
      "Join a spam-free trading community in Bangalore, Kerala & across India: live weekday Google Meet sessions, peer journal reviews, 0.5% risk rules & zero tipsters.",
    directAnswer:
      "Finding a serious trading community in Bangalore or across India without illegal Telegram tipsters or broker spam is rare. MARKOS connects active Forex, Gold, Futures, and systematic traders across Bangalore, Kerala, Mumbai, Hyderabad, Delhi, Pune, and Chennai in a structured weekday Google Meet & WhatsApp accountability desk.",
    alsoSearchedAs: [
      "trading community",
      "trading community in bangalore",
      "trading community in india",
      "trading community near me",
      "kerala trading community",
    ],
    widgetKind: "geo-session",
    startingPriceUsd: "Free 12-Video Desk Access | $100 Full Founding Community",
    deliveryTimeline: "Instant onboarding via WhatsApp verification",
    complianceTag: "Zero Illegal Tipsters · Journal-Verified Peers",
    highlights: [
      "Active hubs across Bangalore (IT/evening NY session traders), Kerala (Kochi, Calicut, Trivandrum), Hyderabad, Mumbai, Pune & Delhi NCR.",
      "Strict zero-signal, zero-IB-spam moderation policy where members share marked charts, risk math, and post-trade journals.",
      "Built for working professionals who have 1 to 2 disciplined evening hours (6:30 PM - 9:30 PM IST).",
      "Direct cross-pollination between discretionary order-flow traders and Python/MT5 algo developers.",
    ],
    deliverables: [
      "Weekday live Google Meet study & market-structure room (6:30 PM - 9:30 PM IST).",
      "Curated WhatsApp accountability channel filtered by experience level and trading instrument.",
      "Monthly peer review clinics on risk management, drawdown recovery, and prop-firm rule updates.",
      "Access to MARKOS interactive calculators, LVN/ORB playbooks, and Free 12-Video Starter Course.",
    ],
    realityCheck:
      "Community rule: Zero unsolicited buy/sell calls, zero crypto pump links, and zero offshore broker affiliate spamming. Violators are removed immediately.",
    whatsappPrompt:
      "Hi MARKOS Community Desk, I want to join the zero-signal Trading Community in India / Bangalore and get the Free 12-Video Starter Course. City: ___ | Markets: ___",
    relatedBlogSlugs: [
      {
        slug: "forex-trading-community-groups-signals-mentor-india-2026",
        label: "Forex Trading Community, Groups & Signals in India: Scam Audit",
      },
      {
        slug: "daily-google-meet-live-trading-stream-funded-account-community",
        label: "Daily Live Google Meet Trading Stream & Community Details",
      },
    ],
    faqs: [
      {
        question: "Is the MARKOS trading community active in Bangalore and other Indian cities?",
        answer:
          "Yes. We have a strong contingent of Bangalore, Kerala, Hyderabad, Mumbai, Chennai, and Delhi NCR traders who meet live every weekday evening (6:30 PM IST) on Google Meet and coordinate inside our moderated WhatsApp desk.",
      },
      {
        question: "Does the community give paid buy/sell signals?",
        answer:
          "Never. We explicitly ban unregistered signal selling in compliance with SEBI norms. Members learn independent execution, risk sizing, and live journal accountability.",
      },
    ],
  },
  {
    slug: "trading-community-discord-telegram-whatsapp-app",
    categoryId: "community",
    categoryLabel: "TRADING COMMUNITIES (NEAR ME & ONLINE)",
    shortTitle: "Discord, Telegram, WhatsApp & Web App Hub",
    title: "Trading Community Across Discord, Telegram, WhatsApp Group & Web App",
    seoTitle: "Trading Community: Discord, Telegram, WhatsApp & App [2026]",
    seoDescription:
      "Compare Discord, Telegram, WhatsApp & web app trading communities: join MARKOS's spam-free global desk across India, UAE/GCC, UK, AU, CA & Singapore.",
    directAnswer:
      "Most open Discord servers and Telegram trading groups devolve into noisy signal spam and DM scammers. MARKOS runs a streamlined, multi-channel community architecture combining moderated WhatsApp desk updates, live Google Meet screen-sharing, structured web app calculators/tools on markos.in, and strict anti-DM-scam verification.",
    alsoSearchedAs: [
      "trading community discord",
      "trading community telegram",
      "trading community whatsapp group",
      "trading community app",
      "global forex trading community",
    ],
    widgetKind: "geo-session",
    startingPriceUsd: "Free WhatsApp Starter + Web App Tools | $100 Full Desk",
    deliveryTimeline: "Instant WhatsApp & web app access",
    complianceTag: "Anti-DM-Scam Verification · Multi-Country Desk",
    highlights: [
      "Solves Discord notification overload and Telegram scammer DMs with a focused WhatsApp Desk + Live Google Meet workflow.",
      "Built-in web app experience right on markos.in (Funded Risk Calculator, LVN/Fib Lab, Gold Leverage Lab, AI Bot Stack Builder, Prop Algo Auditor).",
      "Global timezone rooms serving India, UAE/GCC, UK/England, Australia, Canada, and Singapore.",
      "Zero third-party app bloat: works seamlessly on mobile and desktop with instant WhatsApp onboarding.",
    ],
    deliverables: [
      "Verified MARKOS WhatsApp Desk access (+91 91875 87488) with zero impersonator DM risks.",
      "Live Google Meet room links for weekday execution structure and Q&A.",
      "Full access to all MARKOS interactive web app calculators, checklists, and 50+ research guides.",
      "Free 12-Video Funded Account Course delivered directly to your WhatsApp.",
    ],
    realityCheck:
      "Safety reminder: MARKOS admins will NEVER DM you on Telegram or Discord asking for crypto deposits, wallet seed phrases, or account management funds. Our only official contact is +91 91875 87488 via markos.in.",
    whatsappPrompt:
      "Hi MARKOS Desk, I want to join the verified MARKOS Trading Community WhatsApp & Live Google Meet Desk and claim the Free 12-Video Course. Country: ___",
    relatedBlogSlugs: [
      {
        slug: "best-global-forex-crypto-trading-communities-gcc-india-kerala-2026",
        label: "Discord vs Telegram vs WhatsApp vs Live Google Meet Audit (2026)",
      },
      {
        slug: "kerala-forex-trading-malayalam-tax-mt5-community-guide-2026",
        label: "Kerala & Gulf Malayalam Trading Community Guide",
      },
    ],
    faqs: [
      {
        question: "Which is better for active traders: a Discord, Telegram, or WhatsApp trading community?",
        answer:
          "Open Telegram groups are the #1 source of impersonator scams and signal spam, while mega-Discords cause information overload. Combining a moderated WhatsApp desk for high-signal alerts with live weekday Google Meet screen-sharing and web app tools delivers far higher retention and execution discipline.",
      },
      {
        question: "How do I join the official MARKOS trading community WhatsApp group safely?",
        answer:
          "Message our single official desk number (+91 91875 87488) directly via any WhatsApp button on markos.in. We onboard traders manually after confirming your market focus and timezone.",
      },
    ],
  },
  {
    slug: "claude-codex-broker-api-bot-setup",
    categoryId: "bot-development",
    categoryLabel: "AI TRADING BOT & ALGO DEVELOPMENT",
    shortTitle: "Claude & OpenAI Codex Broker API Bot",
    title: "Claude Code & OpenAI Codex Broker API Trading Bot Setup (MCP & REST)",
    seoTitle: "Claude & OpenAI Codex Trading Bot Broker API Setup [2026]",
    seoDescription:
      "Wire Claude Code MCP & OpenAI Codex CLI safely to Interactive Brokers, cTrader (Pepperstone/IC Markets) & OANDA v20 REST with a $100 10-day bot trial.",
    directAnswer:
      "Connect Claude Code and OpenAI Codex CLI to regulated forex and futures brokers without exposing live funds to LLM hallucinations. MARKOS engineers a two-plane stack: official Interactive Brokers MCP, Spotware cTrader Remote MCP, or OANDA v20 REST paired with an immutable deterministic Python/Rust execution and drawdown engine. Test our ready bot for 10 days at $100 before commissioning a full $11,000 custom desk.",
    alsoSearchedAs: [
      "best broker to trade using claude or codex",
      "claude code trading bot broker setup",
      "openai codex cli forex trading bot",
      "interactive brokers mcp server setup",
      "ctrader mcp automated trading bot",
      "10 day trading bot trial",
    ],
    widgetKind: "bot-estimator",
    startingPriceUsd: "$100 (10-Day Trial) · Custom Desk up to $11,000",
    deliveryTimeline: "24h trial onboarding · 7-21d custom source build",
    complianceTag: "Two-Plane Deterministic Risk · 100% White-Box Code",
    highlights: [
      "Official Interactive Brokers MCP draft-then-approve & Spotware cTrader MCP wiring",
      "Linux-native OANDA v20 REST & Cloudflare Workers no-VPS webhook deployment",
      "External hard-coded daily drawdown kill-switch outside every LLM prompt",
      "10-Day Starter Bot Trial ($100 vs $11,000 full build) to verify live workflow fit",
    ],
    deliverables: [
      "Verified broker API / MCP connector & sandbox paper burn-in suite",
      "Complete uncompiled Python / Pine / MQL5 source code with unit tests",
      "US FIFO / CME Futures & GCC Dubai/Saudi Sharia swap-free pre-rollover guards",
      "Direct WhatsApp engineering support & walk-forward backtest report",
    ],
    realityCheck:
      "Never allow an LLM to place uncapped market orders directly from chat prompts. Our architecture keeps Claude/Codex on structured macro parsing, code verification, and draft review while deterministic code enforces every stop-loss and lot cap.",
    whatsappPrompt:
      "Hi MARKOS Engineering Desk, I want to claim the 10-Day Trading Bot Trial ($100 vs $11,000 full custom desk) or wire Claude Code / OpenAI Codex to my broker API. Region & broker: ___",
    relatedBlogSlugs: [
      {
        slug: "best-forex-broker-claude-codex-api-raw-spreads-2026",
        label: "Best Forex Brokers for Claude & OpenAI Codex Bots (2026)",
      },
      {
        slug: "how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026",
        label: "How AI Is Used in Trading: Claude Code vs OpenAI Codex CLI",
      },
    ],
    faqs: [
      {
        question: "Which regulated forex brokers work best with Claude Code and OpenAI Codex in 2026?",
        answer:
          "Interactive Brokers offers an official hosted MCP server with draft-then-approve human oversight, Pepperstone/IC Markets/FP Markets support Spotware's official cTrader Remote MCP, and OANDA provides the cleanest Linux-native v20 REST API for US and Canadian developers.",
      },
      {
        question: "How does the $100 10-Day Trading Bot Trial compare to the $11,000 custom desk?",
        answer:
          "The $100 10-Day Starter Trial lets you test our production deterministic bot framework, webhook setup, and risk controls on your own demo or personal terminal for 10 full days before deciding whether to commission a bespoke $11,000 multi-strategy white-box desk.",
      },
    ],
  },
  {
    slug: "regulated-forex-broker-ecn-audit-and-setup",
    categoryId: "broker-macro",
    categoryLabel: "FOREX BROKERS, API & MACRO DESK",
    shortTitle: "Regulated ECN Forex Broker Audit & Setup",
    title: "Regulated ECN Forex Broker Selection, Raw Spread Audit & Swap-Free Setup",
    seoTitle: "Regulated ECN Forex Broker Audit & Swap-Free Setup [2026]",
    seoDescription:
      "Depositing $1,000-$25,000+? Independent raw-spread, all-in lot cost, tax-edge (UK/DE/UAE) & Islamic swap-free broker audit across 9 countries.",
    directAnswer:
      "Most traders lose 15%-30% of their annual edge to hidden standard-account spread markups, offshore slippage, or surprise Islamic admin fees. MARKOS conducts independent, conflict-free ECN broker audits across USA (CFTC/NFA), UK (FCA tax-free spread betting), UAE (DFSA & Jan 2026 UAE CMA), Saudi Arabia, Australia (ASIC), Canada (CIRO), Singapore (MAS), Germany (BaFin), and India NRIs so you fund the lowest all-in cost regulated account.",
    alsoSearchedAs: [
      "best broker to trade in forex",
      "regulated ECN raw spread forex broker audit",
      "lowest spread gold XAUUSD forex broker",
      "true Islamic swap-free raw ECN broker UAE Saudi",
      "UK tax free spread betting broker setup",
      "best forex broker for NRI overseas",
    ],
    widgetKind: "geo-session",
    startingPriceUsd: "Included with $100 Desk Pass or Standalone Audit",
    deliveryTimeline: "Same-day written broker & spread audit",
    complianceTag: "Tier-1 Regulated Only · Zero Offshore Bucket Shops",
    highlights: [
      "Exact All-In Lot Cost math comparing Pepperstone, IC Markets, FP Markets, OANDA, IBKR, Saxo & CMC",
      "Tax & regulatory arbitrage: UK 0% CGT spread betting, Germany repealed EUR 20K loss cap, UAE 0% tax",
      "True Islamic Raw ECN vs Standard swap-free admin-fee trap audit for GCC traders",
      "Legal India NRI overseas account structure without violating RBI FEMA/LRS rules",
    ],
    deliverables: [
      "Personalized 3-broker comparison matrix matched to your country, deposit size & strategy",
      "MT5 / cTrader / TradingView execution & Equinix NY4/LD4/SG1 latency checklist",
      "API & webhook compatibility check (cTrader MCP, OANDA v20, IBKR Gateway)",
      "Live Q&A walkthrough on our weekday desk before you wire deposit capital",
    ],
    realityCheck:
      "MARKOS is not a broker and never touches client deposit funds. Always verify the exact local regulatory entity license number (FCA FRN, ASIC AFSL, NFA ID, DFSA/UAE CMA register) directly before transferring capital.",
    whatsappPrompt:
      "Hi MARKOS Desk, I am ready to fund a regulated forex account and want an independent ECN raw-spread & API broker audit. Country & estimated deposit tier: ___",
    relatedBlogSlugs: [
      {
        slug: "best-forex-broker-claude-codex-api-raw-spreads-2026",
        label: "Best Forex Brokers for Claude & OpenAI Codex Bots (2026)",
      },
      {
        slug: "automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026",
        label: "Automated Trading Bots in 9 Countries: Laws, Tax & Brokers",
      },
    ],
    faqs: [
      {
        question: "Why should a $1,000+ forex trader choose a Raw ECN account over a zero-commission Standard account?",
        answer:
          "A Raw ECN account charging 0.1 pip EUR/USD plus $6-$7 round-turn commission costs $7-$8 per standard lot all-in, whereas a zero-commission Standard account averaging 1.2-1.5 pips silently costs $12-$15 per lot, nearly double the friction on active gold or FX strategies.",
      },
      {
        question: "Which regulated brokers offer true Raw ECN Islamic swap-free accounts for UAE and Saudi traders?",
        answer:
          "IC Markets and FP Markets offer Raw ECN Islamic structures with transparent flat overnight admin fees on select pairs, whereas Pepperstone's MENA swap-free tier uses Standard-account spreads. Always check the broker's current grace-period and admin-fee schedule before running multi-day bots.",
      },
    ],
  },
  {
    slug: "funded-account-100k-200k-scaling-and-payout-desk",
    categoryId: "funded-passing",
    categoryLabel: "FUNDED ACCOUNT COACHING & PASSING",
    shortTitle: "$100K-$200K Paid Funded Scaling Desk",
    title: "$100K-$200K Paid Funded Account Scaling, Consistency-Rule & Payout Coaching",
    seoTitle: "$100K-$200K Funded Account Scaling & Payout Desk [2026]",
    seoDescription:
      "Built for buyers funding $25K-$200K prop accounts: real drawdown cost math, 35%-55% consistency-rule survival, multi-account allocation & payout coaching.",
    directAnswer:
      "Traders buying $25K-$200K paid prop firm evaluations rarely fail for lack of entries; they blow payouts on EOD trailing locks, 35%-55% best-day consistency caps, and over-sizing. MARKOS coaches budget-qualified funded buyers across FTMO (including FTMO x OANDA US), The5ers ($4M scaling), BrightFunded, FundedNext, Topstep, and Tradeify with strict 0.25%-0.50% risk architecture designed to survive payout cycles 1 through 5.",
    alsoSearchedAs: [
      "best 100k prop firm challenge 2026",
      "200k funded trading account coaching",
      "funded account scaling plan community",
      "prop firm consistency rule strategy 35% 40%",
      "how to keep funded account after passing",
      "cost per 1000 drawdown prop firm",
    ],
    widgetKind: "prop-pass",
    startingPriceUsd: "$100 Founding Pass (Lifetime Desk Access)",
    deliveryTimeline: "Immediate access + weekday London-NY live rooms",
    complianceTag: "Zero Passing Scams · Self-Executed Funded Scaling",
    highlights: [
      "Cost-per-$1,000-of-real-drawdown audit across FTMO, The5ers, BrightFunded, Topstep & Tradeify",
      "Post-funding 35%-55% consistency-rule pacing calendar so payouts never get recalculated",
      "Platform fluency across TopstepX, Tradovate, cTrader, Match-Trader & US FIFO compliance",
      "12 Free Pre-Funded Prep Modules included before you pay your next evaluation fee",
    ],
    deliverables: [
      "Custom $25K-$200K drawdown-survival & multi-account copy-sizing spreadsheet",
      "Weekday live London-NY Google Meet execution & trade-review room",
      "Prop news-blackout checklist (+/-2 to 5 min CPI/NFP/FOMC safeguards)",
      "Direct mentor accountability & payout documentation checklist (Riseworks/wire/tax)",
    ],
    realityCheck:
      "We do NOT sell free funded accounts, signal alerts, or third-party account logins. This desk is built specifically for disciplined traders ready to self-fund $10K-$200K challenges and trade cleanly for long-term scaling.",
    whatsappPrompt:
      "Hi MARKOS Desk, I am planning a paid $25K-$200K funded account (FTMO/The5ers/Topstep/Tradeify/BrightFunded) and want your Scaling Desk + 12 Free Pre-Funded Modules. Country & target size: ___",
    relatedBlogSlugs: [
      {
        slug: "paid-prop-firms-100k-200k-scaling-funded-passing-community-2026",
        label: "Best Paid Prop Firms ($100K-$200K) & Funded Passing Communities",
      },
      {
        slug: "how-to-pass-100k-funded-account-coaching-kerala-india-2026",
        label: "Why 93% Fail Funded Accounts & Phase 2 Recovery Blueprint",
      },
    ],
    faqs: [
      {
        question: "Why compare paid prop firms by cost per $1,000 of real drawdown instead of headline balance?",
        answer:
          "Because drawdown is your true tradable capital. A $150K futures combine with a $4,500 EOD trailing drawdown gives less risk room than a $100K static-drawdown FX account with $10,000 room, completely changing optimal lot sizing and ROI.",
      },
      {
        question: "How does MARKOS help funded traders survive 35%-55% consistency rules?",
        answer:
          "We enforce a strict 0.25%-0.50% risk cap per trade and a daily profit lock aligned to your firm's exact consistency formula so no single lucky CPI or gold spike disqualifies your payout cycle.",
      },
    ],
  },
  {
    slug: "forex-fundamentals-macro-news-trading-desk",
    categoryId: "broker-macro",
    categoryLabel: "FOREX BROKERS, API & MACRO DESK",
    shortTitle: "Forex Fundamentals & Macro News Desk",
    title: "Forex Fundamentals ('Fundas'), Sovereign Yield Spreads & AI Macro News Desk",
    seoTitle: "Forex Fundamentals, Yield Spreads & Macro News Desk [2026]",
    seoDescription:
      "Trade forex with fundamentals (fundas): Fed-ECB-BoJ rate divergence, US02Y-DE02Y & US10Y-JP10Y TradingView spreads, CFTC COT & Claude AI macro parsing.",
    directAnswer:
      "Technical charts show where liquidity sits, but central bank interest rate differentials, 2-year sovereign yield spreads, inflation revisions, and CFTC COT flows decide which direction institutions actually push price. MARKOS teaches a repeatable daily fundamental ('fundas') workflow combining free TradingView yield spreads, CFTC TFF positioning, and Claude/Codex macro-news parsing with disciplined London-NY execution.",
    alsoSearchedAs: [
      "trade forex using fundamentals fundas",
      "forex fundamental analysis coaching",
      "central bank interest rate differential strategy",
      "US02Y DE02Y US10Y JP10Y tradingview yield spread",
      "how to trade CPI NFP FOMC without whipsaw",
      "AI macro news trading workflow claude",
    ],
    widgetKind: "geo-session",
    startingPriceUsd: "$100 Founding Pass (Includes Macro Scorecard)",
    deliveryTimeline: "Immediate template access + daily pre-NY macro brief",
    complianceTag: "Institutional Macro Framework · Zero Blind News Gambling",
    highlights: [
      "Copy-paste TradingView yield-spread dashboard (US02Y-DE02Y, US10Y-JP10Y, US02Y-GB02Y) replacing $150/mo subscriptions",
      "Fed, ECB, BoE, BoJ, RBA, BoC & Singapore MAS S$NEER policy-divergence scoring",
      "Post-CPI/NFP/FOMC revision & pullback execution rules that avoid 60-second spread whipsaws",
      "Optional Claude/Codex MCP macro-news JSON scorer + automated prop news-blackout filter",
    ],
    deliverables: [
      "DIY Institutional Forex Fundamentals Scorecard & CFTC TFF COT weekly routine",
      "Pre-London & pre-New York macro bias walkthroughs on weekday Google Meet",
      "Gold (XAUUSD) real-yield + DXY correlation playbook",
      "Claude/Codex prompt templates for structured FOMC & CPI hawkish-dovish scoring",
    ],
    realityCheck:
      "Clicking market buy/sell 2 seconds after CPI or NFP prints is spread gambling, not fundamental trading. Real macro traders wait for revisions, yield confirmation, and post-release structure shifts.",
    whatsappPrompt:
      "Hi MARKOS Desk, I want to learn institutional forex fundamentals (yield spreads, central bank divergence, COT & AI macro parsing) on your weekday live desk. Country & pairs traded: ___",
    relatedBlogSlugs: [
      {
        slug: "how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026",
        label: "How to Trade Forex Fundamentals: Yields, COT & Claude AI (2026)",
      },
      {
        slug: "trading-terms-forex-sessions-killzones-free-tradingview-tools-2027",
        label: "4 Major Gold News Catalysts, Sessions & Killzones Clock",
      },
    ],
    faqs: [
      {
        question: "Why do institutional forex traders watch 2-year sovereign yield spreads more than headlines?",
        answer:
          "2-year government bond yields (like US02Y minus DE02Y for EUR/USD) continuously reprice expected central bank rate paths over the next 12 to 24 months, giving an objective real-time compass before retail headlines catch up.",
      },
      {
        question: "Can Claude or OpenAI Codex automate my daily forex fundamental analysis?",
        answer:
          "Yes. You can connect Claude Code or Codex CLI to an economic calendar and CFTC COT feed to score hawkish-versus-dovish surprises into clean JSON, automatically feeding a directional bias and prop-firm news-blackout timer without paying $150/month for commercial macro dashboards.",
      },
    ],
  },
];

export const SERVICE_MINI_BLOGS: readonly ServiceMiniBlog[] = [
  {
    id: "mini-claude-codex-brokers",
    categoryIds: ["bot-development", "broker-macro"],
    badge: "MINI-BLOG · BROKER API & MCP",
    title: "Which Forex Brokers Actually Support Claude Code & OpenAI Codex in 2026?",
    readTime: "2 min brief",
    summary:
      "Most retail brokers force traders onto fragile Windows MT4 terminals. In 2026, three regulated API tiers dominate AI automation: Interactive Brokers' official hosted MCP server (with draft-then-approve safety), Spotware's official cTrader Remote MCP across Pepperstone, IC Markets, and FP Markets ($6-$7 RT Raw ECN), and OANDA's Linux-native v20 REST API for US CFTC/NFA and Canadian CIRO accounts.",
    keyTakeaways: [
      "US retail note: IBKR blocks non-ECP (<$10M) retail spot FX; US algo traders use OANDA v20 or CME Futures (Tradovate/Rithmic).",
      "UK tax edge: Pepperstone MT5/cTrader & IG Spread Betting carry 0% UK CGT vs taxable IBKR CFDs.",
      "GCC check: IC Markets & FP Markets offer Raw ECN Islamic tiers; verify UAE CMA (formerly SCA) & DFSA entity registration.",
    ],
    fullGuideSlug: "best-forex-broker-claude-codex-api-raw-spreads-2026",
    fullGuideLabel: "Read Full 8-Broker Claude & Codex API Audit",
  },
  {
    id: "mini-10-day-bot-trial",
    categoryIds: ["bot-development"],
    badge: "MINI-BLOG · $11K -> $100 BOT TRIAL",
    title: "Why Serious Traders Test a Deterministic Bot for 10 Days Before Spending $11,000",
    readTime: "2 min brief",
    summary:
      "Commissioning a bespoke institutional multi-agent trading desk typically costs $11,000+ in engineering and testing. Rather than buying blind compiled .ex5 rentals or committing five figures upfront, our $100 10-Day Trading Bot Starter Trial lets US, UK, UAE/GCC, Australian, Canadian, and Singapore traders stress-test execution latency, slippage, and hard daily kill-switches on their own terminal first.",
    keyTakeaways: [
      "Zero VPS needed: Cloudflare Workers & async webhook queues beat TradingView's hard 3-second ACK timeout.",
      "Two-plane safety: AI assists research/macro filtering; deterministic code enforces every stop-loss and lot cap.",
      "Realistic ROI benchmark: institutional non-martingale bots target 1%-4%/month net with <10%-15% drawdown.",
    ],
    fullGuideSlug: "automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026",
    fullGuideLabel: "Read 9-Country Automated Bot Laws, Tax & ROI Guide",
  },
  {
    id: "mini-paid-prop-drawdown",
    categoryIds: ["funded-passing", "mentorship", "community"],
    badge: "MINI-BLOG · $100K-$200K PROP MATH",
    title: "Stop Buying Headline Balances: Compare Cost Per $1,000 of Real Drawdown",
    readTime: "2 min brief",
    summary:
      "A $150,000 futures combine with a $4,500 EOD trailing drawdown gives less risk capital than a $100,000 static-drawdown FX evaluation with $10,000 room. Before paying $250-$1,100 for your next FTMO (including FTMO x OANDA US), The5ers ($4M scaling), BrightFunded, FundedNext, Topstep, or Tradeify account, divide the fee by actual drawdown and cap per-trade risk at 0.25%-0.50%.",
    keyTakeaways: [
      "Surviving post-funded 35%-55% best-day consistency rules matters more than passing Phase 1 fast.",
      "Never use remote login passing services or HFT EAs; IP/device audits trigger automatic payout confiscation.",
      "Every MARKOS desk member receives our 12 Free Pre-Funded Modules before spending on a fresh challenge.",
    ],
    fullGuideSlug: "paid-prop-firms-100k-200k-scaling-funded-passing-community-2026",
    fullGuideLabel: "Read $100K-$200K Paid Prop & Passing Community Guide",
  },
  {
    id: "mini-forex-fundas",
    categoryIds: ["broker-macro", "mentorship", "funded-passing"],
    badge: "MINI-BLOG · FOREX FUNDAMENTALS",
    title: "How to Build a $0 Institutional Forex Fundamentals ('Fundas') Dashboard",
    readTime: "2 min brief",
    summary:
      "You do not need a $150/month macro terminal to trade central bank divergence. Plot US02Y-DE02Y (EUR/USD) and US10Y-JP10Y (USD/JPY) directly inside TradingView, overlay weekly CFTC TFF Leveraged Funds COT extremes, and use Claude or OpenAI Codex to score CPI/NFP revisions into a daily directional bias before taking technical entries in London or New York.",
    keyTakeaways: [
      "2-year sovereign spreads lead central bank rate repricing faster than lagging retail indicators.",
      "Skip the first 60-second CPI/NFP spread spike; enter only on confirmed post-release structure shifts.",
      "Works seamlessly with prop-firm +/-2 to 5 minute news-blackout windows across FX and XAUUSD gold.",
    ],
    fullGuideSlug: "how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026",
    fullGuideLabel: "Read Full Forex Fundamentals & Yield Spread Playbook",
  },
  {
    id: "mini-ai-claude-vs-codex",
    categoryIds: ["bot-development", "broker-macro"],
    badge: "MINI-BLOG · CLAUDE VS CODEX",
    title: "Claude Code vs. OpenAI Codex CLI: Which AI Builds Cleaner Trading Systems?",
    readTime: "2 min brief",
    summary:
      "Serious quant traders stop arguing over one model and run a dual-model loop: OpenAI Codex CLI rapidly scaffolds Python REST workers, Monte Carlo stress tests, and Pine/MQL5 units inside sandboxes, while Claude Code with official MCP servers audits edge-case FIFO netting, swap-free rollovers, and multi-file risk boundaries before a single strategy ever touches paper execution.",
    keyTakeaways: [
      "Never feed raw 1-minute candlesticks to an LLM for live buy/sell clicks (latency & hallucination risk).",
      "High-ROI AI uses: FOMC/CPI JSON parsing, backtest overfitting audits, and 100-trade journal leak detection.",
      "Always verify 99.9% real-tick variable spreads and walk-forward OOS decay before deploying live funds.",
    ],
    fullGuideSlug: "how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026",
    fullGuideLabel: "Read Claude Code vs OpenAI Codex Trading Benchmark",
  },
  {
    id: "mini-global-tax-arbitrage",
    categoryIds: ["broker-macro", "community", "mentorship"],
    badge: "MINI-BLOG · GLOBAL GEO & TAX",
    title: "2026 Tax & Regulatory Arbitrage Every Funded & Bot Trader Must Know",
    readTime: "2 min brief",
    summary:
      "Where you reside changes your net trading ROI more than tweaking an indicator. Germany retroactively repealed its EUR 20,000 derivative loss-offset cap via Jahressteuergesetz 2024; UK residents get 0% CGT on FCA spread betting bots (Pepperstone/IG); UAE/Dubai offers 0% personal tax under DFSA/UAE CMA; and US traders bypass FX FIFO and $25K PDT by automating CME Micro Futures.",
    keyTakeaways: [
      "Canada (Ontario OSC) & India (RBI FEMA/SEBI Static IP): verify local legal rails before funding offshore accounts.",
      "Singapore MAS Accredited Investors & Australia ASIC Wholesale clients unlock higher capital efficiency cleanly.",
      "Always pair regulated personal broker accounts with verified local tax guidance.",
    ],
    fullGuideSlug: "automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026",
    fullGuideLabel: "Read Complete 9-Country Legal & Tax Trading Guide",
  },
];

export const SERVICES_HUB_FAQS: readonly ServiceFaq[] = [
  {
    question: "Which forex broker is best for depositing $1,000+ and connecting Claude Code or OpenAI Codex?",
    answer:
      "For non-US global accounts, Interactive Brokers (official hosted MCP) and Pepperstone, IC Markets, or FP Markets (official Spotware cTrader Remote MCP with $6-$7 round-turn Raw ECN pricing) lead in 2026. For US and Canadian residents, OANDA's Linux-native v20 REST API and CME Futures rails (Tradovate/Rithmic) are the cleanest compliant execution paths.",
  },
  {
    question: "How does MARKOS's $100 10-Day Trading Bot Trial work compared to a full $11,000 custom build?",
    answer:
      "Full bespoke multi-strategy institutional bot engineering costs up to $11,000. Our discounted $100 10-Day Trading Bot Starter Trial lets US, UK, UAE/GCC, Australian, Canadian, and Singapore traders test our deterministic risk-guarded bot and no-VPS TradingView/MT5 execution on their own terminal for 10 days before scaling to private custom source code.",
  },
  {
    question: "Do you pass funded accounts by logging into client prop firm accounts?",
    answer:
      "No. Third-party login passing services and HFT latency bots violate prop-firm terms of service and trigger IP/device payout confiscation. MARKOS delivers 100% personal-device passing coaching, $100K-$200K drawdown-survival math, consistency-rule pacing, and live weekday Google Meet trade reviews.",
  },
  {
    question: "Can I trade forex using fundamentals ('fundas') on the MARKOS desk?",
    answer:
      "Yes. Our macro desk pairs central bank interest rate differentials (Fed, ECB, BoE, BoJ, RBA, MAS), copy-paste TradingView sovereign yield spreads (US02Y-DE02Y, US10Y-JP10Y), weekly CFTC TFF COT positioning, and Claude/Codex news parsing with London-NY execution.",
  },
  {
    question: "Are automated trading bots legal in the USA, UK, UAE/Dubai, Saudi Arabia, Germany, Australia, Canada, Singapore, and India?",
    answer:
      "Running an automated bot on your own personal regulated brokerage account is legal in all nine jurisdictions, subject to local execution rules such as US CFTC/NFA FIFO, UK FCA leverage/spread betting rules, UAE CMA/DFSA/Sharia swap-free schedules, Germany's BaFin/MiFID II framework, and India's SEBI 2026 Static-IP domestic NSE/BSE/MCX algo rules (offshore FX remains restricted for Indian residents under RBI FEMA).",
  },
  {
    question: "What is included in MARKOS's Free 12-Module Pre-Funded Prep Course?",
    answer:
      "Before paying for a $10K-$200K funded account or broker deposit, every serious trader can request our 12-Module Starter Course on WhatsApp covering 0.5% risk sizing, static vs EOD trailing drawdown math, consistency rules, killzone timing, fundamentals basics, and broker/payout compliance.",
  },
];

export function getMiniBlogsForService(
  categoryId: ServiceCategoryId,
): readonly ServiceMiniBlog[] {
  const matched = SERVICE_MINI_BLOGS.filter((blog) =>
    blog.categoryIds.includes(categoryId),
  );
  return matched.length > 0 ? matched : SERVICE_MINI_BLOGS.slice(0, 3);
}

export function getServiceBySlug(slug: string): MarcosService | null {
  return MARCOS_SERVICES.find((item) => item.slug === slug) ?? null;
}

export function getGeoRegion(key: GeoRegionKey): GeoRegionMeta {
  return (
    SERVICE_GEO_REGIONS.find((r) => r.key === key) ?? SERVICE_GEO_REGIONS[0]
  );
}

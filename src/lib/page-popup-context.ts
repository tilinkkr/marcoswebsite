export type PopupVertical =
  | "trading-bots"
  | "study-more"
  | "services-hub"
  | "funded-passing"
  | "order-flow"
  | "mentor-community"
  | "payout-legal"
  | "default-course";

export type PopupCardTile = {
  code: string;
  title: string;
  detail: string;
};

export type PopupQuickChip = {
  label: string;
  intentTag: string;
  message: string;
};

export type PagePopupContext = {
  vertical: PopupVertical;
  eyebrow: string;
  shortTitle: string;
  shortSubtitle: string;
  bigHeadline: string;
  bigSubcopy: string;
  expandLabel: string;
  ctaLabel: string;
  trustNote: string;
  imageSrc: string;
  imageAlt: string;
  tiles: readonly [PopupCardTile, PopupCardTile, PopupCardTile, PopupCardTile];
  quickChips: readonly [PopupQuickChip, PopupQuickChip, PopupQuickChip];
  defaultMessage: string;
};

const STUDY_MORE_CONTEXT: PagePopupContext = {
  vertical: "study-more",
  eyebrow: "FREE 12-VIDEO SYLLABUS · LIVE DESK",
  shortTitle: "Want to Study More? Contact Us",
  shortSubtitle:
    "Learn candlesticks, 6-level liquidity, 5AM CRT, MSNR & Gold killzones live with our mentors.",
  bigHeadline: "Want to Study More? Learn Live With the MARKOS Desk",
  bigSubcopy:
    "Stop getting trapped by fakeouts and conflicting YouTube clips. Message our desk on WhatsApp to claim our Free 12-Video Study Syllabus and see real-time London-New York XAUUSD & Forex sessions.",
  expandLabel: "Open full study grid",
  ctaLabel: "Want to Study More? Contact Us",
  trustNote:
    "Free 12-Video Syllabus on WhatsApp · Weekday London-NY Live Desk · EN / ML / TA / TE / KN / HI",
  imageSrc: "/images/popups/study-more-trading-desk-card.jpg",
  imageAlt:
    "Study with the MARKOS live trading desk: free 12-video syllabus covering liquidity, entries and 0.5% risk",
  tiles: [
    {
      code: "BASICS",
      title: "Terms, Charts & Free Tools",
      detail: "Candlesticks, S&R, R:R math, TradingView hex palettes & free charts",
    },
    {
      code: "LIQUIDITY",
      title: "6-Level Map & Fakeouts",
      detail: "PMH/PWH/PDH, Session H/L, Equal H/L & the 4-rule anti-fakeout test",
    },
    {
      code: "EXECUTION",
      title: "5AM CRT, MSNR & FVG+OB",
      detail: "Exact IST/Dubai 5AM CRT clock, Malaysian SNR levels & daily bias",
    },
    {
      code: "FREE BONUS",
      title: "12-Video Study Syllabus",
      detail: "Step-by-step video pack sent straight on WhatsApp at zero cost",
    },
  ],
  quickChips: [
    {
      label: "Want to Study More (Free 12 Videos)",
      intentTag: "study-more-12-videos",
      message:
        "Hi MARKOS Desk, I want to study trading in depth. Please send me the Free 12-Video Study Syllabus and live weekday desk timings on WhatsApp.",
    },
    {
      label: "Learn 5AM CRT, MSNR & Liquidity Live",
      intentTag: "study-more-crt-msnr",
      message:
        "Hi MARKOS Desk, I want to study 6-level liquidity, 5AM CRT, MSNR entry models, FVG+OB, and daily bias live with your mentors. Please share details.",
    },
    {
      label: "Get Killzones Clock & Free Chart Tools",
      intentTag: "study-more-killzones-tools",
      message:
        "Hi MARKOS Desk, please share your IST/Dubai Forex Killzones sheet, top TradingView color hex setup, and beginner study roadmap.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I was reading your trading guide and want to study more. Please send me the Free 12-Video Study Syllabus and live weekday desk schedule.",
};

const TRADING_BOT_CONTEXT: PagePopupContext = {
  vertical: "trading-bots",
  eyebrow: "CUSTOM TRADING BOT DESK · 100% SOURCE CODE",
  shortTitle: "Need a Custom Trading Bot Built Cleanly?",
  shortSubtitle:
    "Contact us for MT5, TradingView, Python, NSE (SEBI 2026), Crypto & AI bot details.",
  bigHeadline: "Build Your White-Box Trading Bot With MARKOS Engineering",
  bigSubcopy:
    "Skip black-box scams and banned HFT passers. Get full GitHub source-code ownership, deterministic daily drawdown kill-switches, and realistic slippage-tested execution across India, GCC, UK, AU, CA & Singapore.",
  expandLabel: "Open full bot specs & pricing",
  ctaLabel: "Contact Us for Trading Bot Details",
  trustNote:
    "100% client-owned code · NDA protected · Transparent INR / AED / GBP / AUD / CAD / SGD quotes",
  imageSrc:
    "/images/insights/ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027.jpg",
  imageAlt:
    "MARKOS custom white-box AI and algo trading bot development desk",
  tiles: [
    {
      code: "MT5 / DERIV",
      title: "Prop-Safe EAs & Risk Guards",
      detail: "Native MQL5 (.mq5 source), daily equity kill-switch & news lock",
    },
    {
      code: "INDIA NSE / MCX",
      title: "SEBI Apr-2026 Static-IP Bots",
      detail: "Zerodha, Fyers, Upstox & Angel API with <=10 OPS throttle",
    },
    {
      code: "CRYPTO & DEX",
      title: "CCXT, Freqtrade & Telegram",
      detail: "Non-custodial 24/7 CEX/DEX routers & instant Telegram control",
    },
    {
      code: "AI & PINE v6",
      title: "TradingView, n8n & OpenBB",
      detail: "Claude/LLM regime filters + webhook brackets + 100-fill soak",
    },
  ],
  quickChips: [
    {
      label: "MT5 / Prop Risk Guard EA",
      intentTag: "bot-mt5-prop",
      message:
        "Hi MARKOS Engineering Desk, please share details & pricing for a custom MT5 / Prop-Safe Trading Bot or Daily Equity Kill-Switch EA.",
    },
    {
      label: "Indian Stock Market (SEBI 2026)",
      intentTag: "bot-india-sebi",
      message:
        "Hi MARKOS Engineering Desk, please share details & pricing for a SEBI April-2026 compliant Indian Stock Market Trading Bot (Zerodha/Fyers/Dhan/Angel).",
    },
    {
      label: "Crypto / DEX / AI Webhook Bot",
      intentTag: "bot-crypto-ai",
      message:
        "Hi MARKOS Engineering Desk, please share details & pricing for a custom AI, TradingView Webhook, Crypto, DEX, or Telegram Trading Bot.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Engineering Desk, I am interested in your Custom Trading Bot Development service (100% source-code ownership). Please share details, timeline & pricing.",
};

const SERVICES_HUB_CONTEXT: PagePopupContext = {
  vertical: "services-hub",
  eyebrow: "MARKOS GLOBAL SERVICES · 6 COUNTRIES",
  shortTitle: "Need Help Picking the Right Trading Service?",
  shortSubtitle:
    "Message our desk for instant quotes on bots, funded coaching, or live mentorship.",
  bigHeadline: "Tell Our Desk Your Exact Goal for a Tailored Plan",
  bigSubcopy:
    "Whether you want a custom white-box trading bot, compliant personal-device funded passing coaching, or weekday live mentorship across India, UAE/GCC, UK, Australia, Canada, or Singapore, our desk responds directly on WhatsApp.",
  expandLabel: "Compare all 4 service tracks",
  ctaLabel: "Contact MARKOS Services Desk",
  trustNote:
    "Direct team response · Local INR / AED / GBP / AUD / CAD / SGD pricing · Zero sales spam",
  imageSrc: "/images/popups/study-more-trading-desk-card.jpg",
  imageAlt:
    "MARKOS global trading services desk for funded coaching, custom bots and live mentors",
  tiles: [
    {
      code: "TRACK 01",
      title: "Custom AI & Algo Bots",
      detail: "MT5, TradingView, NSE SEBI 2026, Crypto, DEX & Telegram",
    },
    {
      code: "TRACK 02",
      title: "Funded Passing Coaching",
      detail: "FTMO, FundingPips, FundedNext & Topstep personal-device plans",
    },
    {
      code: "TRACK 03",
      title: "Live Trading Mentors",
      detail: "Weekday Google Meet execution rooms & personal journal audits",
    },
    {
      code: "TRACK 04",
      title: "Zero-Signal Communities",
      detail: "Bangalore, Kerala, pan-India, GCC & global peer trading desk",
    },
  ],
  quickChips: [
    {
      label: "Custom Trading Bot Quote",
      intentTag: "services-bot-quote",
      message:
        "Hi MARKOS Services Desk, please send details & pricing for custom trading bot development.",
    },
    {
      label: "Funded Passing Coaching",
      intentTag: "services-funded-pass",
      message:
        "Hi MARKOS Services Desk, I want compliant personal-device Funded Account Passing Coaching & the Free 12-Video Course.",
    },
    {
      label: "Live Mentor / Community",
      intentTag: "services-mentor-comm",
      message:
        "Hi MARKOS Services Desk, I want weekday Live Trading Mentorship & Community access for my timezone.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Services Desk, I am exploring markos.in/services and want guidance on the right service and pricing for my country.",
};

const ORDER_FLOW_CONTEXT: PagePopupContext = {
  vertical: "order-flow",
  eyebrow: "LIVE ORDER-FLOW DESK · RAHUL RAJA",
  shortTitle: "Trade XAUUSD, NASDAQ & LVNs Live With Us",
  shortSubtitle:
    "Watch live Volume Profile, 15m ORB & 0.5% risk execution on weekday Google Meet.",
  bigHeadline: "Stop Guessing Patterns: Confirm Heavy Volume & Liquidity Live",
  bigSubcopy:
    "Join Rahul Raja's weekday London-New York Google Meet desk to see real-time Low-Volume Nodes (LVNs), CVD absorption, 15-minute Opening Range retests, and disciplined 0.5% lot sizing on Gold, Forex & MNQ.",
  expandLabel: "Preview live order-flow desk",
  ctaLabel: "Join Live Order-Flow Desk on WhatsApp",
  trustNote:
    "Mon-Fri 6:30 PM IST / 5:00 PM Dubai GST · Free 12-Video Course included · Zero paid signals",
  imageSrc:
    "/images/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027.jpg",
  imageAlt:
    "Rahul Raja live order-flow, Volume Profile LVN and liquidity trading desk",
  tiles: [
    {
      code: "ORDER FLOW",
      title: "LVNs, CVD & Footprint",
      detail: "Separate real low-volume valleys from trapped FVG zones",
    },
    {
      code: "SETUP MATH",
      title: "15m ORB + Exact Fibs",
      detail: "50%, 61.8%, 70.5% & 78.6% confluence on Gold & NASDAQ",
    },
    {
      code: "RISK SHIELD",
      title: "0.25% - 0.50% Sizing",
      detail: "2-loss daily cutoff built to survive prop & live drawdown",
    },
    {
      code: "FREE BONUS",
      title: "12-Video Starter Course",
      detail: "Step-by-step MT5, TradingView & funded passing videos",
    },
  ],
  quickChips: [
    {
      label: "Get Order-Flow Tools & Syllabus",
      intentTag: "orderflow-tools",
      message:
        "Hi MARKOS & Rahul Raja Desk, please share your Volume Profile / LVN order-flow checklist and the Free 12-Video Course.",
    },
    {
      label: "Weekday Google Meet Timings",
      intentTag: "orderflow-live-room",
      message:
        "Hi MARKOS Desk, I want to attend your weekday live Google Meet sessions for XAUUSD, Forex & NASDAQ order flow. Share timings.",
    },
    {
      label: "Fix My Gold / Forex Risk Sizing",
      intentTag: "orderflow-risk-fix",
      message:
        "Hi MARKOS Desk, I want help fixing my XAUUSD / Forex lot sizing and daily loss rules before my next funded challenge.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want details on Rahul Raja's live Volume Profile / Order-Flow Google Meet desk and the Free 12-Video Course.",
};

const MENTOR_COMMUNITY_CONTEXT: PagePopupContext = {
  vertical: "mentor-community",
  eyebrow: "LOCAL & GLOBAL LIVE DESK · 6 LANGUAGES",
  shortTitle: "Join Your Regional Live Trading Community",
  shortSubtitle:
    "Zero-signal peer desk across India, Kerala, Bangalore, GCC, UK, AU, CA & SG.",
  bigHeadline: "Trade Alongside Disciplined Peers in Your Own Timezone",
  bigSubcopy:
    "Ditch noisy Telegram tipster groups and offshore broker traps. Get structured weekday Google Meet rooms, personal trade-journal reviews, and multilingual desk support in English, Malayalam, Tamil, Telugu, Kannada & Hindi.",
  expandLabel: "View regional desk & schedule",
  ctaLabel: "Message Your Regional Desk on WhatsApp",
  trustNote:
    "IST · GST · GMT · AEST · EST · SGT coverage · Free 12-Video Starter Course included",
  imageSrc: "/images/popups/study-more-trading-desk-card.jpg",
  imageAlt:
    "MARKOS live weekday regional trading desk across India, Kerala, GCC, UK, Australia and Canada",
  tiles: [
    {
      code: "INDIA & KERALA",
      title: "6:30 PM - 9:30 PM IST",
      detail: "Bangalore, Kochi, Calicut, Mumbai, Hyderabad & Delhi desks",
    },
    {
      code: "UAE & GCC",
      title: "5:00 PM Dubai / 4:00 PM KSA",
      detail: "After-work evening overlap + swap-free & NRI payout clarity",
    },
    {
      code: "UK / AU / CA / SG",
      title: "Global Overlap Sessions",
      detail: "Anti-guru journal audits compliant with FCA/ASIC/CIRO/MAS",
    },
    {
      code: "FREE ACCESS",
      title: "12-Video Passing Course",
      detail: "Sent directly on WhatsApp in your preferred language track",
    },
  ],
  quickChips: [
    {
      label: "Join India / Bangalore / Kerala Desk",
      intentTag: "geo-india-kerala",
      message:
        "Hi MARKOS Desk, I am in India (Kerala/Bangalore/other city) and want to join the zero-signal live trading community + get the Free 12-Video Course.",
    },
    {
      label: "Join Dubai / UAE / GCC Desk",
      intentTag: "geo-gcc-dubai",
      message:
        "Hi MARKOS Desk, I am based in UAE / GCC and want evening GST/AST live mentorship & the Free 12-Video Course.",
    },
    {
      label: "Join UK / AU / Canada / SG Desk",
      intentTag: "geo-global-abroad",
      message:
        "Hi MARKOS Global Desk, I am based in UK / Australia / Canada / Singapore and want transparent live mentorship & journal audits.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want to join the zero-signal live trading community for my region and claim the Free 12-Video Starter Course.",
};

const PAYOUT_LEGAL_CONTEXT: PagePopupContext = {
  vertical: "payout-legal",
  eyebrow: "PAYOUT & COMPLIANCE CHECKLIST · 2026",
  shortTitle: "Avoid Bank Freezes & Payout Rejections",
  shortSubtitle:
    "Get our India & GCC Riseworks, e-FIRA, KYC & prop-rule safety checklist free.",
  bigHeadline: "Protect Your Prop Payouts & Bank Account Before You Buy",
  bigSubcopy:
    "Most payout rejections happen from preventable KYC mismatches, hidden consistency caps, or P2P USDT bank-freeze traps. Get our 2026 India Resident vs UAE/GCC NRI compliance checklist plus our Free 12-Video Course on WhatsApp.",
  expandLabel: "Open full payout safety breakdown",
  ctaLabel: "Get Safe Payout Checklist on WhatsApp",
  trustNote:
    "Educational checklist · Riseworks & e-FIRA clarity · Resident India vs GCC NRI",
  imageSrc: "/images/popups/study-more-trading-desk-card.jpg",
  imageAlt:
    "MARKOS 2026 funded account payout safety and compliance checklist",
  tiles: [
    {
      code: "NO FREEZE",
      title: "Riseworks & e-FIRA Rails",
      detail: "Why bank wires beat risky USDT P2P third-party transfers",
    },
    {
      code: "INDIA VS GCC",
      title: "Resident vs NRI Rules",
      detail: "RBI FEMA/LRS & ITR-3 awareness vs UAE 0% personal tax",
    },
    {
      code: "KYC AUDIT",
      title: "12 Pre-Payout Checks",
      detail: "Card name match, IP consistency & drawdown buffer rules",
    },
    {
      code: "FREE BONUS",
      title: "12-Video Passing Course",
      detail: "Complete step-by-step setup from broker check to payout",
    },
  ],
  quickChips: [
    {
      label: "India Safe Withdrawal Checklist",
      intentTag: "payout-india-safe",
      message:
        "Hi MARKOS Desk, please send the 2026 India Safe Funded Payout Checklist (Riseworks/e-FIRA & avoiding P2P bank freezes) plus the Free 12-Video Course.",
    },
    {
      label: "UAE / GCC NRI Setup Check",
      intentTag: "payout-gcc-nri",
      message:
        "Hi MARKOS Desk, I am an NRI in UAE/GCC looking for clean funded-account setup & AED/USD payout guidance.",
    },
    {
      label: "Verify a Prop Firm Before Paying",
      intentTag: "payout-firm-vet",
      message:
        "Hi MARKOS Desk, before I buy a funded challenge, can you help me verify its drawdown, consistency, and payout rules?",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, please send me the 2026 Safe Payout & Compliance Checklist plus the Free 12-Video Funded Account Course.",
};

const FUNDED_COURSE_CONTEXT: PagePopupContext = {
  vertical: "funded-passing",
  eyebrow: "FREE · 12 VIDEO MODULES",
  shortTitle: "Pass Your Funded Account Step-by-Step",
  shortSubtitle:
    "Get our free 12-video desk syllabus on WhatsApp: MT5/TV setup, 0.5% risk & payout rules.",
  bigHeadline: "Free 12-Video Course: Pass a Funded Account Within Days",
  bigSubcopy:
    "Built from real $5K-$100K desk reviews across FTMO, FundingPips, FundedNext & Topstep. Master clean MT5/TradingView setup, LVN liquidity entries, 0.5% drawdown protection, and zero-ban payout habits at zero cost.",
  expandLabel: "Preview all 12 video modules",
  ctaLabel: "Get Free 12-Video Course on WhatsApp",
  trustNote:
    "Instant WhatsApp access · EN / ML / TA / TE / KN / HI desk support · Zero cost",
  imageSrc: "/images/popups/study-more-trading-desk-card.jpg",
  imageAlt:
    "Study with the MARKOS live desk: free 12-video funded account syllabus",
  tiles: [
    {
      code: "MOD 01-03",
      title: "Broker, MT5 & TradingView",
      detail: "India/GCC rules, clean checkout & login error fixes",
    },
    {
      code: "MOD 04-06",
      title: "Liquidity, LVN & Entries",
      detail: "XAUUSD & major pairs high-probability setups",
    },
    {
      code: "MOD 07-09",
      title: "$5K-$100K Drawdown Math",
      detail: "0.5% risk sizing & 2-loss daily equity shield",
    },
    {
      code: "MOD 10-12",
      title: "Passing & First Payout",
      detail: "Consistency safety, Riseworks & tax checklist",
    },
  ],
  quickChips: [
    {
      label: "Send All 12 Free Videos",
      intentTag: "course-12-videos",
      message:
        "Hi MARKOS Desk, please send me the Free 12-Video Module Course to pass a funded account step by step!",
    },
    {
      label: "$5K - $100K Passing Risk Plan",
      intentTag: "course-risk-plan",
      message:
        "Hi MARKOS Desk, please send the Free 12-Video Course and your $5K-$100K 0.5% funded passing risk sheet.",
    },
    {
      label: "Help Pick My Best Prop Firm",
      intentTag: "course-pick-firm",
      message:
        "Hi MARKOS Desk, I want the Free 12-Video Course and a quick sanity check on whether FTMO, FundingPips, FundedNext, or Topstep fits me best.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, please send me the Free 12-Video Module Course to pass a funded account step by step. Preferred language (EN/ML/TA/TE/KN/HI): ___",
};

export function resolvePagePopupContext(pathname: string): PagePopupContext {
  const path = (pathname || "/").toLowerCase();

  // 1. Trading Bots, Algo, AI, Indicators & Bot Engineering Services
  if (
    path === "/indicators" ||
    path.startsWith("/services/ai-trading-bot") ||
    path.startsWith("/services/indian-stock-market-trading-bot") ||
    path.startsWith("/services/mt5-and-deriv-trading-bot") ||
    path.startsWith("/services/crypto-dex-and-telegram-trading-bot") ||
    path.startsWith("/services/hft-and-low-latency") ||
    /(?:trading-bot|algo-trading|ai-trading-desk|claude|chatgpt|gemini|github-repos|grok-bots|quant-trading)/.test(
      path,
    )
  ) {
    return TRADING_BOT_CONTEXT;
  }

  // 2. Price Action, Trading Terms, 4 Sessions/Killzones, 5AM CRT, MSNR, Liquidity & Study Guides
  if (
    /(?:trading-terms|killzones|5am-crt|msnr|6-level-liquidity|daily-bias|fakeouts|candlestick)/.test(
      path,
    )
  ) {
    return STUDY_MORE_CONTEXT;
  }

  // 3. Services Master Hub
  if (path === "/services") {
    return SERVICES_HUB_CONTEXT;
  }

  // 3. Payout, Tax, Legal & Bank-Freeze Defense Pages
  if (
    /(?:payout|tax|itr-filing|legal-india|safest-prop-firms|kaise-buy-kare)/.test(
      path,
    )
  ) {
    return PAYOUT_LEGAL_CONTEXT;
  }

  // 4. Order Flow, Volume Profile, Gold (XAUUSD), NASDAQ & Forex Basics Pages
  if (
    /(?:volume-profile|lvn-vs-fvg|xauusd|nasdaq|forex-basics|best-forex-pairs)/.test(
      path,
    )
  ) {
    return ORDER_FLOW_CONTEXT;
  }

  // 5. Regional Hubs, Mentors & Communities
  if (
    path.startsWith("/kerala") ||
    path.startsWith("/india") ||
    path.startsWith("/gcc") ||
    path.startsWith("/abroad") ||
    path.startsWith("/trading-community") ||
    path.startsWith("/trading-education") ||
    path.startsWith("/services/live-trading-mentor") ||
    path.startsWith("/services/global-trading-mentor") ||
    path.startsWith("/services/trading-community") ||
    /(?:mentor|community|malayalam|kannada|google-meet)/.test(path)
  ) {
    return MENTOR_COMMUNITY_CONTEXT;
  }

  // 6. Funded Account Passing, Guides, Homepage & General Routes
  return FUNDED_COURSE_CONTEXT;
}

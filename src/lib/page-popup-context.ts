export type PopupVertical =
  | "trading-bots"
  | "forex-courses"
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
  sublabel?: string;
  intentTag: string;
  message: string;
};

export type PopupPriceAnchor = {
  original: string;
  discounted: string;
  period: string;
  note: string;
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
  priceAnchor?: PopupPriceAnchor;
  tiles: readonly [PopupCardTile, PopupCardTile, PopupCardTile, PopupCardTile];
  quickChips: readonly [PopupQuickChip, PopupQuickChip, PopupQuickChip];
  defaultMessage: string;
};

const YELLOW_HD_POSTER_IMG = "/images/popups/choose-funded-account-yellow-hd.jpg";
const BOT_10DAY_OFFER_POSTER_IMG =
  "/images/popups/trading-bot-10day-offer-hd.jpg";

const FOREX_COURSES_CONTEXT: PagePopupContext = {
  vertical: "forex-courses",
  eyebrow: "CHOOSE YOUR PATH · GET FUNDED",
  shortTitle: "Start Your Trading Course & Get Funded Faster",
  shortSubtitle:
    "Unlock our 12-Module Starter Course & step-by-step live guidance on WhatsApp today.",
  bigHeadline: "Learn Simply, Pick the Right Funded Account & Get Funded",
  bigSubcopy:
    "Stop wasting weeks jumping between confusing videos. Pick your goal below to get our 12-Module Starter Course and live mentor guidance in English or Malayalam.",
  expandLabel: "See what is included",
  ctaLabel: "Start Course & Get Funded Now",
  trustNote: "Instant WhatsApp access · Live mentor support · English & Malayalam",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "STEP 01",
      title: "12 Free Starter Modules",
      detail: "Clear step-by-step video lessons sent straight to your WhatsApp",
    },
    {
      code: "STEP 02",
      title: "Choose Funded Account",
      detail: "Simple side-by-side help picking the safest funded account for you",
    },
    {
      code: "STEP 03",
      title: "Live Daily Mentorship",
      detail: "Watch real charts & ask questions live every weekday evening",
    },
    {
      code: "STEP 04",
      title: "Get Funded Confidently",
      detail: "Follow a clear 60-day plan so you know every move before clicking buy",
    },
  ],
  quickChips: [
    {
      label: "Choose Funded Account",
      sublabel: "Best firm for me",
      intentTag: "qual-course-choose-funded",
      message:
        "Hi MARKOS Desk, I want help choosing the best funded account and getting your 12-Module Starter Course before I start.",
    },
    {
      label: "Join Live Course",
      sublabel: "Step-by-step live",
      intentTag: "qual-course-live-track",
      message:
        "Hi MARKOS Desk, I want to join your structured trading course & 60-Day Roadmap. Please share the 12-Module Starter Course and live class timings.",
    },
    {
      label: "Get Funded Faster",
      sublabel: "Passing guidance",
      intentTag: "qual-course-get-funded",
      message:
        "Hi MARKOS Desk, I am ready to get funded cleanly. Please share your 12-Module Starter Course and step-by-step funded guidance.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want to choose the right funded account, get your 12-Module Starter Course, and learn how to get funded cleanly.",
};

const STUDY_MORE_CONTEXT: PagePopupContext = {
  vertical: "study-more",
  eyebrow: "CHOOSE FUNDED ACCOUNT · STUDY MORE",
  shortTitle: "Want to Study More? Choose Funded Account & Get Funded",
  shortSubtitle:
    "Get our 12-Module Starter Course & direct mentor help on WhatsApp right now.",
  bigHeadline: "Want to Study More? Master the Charts & Get Funded Cleanly",
  bigSubcopy:
    "Turn what you just read into a clear daily routine. Tap your focus below to receive our 12-Module Starter Course and live evening walkthroughs on WhatsApp.",
  expandLabel: "See all 12 free modules",
  ctaLabel: "Want to Study More? Get Funded Now",
  trustNote: "Instant WhatsApp reply · Step-by-step live sessions · EN / Malayalam",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "PART 01",
      title: "Simple Chart Mastery",
      detail: "Read candlesticks, key levels & clean daily bias without confusion",
    },
    {
      code: "PART 02",
      title: "Best Entry Timing",
      detail: "Know the exact active market hours so you stop getting trapped",
    },
    {
      code: "PART 03",
      title: "Choose Funded Account",
      detail: "Pick the cleanest funded account with simple, fair rules",
    },
    {
      code: "PART 04",
      title: "12 Free Study Modules",
      detail: "Complete step-by-step starter pack sent directly on WhatsApp",
    },
  ],
  quickChips: [
    {
      label: "Choose Funded Account",
      sublabel: "Pick the best fit",
      intentTag: "study-choose-funded",
      message:
        "Hi MARKOS Desk, I want to study more and choose the right funded account. Please send the 12-Module Starter Course on WhatsApp.",
    },
    {
      label: "Get Funded Faster",
      sublabel: "12 free modules",
      intentTag: "study-get-funded",
      message:
        "Hi MARKOS Desk, I want to study your live strategy and get funded cleanly. Please share the 12-Module Starter Course & live session timings.",
    },
    {
      label: "Join Live Study Desk",
      sublabel: "Ask mentors live",
      intentTag: "study-live-desk",
      message:
        "Hi MARKOS Desk, I want to study trading step-by-step with your live weekday mentors. Please share details and the 12-Module Starter Course.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want to study more, choose the right funded account, and claim the 12-Module Starter Course.",
};

const TRADING_BOT_CONTEXT: PagePopupContext = {
  vertical: "trading-bots",
  eyebrow: "10-DAY TRADING BOT ACCESS · US & GCC",
  shortTitle: "Get Our AI Trading Bot for 10 Days at $100",
  shortSubtitle:
    "Full custom institutional desk build is $11,000. Test our ready-to-run Trading Bot for 10 days at $100 on your demo or personal terminal.",
  bigHeadline: "Try Our AI Trading Bot for 10 Days ($100 Instead of $11,000)",
  bigSubcopy:
    "Built for US (CME Futures, Alpaca, OANDA) and GCC (Dubai/Riyadh Swap-Free MT5, TradingView No-VPS) traders. Test clean deterministic execution and hard risk guards for 10 days before committing to a full $11,000 custom desk build.",
  expandLabel: "See what is inside the 10-day bot",
  ctaLabel: "Claim 10-Day Trading Bot ($100)",
  trustNote:
    "10-day software access · Hard daily risk caps · US & GCC compatible · No guaranteed profits",
  imageSrc: BOT_10DAY_OFFER_POSTER_IMG,
  imageAlt:
    "Get our AI trading bot for 10 days discounted from $11,000 to $100 for US and GCC traders",
  priceAnchor: {
    original: "$11,000",
    discounted: "$100",
    period: "10 DAYS",
    note: "Full custom desk build: $11,000 · Limited 10-day starter access: $100",
  },
  tiles: [
    {
      code: "BOT 01",
      title: "10-Day Full Bot Access",
      detail:
        "Run our deterministic bot on TradingView webhooks, MT5, or CME Futures for 10 full days",
    },
    {
      code: "BOT 02",
      title: "US & GCC Ready Rails",
      detail:
        "Pre-configured for US FIFO / CME Futures & GCC Dubai/Saudi Sharia swap-free pre-rollover rules",
    },
    {
      code: "BOT 03",
      title: "Zero-VPS Cloud Setup",
      detail:
        "Serverless webhook routing & 24/7 execution guardrails without managing a slow Windows VPS",
    },
    {
      code: "BOT 04",
      title: "Upgrade Credit Applied",
      detail:
        "Love the 10-day test? Apply your $100 directly toward custom private source-code bot engineering",
    },
  ],
  quickChips: [
    {
      label: "10-Day Bot ($100)",
      sublabel: "Was $11,000 build",
      intentTag: "bot-10day-100-offer",
      message:
        "Hi MARKOS Engineering Desk, I want to claim the 10-Day Trading Bot discounted access at $100 (instead of the $11,000 full custom build). My region & broker/platform: ___.",
    },
    {
      label: "TradingView No-VPS",
      sublabel: "US / GCC 24/7 bot",
      intentTag: "bot-10day-tv-novps",
      message:
        "Hi MARKOS Engineering Desk, I want the 10-Day Trading Bot ($100 offer) configured for TradingView 24/7 No-VPS automation. Region (US/UAE/Saudi/Other): ___.",
    },
    {
      label: "Custom AI / MT5 Bot",
      sublabel: "Full source code",
      intentTag: "bot-custom-source-desk",
      message:
        "Hi MARKOS Engineering Desk, please share details on the 10-Day $100 Bot Trial and custom AI / MT5 / Futures trading bot development.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Engineering Desk, I want to claim the 10-Day Trading Bot access at $100 (discounted from $11,000 full custom build) for my trading setup.",
};

const SERVICES_HUB_CONTEXT: PagePopupContext = {
  vertical: "services-hub",
  eyebrow: "CHOOSE FUNDED ACCOUNT · LIVE DESK",
  shortTitle: "Choose Your Funded Account & Get Funded Faster",
  shortSubtitle:
    "Tap your goal below for our 12-Module Starter Course, live mentorship, or custom bot help.",
  bigHeadline: "Pick Your Exact Trading Goal & Get Guided Step-by-Step",
  bigSubcopy:
    "Whether you want help choosing the best funded account, learning live with mentors, or building a custom bot, message our team directly on WhatsApp.",
  expandLabel: "Explore all services",
  ctaLabel: "Choose Funded Account & Get Funded",
  trustNote: "Direct mentor response · 12 Free Starter Modules · Zero spam",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "TRACK 01",
      title: "Choose Funded Account",
      detail: "Unbiased guidance to pick the safest account & clearest rules",
    },
    {
      code: "TRACK 02",
      title: "Get Funded Coaching",
      detail: "Step-by-step live weekday coaching to pass with confidence",
    },
    {
      code: "TRACK 03",
      title: "Live Trading Course",
      detail: "12 free starter modules + interactive weekday live sessions",
    },
    {
      code: "TRACK 04",
      title: "Custom Trading Bots",
      detail: "White-box automation built to your exact trading rules",
    },
  ],
  quickChips: [
    {
      label: "Choose Funded Account",
      sublabel: "Best firm & rules",
      intentTag: "services-choose-funded",
      message:
        "Hi MARKOS Desk, I want help choosing the right funded account and getting your 12-Module Starter Course.",
    },
    {
      label: "Get Funded Coaching",
      sublabel: "Live mentorship",
      intentTag: "services-get-funded",
      message:
        "Hi MARKOS Desk, I want to get funded cleanly with your live weekday mentorship and 12-Module Starter Course.",
    },
    {
      label: "Custom Trading Bot",
      sublabel: "Request details",
      intentTag: "services-bot-quote",
      message:
        "Hi MARKOS Services Desk, please share details & pricing for custom trading bot development.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want help choosing the right funded account and getting started with your 12-Module Starter Course.",
};

const ORDER_FLOW_CONTEXT: PagePopupContext = {
  vertical: "order-flow",
  eyebrow: "CHOOSE FUNDED ACCOUNT · LIVE CHARTS",
  shortTitle: "See Live Entries & Get Funded With Confidence",
  shortSubtitle:
    "Get our 12-Module Starter Course & watch live weekday chart sessions on WhatsApp.",
  bigHeadline: "Stop Guessing Entries: Choose Your Funded Account & Get Funded",
  bigSubcopy:
    "Join our weekday live desk to see real-time chart setups clearly, choose the cleanest funded account, and start with our 12-Module Starter Course.",
  expandLabel: "Preview live sessions",
  ctaLabel: "Get Funded Now on WhatsApp",
  trustNote: "Live weekday sessions · 12 Free Starter Modules · English & Malayalam",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "LIVE 01",
      title: "Real-Time Chart Setups",
      detail: "Watch live Gold, Forex & index setups marked clearly every day",
    },
    {
      code: "LIVE 02",
      title: "Simple Entry Checklist",
      detail: "Know exactly when to enter and when to stay patient",
    },
    {
      code: "LIVE 03",
      title: "Choose Funded Account",
      detail: "Get honest help picking a clean funded account before starting",
    },
    {
      code: "LIVE 04",
      title: "12 Free Starter Modules",
      detail: "Complete beginner-to-funded video pack sent on WhatsApp",
    },
  ],
  quickChips: [
    {
      label: "Choose Funded Account",
      sublabel: "Best firm & setup",
      intentTag: "orderflow-choose-funded",
      message:
        "Hi MARKOS Desk, I want help choosing the best funded account and claiming the 12-Module Starter Course.",
    },
    {
      label: "Get Funded Live",
      sublabel: "Watch weekday desk",
      intentTag: "orderflow-get-funded",
      message:
        "Hi MARKOS Desk, I want to watch your weekday live chart sessions and learn how to get funded cleanly.",
    },
    {
      label: "Get 12 Free Modules",
      sublabel: "Step-by-step pack",
      intentTag: "orderflow-12-modules",
      message:
        "Hi MARKOS Desk, please share your 12-Module Starter Course and live chart session timings on WhatsApp.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want to choose the right funded account, get the 12-Module Starter Course, and see your live weekday chart sessions.",
};

const MENTOR_COMMUNITY_CONTEXT: PagePopupContext = {
  vertical: "mentor-community",
  eyebrow: "CHOOSE FUNDED ACCOUNT · LIVE MENTORS",
  shortTitle: "Trade With Real Mentors & Get Funded Faster",
  shortSubtitle:
    "Get our 12-Module Starter Course & join our weekday live desk in your language.",
  bigHeadline: "Choose Your Funded Account & Get Funded With a Real Team",
  bigSubcopy:
    "No fake signal groups. Learn directly from real mentors every weekday evening, pick the safest funded account, and start with 12 free starter modules.",
  expandLabel: "See live desk timings",
  ctaLabel: "Join Live Desk & Get Funded",
  trustNote: "India, Kerala, Dubai & Global timings · English & Malayalam support",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "DESK 01",
      title: "Weekday Live Sessions",
      detail: "Convenient evening timings built for working professionals & students",
    },
    {
      code: "DESK 02",
      title: "English & Malayalam",
      detail: "Clear personal explanations with direct WhatsApp Q&A support",
    },
    {
      code: "DESK 03",
      title: "Choose Funded Account",
      detail: "Avoid tricky rules and pick the cleanest funded account first",
    },
    {
      code: "DESK 04",
      title: "12 Free Starter Modules",
      detail: "Finish your 12-module prep course before taking your funded account",
    },
  ],
  quickChips: [
    {
      label: "Choose Funded Account",
      sublabel: "Safest firm first",
      intentTag: "geo-choose-funded",
      message:
        "Hi MARKOS Desk, help me choose the right funded account and send me the 12-Module Starter Course on WhatsApp.",
    },
    {
      label: "Get Funded Faster",
      sublabel: "With live mentors",
      intentTag: "geo-get-funded",
      message:
        "Hi MARKOS Desk, I want to join your live evening mentorship to get funded cleanly. Share timings & the 12-Module Starter Course.",
    },
    {
      label: "Join Live Course",
      sublabel: "EN / Malayalam",
      intentTag: "geo-live-course",
      message:
        "Hi MARKOS Desk, please share your live evening course timings (English / Malayalam) and the 12-Module Starter Course.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want to choose the right funded account, get the 12-Module Starter Course, and check your live mentor desk timings.",
};

const PAYOUT_LEGAL_CONTEXT: PagePopupContext = {
  vertical: "payout-legal",
  eyebrow: "CHOOSE SAFE FUNDED ACCOUNT · GET PAID",
  shortTitle: "Choose a Safe Funded Account & Withdraw Smoothly",
  shortSubtitle:
    "Clear every broker & payout doubt on WhatsApp + get our 12-Module Starter Course.",
  bigHeadline: "Pick a Trusted Funded Account & Get Funded Without Traps",
  bigSubcopy:
    "Don't guess which firm pays smoothly or which rules trip traders up. Tap below for a quick honest check and our 12-Module Starter Course on WhatsApp.",
  expandLabel: "See safe payout checklist",
  ctaLabel: "Choose Safe Funded Account Now",
  trustNote: "Honest broker & payout checklist · 12 Free Starter Modules · Direct WhatsApp",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "CHECK 01",
      title: "Trusted Funded Firms",
      detail: "Compare clean, proven funded accounts with transparent rules",
    },
    {
      code: "CHECK 02",
      title: "Smooth Bank Withdrawals",
      detail: "Follow clean banking steps so your payouts arrive safely",
    },
    {
      code: "CHECK 03",
      title: "Simple Rule Check",
      detail: "Spot hidden traps before paying a single fee anywhere",
    },
    {
      code: "CHECK 04",
      title: "12 Free Starter Modules",
      detail: "Step-by-step video prep sent straight to your WhatsApp",
    },
  ],
  quickChips: [
    {
      label: "Choose Safe Firm",
      sublabel: "Best broker check",
      intentTag: "payout-choose-firm",
      message:
        "Hi MARKOS Desk, I want help choosing a safe, trusted funded account with smooth payouts + your 12-Module Starter Course.",
    },
    {
      label: "Clear My Doubts",
      sublabel: "Payout & rule check",
      intentTag: "payout-clear-doubts",
      message:
        "Hi MARKOS Desk, I have a quick doubt about choosing a funded account & withdrawing payouts cleanly. Please guide me + send the 12 Free Modules.",
    },
    {
      label: "Get Funded Faster",
      sublabel: "12 free modules",
      intentTag: "payout-get-funded",
      message:
        "Hi MARKOS Desk, please share your 12-Module Starter Course and step-by-step guidance to get funded cleanly.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, help me choose a safe funded account with smooth withdrawals and send me the 12-Module Starter Course.",
};

const FUNDED_COURSE_CONTEXT: PagePopupContext = {
  vertical: "funded-passing",
  eyebrow: "CHOOSE FUNDED ACCOUNT · GET FUNDED",
  shortTitle: "Choose Your Funded Account & Get Funded Today",
  shortSubtitle:
    "Pick the right funded account, get 12 Free Modules & start on WhatsApp in 1 tap.",
  bigHeadline: "Choose the Right Funded Account & Get Funded With Confidence",
  bigSubcopy:
    "Don't guess alone. Pick your goal below to unlock our 12-Module Starter Course and get clear, honest help choosing and passing your funded account on WhatsApp.",
  expandLabel: "See what is inside",
  ctaLabel: "Choose Funded Account & Get Funded",
  trustNote: "Instant WhatsApp access · 12 Free Starter Modules · Direct mentor help",
  imageSrc: YELLOW_HD_POSTER_IMG,
  imageAlt: "Choose your funded account and get funded with 12 free modules",
  tiles: [
    {
      code: "STEP 01",
      title: "Choose Funded Account",
      detail: "Pick the cleanest funded account with simple, fair rules",
    },
    {
      code: "STEP 02",
      title: "12 Free Starter Modules",
      detail: "Watch clear step-by-step lessons before placing trade one",
    },
    {
      code: "STEP 03",
      title: "Simple Passing Plan",
      detail: "Follow calm, repeatable rules designed to get you funded",
    },
    {
      code: "STEP 04",
      title: "Live Mentor Support",
      detail: "Ask questions directly on WhatsApp & weekday live sessions",
    },
  ],
  quickChips: [
    {
      label: "Choose Funded Account",
      sublabel: "Pick the best fit",
      intentTag: "qual-choose-funded",
      message:
        "Hi MARKOS Desk, I want help choosing the best funded account for me and getting your 12-Module Starter Course before I start.",
    },
    {
      label: "Get Funded Faster",
      sublabel: "Step-by-step plan",
      intentTag: "qual-get-funded",
      message:
        "Hi MARKOS Desk, I want to get funded cleanly. Please send me the 12-Module Starter Course and step-by-step funded guidance.",
    },
    {
      label: "Join Live Course",
      sublabel: "12 modules + live",
      intentTag: "qual-join-course",
      message:
        "Hi MARKOS Desk, I want to join your structured trading course and claim the 12-Module Starter Course on WhatsApp.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, I want to choose the right funded account, get the 12-Module Starter Course, and get funded cleanly.",
};

export function resolvePagePopupContext(pathname: string): PagePopupContext {
  const path = (pathname || "/").toLowerCase();

  // 1. Trading Bots, Algo, AI, Claude/Codex APIs, Indicators & Bot Engineering Services
  if (
    path === "/indicators" ||
    path.startsWith("/services/ai-trading-bot") ||
    path.startsWith("/services/claude-codex-broker-api-bot") ||
    path.startsWith("/services/indian-stock-market-trading-bot") ||
    path.startsWith("/services/mt5-and-deriv-trading-bot") ||
    path.startsWith("/services/crypto-dex-and-telegram-trading-bot") ||
    path.startsWith("/services/hft-and-low-latency") ||
    /(?:trading-bot|algo-trading|ai-trading-desk|ai-trading-team|self-healing-ai|tradingview-24-7|no-vps|quant-repos|claude|codex|chatgpt|gemini|github-repos|grok-bots|quant-trading|1989-ideas|automated-trading-bots)/.test(
      path,
    )
  ) {
    return TRADING_BOT_CONTEXT;
  }

  // 2. Forex Courses, 60-Day Roadmap & Paid Training Pages
  if (
    path.startsWith("/trading-education") ||
    /(?:forex-trading-course|60-day-roadmap|60-day-plan|10-trading-skills|beginners-full-course|mentor-courses)/.test(
      path,
    )
  ) {
    return FOREX_COURSES_CONTEXT;
  }

  // 3. Price Action, Trading Terms, 4 Sessions/Killzones, 5AM CRT, MSNR, Liquidity & Study Guides
  if (
    /(?:trading-terms|killzones|5am-crt|msnr|6-level-liquidity|daily-bias|fakeouts|candlestick|one-candle-real-move|liquidity-trap|explained-like-12-15)/.test(
      path,
    )
  ) {
    return STUDY_MORE_CONTEXT;
  }

  // 4. Services Master Hub
  if (path === "/services") {
    return SERVICES_HUB_CONTEXT;
  }

  // 4b. Paid Prop Firms $100K-$200K & Funded Scaling Coaching
  if (
    path.startsWith("/services/funded-account-100k-200k") ||
    path.includes("paid-prop-firms")
  ) {
    return FUNDED_COURSE_CONTEXT;
  }

  // 5. Payout, Tax, Legal, Broker Comparison & Bank-Freeze Defense Pages
  if (
    path.startsWith("/services/regulated-forex-broker-ecn") ||
    /(?:payout|tax|itr-filing|legal-india|safest-prop-firms|kaise-buy-kare|funded-account-brokers|delta-exchange|sebi-realtime-risk)/.test(
      path,
    )
  ) {
    return PAYOUT_LEGAL_CONTEXT;
  }

  // 6. Order Flow, Volume Profile, Forex Fundamentals, Gold (XAUUSD), NASDAQ & Forex Basics Pages
  if (
    path.startsWith("/services/forex-fundamentals-macro") ||
    /(?:volume-profile|lvn-vs-fvg|xauusd|nasdaq|forex-basics|best-forex-pairs|forex-fundamentals)/.test(
      path,
    )
  ) {
    return ORDER_FLOW_CONTEXT;
  }

  // 7. Regional Hubs, Mentors & Communities
  if (
    path.startsWith("/kerala") ||
    path.startsWith("/india") ||
    path.startsWith("/gcc") ||
    path.startsWith("/abroad") ||
    path.startsWith("/trading-community") ||
    path.startsWith("/services/live-trading-mentor") ||
    path.startsWith("/services/global-trading-mentor") ||
    path.startsWith("/services/trading-community") ||
    /(?:mentor|community|malayalam|kannada|google-meet)/.test(path)
  ) {
    return MENTOR_COMMUNITY_CONTEXT;
  }

  // 8. Funded Account Passing, Strategy Wealth Math, Guides, Homepage & General Routes
  return FUNDED_COURSE_CONTEXT;
}

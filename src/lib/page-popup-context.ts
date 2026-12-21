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

export type PagePopupContext = {
  vertical: PopupVertical;
  eyebrow: string;
  velvetRopeNote: string;
  shortTitle: string;
  shortSubtitle: string;
  bigHeadline: string;
  bigSubcopy: string;
  expandLabel: string;
  ctaLabel: string;
  bleedValveLabel: string;
  trustNote: string;
  imageSrc: string;
  imageAlt: string;
  tiles: readonly [PopupCardTile, PopupCardTile, PopupCardTile, PopupCardTile];
  quickChips: readonly [PopupQuickChip, PopupQuickChip, PopupQuickChip];
  defaultMessage: string;
};

const PREFUNDED_POSTER_IMG = "/images/popups/prefunded-12-module-shield-poster.jpg";

const FOREX_COURSES_CONTEXT: PagePopupContext = {
  vertical: "forex-courses",
  eyebrow: "PRE-FUNDED 12-MODULE COURSE · 60-DAY ROADMAP",
  velvetRopeNote: "NO FREE FUNDED ACCOUNTS · FOR SERIOUS COURSE & $10K+ BUYERS",
  shortTitle: "Finish 12 Free Modules Before Paying ₹50K+ for a Course",
  shortSubtitle:
    "Get our Free 12-Module Pre-Funded Course + 60-Day Forex Roadmap & $100 (~₹8,500) Live Desk details.",
  bigHeadline: "Don't Pay ₹25K-₹80K for Theory Before Trying Our 12-Module Syllabus",
  bigSubcopy:
    "Built for self-funded beginners, Bangalore IT professionals, and Kerala/GCC Malayalis preparing for $10K-$100K funded accounts. Start with our Free 12-Module Pre-Funded Course, then join weekday 6:30 PM IST Google Meet live reviews.",
  expandLabel: "Open 12-module & course comparison",
  ctaLabel: "Unlock 12 Free Modules + Course Plan",
  bleedValveLabel: "Just researching / not enrolling yet? Keep reading",
  trustNote:
    "Zero buy/sell signals · Self-funded learners only · English, Malayalam, Tamil, Telugu, Kannada & Hindi",
  imageSrc: PREFUNDED_POSTER_IMG,
  imageAlt:
    "Before your $10K+ funded account: stop burning challenge fees, finish MARKOS 12 free modules first",
  tiles: [
    {
      code: "FREE 12 MODULES",
      title: "Pre-Funded Starter Pack",
      detail: "Candlesticks, MT5/TV setup, 0.5% risk math & prop rules before paying a firm",
    },
    {
      code: "60-DAY ROADMAP",
      title: "Day 1 to $10K+ Ready",
      detail: "4-phase mechanical drills with 50-trade backtest & 15-day drawdown gates",
    },
    {
      code: "LIVE DESK",
      title: "Mon-Fri 6:30 PM IST",
      detail: "$100 (~₹8,500) Founding Pass vs ₹20K-₹80K classroom/recorded courses",
    },
    {
      code: "INDIA & GCC GEO",
      title: "Bangalore, Kerala & UAE",
      detail: "After-office London-NY overlap in clear English & bilingual Malayalam",
    },
  ],
  quickChips: [
    {
      label: "Forex Course + 60-Day",
      sublabel: "$100 Pass / ₹8.5K",
      intentTag: "qual-course-60day",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TRACK: FOREX COURSE + 60-DAY ROADMAP] Confirmed: I am a serious learner (not requesting free accounts or signals). Please send the Free 12-Module Pre-Funded Course + $100 live weekday class schedule.",
    },
    {
      label: "$10K-$25K Funded Prep",
      sublabel: "₹8.5K-₹17K eval",
      intentTag: "qual-course-10k-25k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $10K-$25K FUNDED PREP] Confirmed: I am funding my own $10K-$25K evaluation and want to complete the Free 12-Module Pre-Funded Course first.",
    },
    {
      label: "Bangalore / Malayalam Desk",
      sublabel: "6:30 PM IST live",
      intentTag: "qual-course-geo",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | GEO: BANGALORE / KERALA / GCC COURSE] Please share the Free 12-Module Pre-Funded Syllabus and live weekday Google Meet timings in English / Malayalam.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, [QUALIFIED REQUEST | FOREX COURSE + 12 FREE PRE-FUNDED MODULES] Confirmed: I am preparing to enroll or fund my own $10K+ evaluation (not asking for a free funded account). Please share the syllabus.",
};

const STUDY_MORE_CONTEXT: PagePopupContext = {
  vertical: "study-more",
  eyebrow: "FREE 12-MODULE PRE-FUNDED COURSE · $10K+ PREP",
  velvetRopeNote: "NO FREE FUNDED ACCOUNTS · SELF-FUNDED $10K-$100K TRADERS",
  shortTitle: "Want to Study More? Finish 12 Free Modules First",
  shortSubtitle:
    "Don't burn ₹8,500-₹45,000+ on a $10K-$100K evaluation before mastering 6-level liquidity, 5AM CRT & 0.5% risk.",
  bigHeadline: "Want to Study More? Complete Our 12 Free Modules Before Buying $10K+",
  bigSubcopy:
    "78% of traders blow their $10K-$100K funded account on daily drawdown in Week 1. Unlock our Free 12-Module Pre-Funded Course and verify your broker rules with our weekday live London-NY desk first.",
  expandLabel: "Open 12-module study grid",
  ctaLabel: "Want to Study More? Contact Us",
  bleedValveLabel: "Just researching / not buying an eval yet? Keep reading",
  trustNote:
    "Self-funded evaluation buyers & serious students only · Zero signals · EN / ML / TA / TE / KN / HI",
  imageSrc: PREFUNDED_POSTER_IMG,
  imageAlt:
    "Before your $10K+ funded account: stop burning challenge fees, finish MARKOS 12 free modules first",
  tiles: [
    {
      code: "MOD 01-03",
      title: "Terms, Charts & Killzones",
      detail: "Candlesticks, S&R, R:R math, IST/Dubai killzones & clean MT5/TV setup",
    },
    {
      code: "MOD 04-06",
      title: "6-Level Liquidity & 5AM CRT",
      detail: "PMH/PWH/PDH sweeps, MSNR models, FVG+OB & the 4-rule anti-fakeout filter",
    },
    {
      code: "MOD 07-09",
      title: "$10K-$100K Drawdown Shield",
      detail: "0.5% lot-size math, CPI/NFP news locks & hidden consistency rule checks",
    },
    {
      code: "MOD 10-12",
      title: "Broker Prices & e-FIRA Payouts",
      detail: "Verified India/GCC $10K-$100K fees, Riseworks wires & bank-freeze defense",
    },
  ],
  quickChips: [
    {
      label: "$10K Funded Prep",
      sublabel: "~₹8.5K / $100 fee",
      intentTag: "study-qual-10k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $10K FUNDED (~₹8.5K Fee)] Confirmed: I am funding my own $10K account and want the Free 12-Module Pre-Funded Course + 5AM CRT / liquidity study guide first.",
    },
    {
      label: "$25K-$100K+ Prep",
      sublabel: "₹14K-₹45K+ fee",
      intentTag: "study-qual-25k-100k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $25K-$100K FUNDED] Confirmed: I am preparing for a $25K-$100K funded account. Send the Free 12-Module Pre-Funded Course + live desk timings.",
    },
    {
      label: "Forex Course + 60-Day",
      sublabel: "Structured study",
      intentTag: "study-qual-course",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TRACK: FOREX COURSE + 60-DAY ROADMAP] I want to study more seriously. Please share the Free 12-Module Pre-Funded Course and $100 Founding Pass details.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, [QUALIFIED REQUEST | STUDY MORE + 12 FREE MODULES] Confirmed: I am preparing to fund my own $10K+ evaluation or enroll in structured training. Please send the Free 12-Module Pre-Funded Course.",
};

const TRADING_BOT_CONTEXT: PagePopupContext = {
  vertical: "trading-bots",
  eyebrow: "CUSTOM TRADING BOT DESK · 100% SOURCE CODE",
  velvetRopeNote: "WHITE-BOX CLIENT ENGINEERING · NO FREE / SCAM PASSING BOTS",
  shortTitle: "Need a Custom Trading Bot Built Cleanly?",
  shortSubtitle:
    "Contact us for MT5, TradingView, Python, NSE (SEBI 2026), Crypto & AI bot specs and transparent quotes.",
  bigHeadline: "Build Your White-Box Trading Bot With MARKOS Engineering",
  bigSubcopy:
    "Skip black-box scams and banned HFT passers. Get full GitHub source-code ownership, deterministic daily drawdown kill-switches for $10K-$100K accounts, and slippage-tested execution across India, GCC, UK, AU, CA & Singapore.",
  expandLabel: "Open full bot specs & pricing",
  ctaLabel: "Contact Us for Trading Bot Details",
  bleedValveLabel: "Just researching / not commissioning a bot yet? Keep reading",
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
      sublabel: "Custom build",
      intentTag: "bot-mt5-prop",
      message:
        "Hi MARKOS Engineering Desk, [BOT QUOTE | MT5 / PROP RISK GUARD EA] Please share transparent pricing & timeline for a custom personal-device MT5 Risk Guard EA.",
    },
    {
      label: "India Stock Bot (SEBI 2026)",
      sublabel: "Static-IP <=10 OPS",
      intentTag: "bot-india-sebi",
      message:
        "Hi MARKOS Engineering Desk, [BOT QUOTE | INDIA NSE/MCX SEBI 2026] Please share details & pricing for a SEBI April-2026 compliant Zerodha/Fyers/Upstox trading bot.",
    },
    {
      label: "Crypto / DEX / AI Webhook",
      sublabel: "Full source IP",
      intentTag: "bot-crypto-ai",
      message:
        "Hi MARKOS Engineering Desk, [BOT QUOTE | CRYPTO / AI WEBHOOK BOT] Please share specs, timeline & pricing for a custom white-box TradingView / Crypto / Telegram bot.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Engineering Desk, [QUALIFIED BOT INQUIRY] I am interested in your Custom White-Box Trading Bot Development service (100% source-code ownership). Please share scope & pricing.",
};

const SERVICES_HUB_CONTEXT: PagePopupContext = {
  vertical: "services-hub",
  eyebrow: "MARKOS GLOBAL SERVICES · $10K-$100K BUYERS",
  velvetRopeNote: "NO FREE FUNDED ACCOUNTS · DIRECT PAID COACHING & BOT DESK",
  shortTitle: "Pick the Right Plan for Your $10K+ Account or Bot",
  shortSubtitle:
    "Get transparent pricing for funded coaching, custom white-box bots, or live mentorship + Free 12-Module prep.",
  bigHeadline: "Tell Our Desk Your Capital Tier or Project for an Exact Plan",
  bigSubcopy:
    "Whether you are preparing to buy a $10K-$100K funded account (and want our Free 12-Module Pre-Funded Course first), commissioning a custom trading bot, or enrolling in weekday mentorship across India, GCC, UK, AU, CA, or SG, our team replies directly.",
  expandLabel: "Compare all 4 service tracks",
  ctaLabel: "Contact MARKOS Services Desk",
  bleedValveLabel: "Just browsing services? Keep reading",
  trustNote:
    "Direct desk response · Local INR / AED / GBP / AUD / CAD / SGD pricing · Zero sales spam",
  imageSrc: PREFUNDED_POSTER_IMG,
  imageAlt:
    "Before your $10K+ funded account: stop burning challenge fees, finish MARKOS 12 free modules first",
  tiles: [
    {
      code: "TRACK 01",
      title: "$10K-$100K Passing Coaching",
      detail: "FTMO, BrightFunded, FundingPips & Topstep personal-device coaching",
    },
    {
      code: "TRACK 02",
      title: "Custom AI & Algo Bots",
      detail: "MT5, TradingView, NSE SEBI 2026, Crypto, DEX & Telegram source code",
    },
    {
      code: "TRACK 03",
      title: "Live Forex Course & Mentors",
      detail: "$100 Founding Pass weekday Google Meet rooms & 60-day roadmap",
    },
    {
      code: "TRACK 04",
      title: "Free 12-Module Prep Pack",
      detail: "Pre-funded risk & broker checklist before paying an evaluation fee",
    },
  ],
  quickChips: [
    {
      label: "$10K-$100K Passing Plan",
      sublabel: "+ 12 Free Modules",
      intentTag: "services-funded-pass",
      message:
        "Hi MARKOS Services Desk, [QUALIFIED REQUEST | $10K-$100K FUNDED COACHING] Confirmed: I am funding my own evaluation. Send the Free 12-Module Pre-Funded Course & personal-device coaching details.",
    },
    {
      label: "Custom Trading Bot Quote",
      sublabel: "100% source code",
      intentTag: "services-bot-quote",
      message:
        "Hi MARKOS Services Desk, [BOT QUOTE] Please send details & pricing for custom white-box trading bot development.",
    },
    {
      label: "Live Forex Course ($100)",
      sublabel: "60-Day Roadmap",
      intentTag: "services-mentor-comm",
      message:
        "Hi MARKOS Services Desk, [COURSE INQUIRY] I want weekday Live Forex Mentorship ($100 Founding Pass) & the 60-Day Roadmap for my timezone.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Services Desk, [QUALIFIED SERVICES INQUIRY] I am exploring markos.in/services for funded coaching, live course enrollment, or custom bot pricing.",
};

const ORDER_FLOW_CONTEXT: PagePopupContext = {
  vertical: "order-flow",
  eyebrow: "LIVE ORDER-FLOW DESK · RAHUL RAJA",
  velvetRopeNote: "NO FREE FUNDED ACCOUNTS · BUILT FOR $10K-$100K TRADERS",
  shortTitle: "Trade XAUUSD, NASDAQ & LVNs Live Before Buying $10K+",
  shortSubtitle:
    "Complete our Free 12-Module Pre-Funded Course and watch weekday LVN, 15m ORB & 0.5% risk execution live.",
  bigHeadline: "Stop Guessing Patterns: Confirm Heavy Volume & Liquidity Live",
  bigSubcopy:
    "Before risking ₹8,500-₹45,000+ on a $10K-$100K funded account, finish MARKOS's Free 12-Module Pre-Funded Course and watch Rahul Raja map live Low-Volume Nodes (LVNs), CVD absorption, and 0.5% Gold/MNQ lot sizing on weekday Google Meet.",
  expandLabel: "Preview live order-flow desk",
  ctaLabel: "Unlock 12 Free Modules + Live Desk",
  bleedValveLabel: "Just reading the strategy? Keep scrolling",
  trustNote:
    "Mon-Fri 6:30 PM IST / 5:00 PM Dubai GST · Self-funded traders only · Zero paid signals",
  imageSrc:
    "/images/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027.jpg",
  imageAlt:
    "Rahul Raja live order-flow, Volume Profile LVN and liquidity trading desk",
  tiles: [
    {
      code: "ORDER FLOW",
      title: "LVNs, CVD & Footprint",
      detail: "Separate real low-volume valleys from trapped retail FVG zones",
    },
    {
      code: "SETUP MATH",
      title: "15m ORB + Exact Fibs",
      detail: "50%, 61.8%, 70.5% & 78.6% confluence on Gold & NASDAQ",
    },
    {
      code: "RISK SHIELD",
      title: "$10K-$100K 0.5% Sizing",
      detail: "2-loss daily cutoff built to pass static drawdown evaluations",
    },
    {
      code: "PRE-FUNDED",
      title: "12 Free Prep Modules",
      detail: "Complete Modules 01-12 before paying your next challenge fee",
    },
  ],
  quickChips: [
    {
      label: "$10K-$25K Order-Flow Prep",
      sublabel: "₹8.5K-₹17K eval",
      intentTag: "orderflow-qual-10k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | ORDER FLOW + $10K-$25K PREP] Confirmed: funding my own evaluation. Send the Free 12-Module Pre-Funded Course & Rahul Raja's LVN checklist.",
    },
    {
      label: "$50K-$100K MNQ / Gold",
      sublabel: "₹22K-₹45K+ eval",
      intentTag: "orderflow-qual-50k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | ORDER FLOW + $50K-$100K] I am preparing for a $50K-$100K XAUUSD/MNQ account and want live weekday Google Meet order-flow details.",
    },
    {
      label: "Forex Course + Live Room",
      sublabel: "$100 Founding Pass",
      intentTag: "orderflow-qual-course",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | LIVE MENTORSHIP COURSE] Share your $100 Founding Pass weekday Google Meet timings & Free 12-Module Pre-Funded Syllabus.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, [QUALIFIED ORDER-FLOW REQUEST] Confirmed: preparing my own funded account / training. Please send the Free 12-Module Pre-Funded Course & live Google Meet schedule.",
};

const MENTOR_COMMUNITY_CONTEXT: PagePopupContext = {
  vertical: "mentor-community",
  eyebrow: "LIVE REGIONAL COURSE & DESK · INDIA, BANGALORE, KERALA & GCC",
  velvetRopeNote: "NO SIGNALS · NO FREE ACCOUNTS · FOR SERIOUS LEARNERS & $10K+ BUYERS",
  shortTitle: "Join Your Regional Live Forex Course & Mentor Desk",
  shortSubtitle:
    "Start with our Free 12-Module Pre-Funded Course, then attend 6:30 PM IST / 5:00 PM Dubai live weekday sessions.",
  bigHeadline: "Trade Alongside Disciplined Peers in Your Exact Timezone",
  bigSubcopy:
    "Skip ₹25K-₹80K classroom theory and anonymous Telegram signal rooms. Claim the Free 12-Module Pre-Funded Course before taking a $10K-$100K account, and verify our $100 Founding Pass weekday Google Meet desk across India, Bangalore, Kerala, GCC & global hubs.",
  expandLabel: "View regional desk & schedule",
  ctaLabel: "Unlock 12 Free Modules + Regional Desk",
  bleedValveLabel: "Just exploring our regional hub? Keep reading",
  trustNote:
    "IST · GST · GMT · AEST · EST · SGT coverage · English, Malayalam, Tamil, Telugu, Kannada & Hindi",
  imageSrc: PREFUNDED_POSTER_IMG,
  imageAlt:
    "Before your $10K+ funded account: stop burning challenge fees, finish MARKOS 12 free modules first",
  tiles: [
    {
      code: "BANGALORE & INDIA",
      title: "6:30 PM - 9:30 PM IST",
      detail: "After-work London-NY desk for Bengaluru, Mumbai, Delhi, Hyd & Chennai",
    },
    {
      code: "KERALA & MALAYALAM",
      title: "Bilingual EN / Malayalam",
      detail: "Kochi, Calicut, Malappuram, Thrissur, Trivandrum & Gulf Malayalis",
    },
    {
      code: "UAE & GLOBAL",
      title: "5 PM Dubai / UK / AU / CA",
      detail: "Swap-free GCC checks & FCA/ASIC/CIRO/MAS transparent risk audits",
    },
    {
      code: "PRE-FUNDED",
      title: "Free 12-Module Course",
      detail: "Complete all 12 prep modules before paying ₹8.5K-₹45K for a challenge",
    },
  ],
  quickChips: [
    {
      label: "Bangalore / India Course",
      sublabel: "6:30 PM IST live",
      intentTag: "geo-qual-india",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | INDIA / BANGALORE LIVE COURSE] Confirmed: serious learner (not looking for free accounts/signals). Send the Free 12-Module Pre-Funded Course + $100 Founding Pass schedule.",
    },
    {
      label: "Kerala / Malayalam / GCC",
      sublabel: "EN & Malayalam",
      intentTag: "geo-qual-kerala-gcc",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA MALAYALAM / GCC DESK] Send the Free 12-Module Pre-Funded Course + evening IST/Dubai Malayalam live class details.",
    },
    {
      label: "$10K-$100K Funded Prep",
      sublabel: "Self-funded buyer",
      intentTag: "geo-qual-funded",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K FUNDED PREP] I am preparing to fund my own $10K-$100K account and want your Free 12-Module Course + broker/rule sanity check first.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, [QUALIFIED REGIONAL INQUIRY] Confirmed: I am preparing for structured training or a self-funded $10K+ evaluation. Share the Free 12-Module Course & regional timings.",
};

const PAYOUT_LEGAL_CONTEXT: PagePopupContext = {
  vertical: "payout-legal",
  eyebrow: "INDIA & GCC $10K-$100K PAYOUT & BROKER DOUBTS",
  velvetRopeNote: "NO FREE ACCOUNTS · FOR SELF-FUNDED $10K-$100K BUYERS",
  shortTitle: "Clear Every $10K+ Broker, Tax & Payout Doubt First",
  shortSubtitle:
    "Avoid P2P bank freezes & hidden rules: get our India Riseworks/e-FIRA checklist + Free 12-Module Pre-Funded Course.",
  bigHeadline: "Protect Your ₹8,500-₹45,000+ Fee & Bank Account Before Checkout",
  bigSubcopy:
    "Most payout rejections and Indian bank freezes happen from preventable KYC/consistency mistakes or risky USDT P2P transfers. Verify $10K-$100K broker prices, Riseworks e-FIRA rails, and finish our Free 12-Module Pre-Funded Course before paying any firm.",
  expandLabel: "Open full payout & price checklist",
  ctaLabel: "Verify $10K+ Broker & Payout Rules",
  bleedValveLabel: "Just checking legal/tax rules? Keep reading",
  trustNote:
    "Self-funded evaluation buyers only · Riseworks & e-FIRA clarity · Resident India vs GCC NRI",
  imageSrc: PREFUNDED_POSTER_IMG,
  imageAlt:
    "Before your $10K+ funded account: stop burning challenge fees, finish MARKOS 12 free modules first",
  tiles: [
    {
      code: "NO FREEZE",
      title: "Riseworks & e-FIRA Rails",
      detail: "Why AD bank wires beat BNSS Sec 106 USDT P2P account freezes",
    },
    {
      code: "TRUE COST",
      title: "$10K-$100K INR Prices",
      detail: "Real checkout totals incl. 1.5%-3.5% Indian card FX markup",
    },
    {
      code: "KYC & TAX",
      title: "ITR-3 vs 30% VDA Trap",
      detail: "Clean CA documentation, ₹12L New Regime rebate & static rules",
    },
    {
      code: "PRE-FUNDED",
      title: "12 Free Prep Modules",
      detail: "Modules 01-12 covering broker vetting, 0.5% risk & first payout",
    },
  ],
  quickChips: [
    {
      label: "Verify $10K-$25K Broker",
      sublabel: "₹8.5K-₹17K budget",
      intentTag: "payout-qual-10k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$25K BROKER & PAYOUT CHECK] Confirmed: I am funding my own $10K-$25K account. Please verify safe India payout rails & send the Free 12-Module Pre-Funded Course.",
    },
    {
      label: "Verify $50K-$100K Setup",
      sublabel: "₹22K-₹45K+ budget",
      intentTag: "payout-qual-100k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | $50K-$100K PAYOUT & TAX CHECK] Before I purchase a $50K-$100K funded account, please share your Riseworks/e-FIRA checklist & Free 12-Module Course.",
    },
    {
      label: "UAE / GCC NRI Setup",
      sublabel: "AED/USD clean rail",
      intentTag: "payout-qual-gcc",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | GCC NRI $10K+ SETUP] I am based in UAE/GCC looking for verified swap-free $10K-$100K funded broker checks & the Free 12-Module Course.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, [QUALIFIED BROKER/PAYOUT INQUIRY] Confirmed: preparing to buy my own $10K-$100K funded account. Please share your safe India/GCC payout checklist + Free 12-Module Pre-Funded Course.",
};

const FUNDED_COURSE_CONTEXT: PagePopupContext = {
  vertical: "funded-passing",
  eyebrow: "PRE-EVALUATION SHIELD · FOR $10K-$100K BUYERS",
  velvetRopeNote: "NO FREE FUNDED ACCOUNTS · NO SIGNALS · SELF-FUNDED BUYERS ONLY",
  shortTitle: "Don't Burn ₹8,500-₹45,000+ on a $10K+ Evaluation",
  shortSubtitle:
    "78% blow daily drawdown in Week 1. Finish MARKOS's 12 Free Pre-Funded Modules BEFORE paying a prop-firm fee.",
  bigHeadline: "Before Buying a $10K-$100K Funded Account: Finish These 12 Free Modules",
  bigSubcopy:
    "Built ONLY for serious traders investing ₹8,500-₹45,000+ ($100-$540) in a $10K-$100K evaluation or structured forex course. Master 0.5% risk sizing, hidden CPI/consistency rules, and clean Riseworks e-FIRA payouts before risking your evaluation fee.",
  expandLabel: "Preview all 12 pre-funded modules",
  ctaLabel: "Unlock 12 Free Pre-Funded Modules",
  bleedValveLabel: "Not funding an account yet? Keep reading on page",
  trustNote:
    "Self-funded $10K-$100K challenge buyers & course students only · Zero free accounts or signals",
  imageSrc: PREFUNDED_POSTER_IMG,
  imageAlt:
    "Before your $10K+ funded account: stop burning challenge fees, finish MARKOS 12 free modules first",
  tiles: [
    {
      code: "MOD 01-03",
      title: "Broker Audit, MT5 & TV",
      detail: "India/GCC broker comparison, USD/INR fee check & clean setup",
    },
    {
      code: "MOD 04-06",
      title: "1-Setup Liquidity Strategy",
      detail: "EURUSD, XAUUSD & MNQ high-probability London-NY structure",
    },
    {
      code: "MOD 07-09",
      title: "$10K-$100K Drawdown Math",
      detail: "0.5% lot calculator, 2-loss cutoff & hidden consistency rules",
    },
    {
      code: "MOD 10-12",
      title: "Passing & e-FIRA Payout",
      detail: "Phase 1 -> Phase 2 -> Riseworks wire & ITR-3 compliance",
    },
  ],
  quickChips: [
    {
      label: "$10K Funded",
      sublabel: "~₹8.5K / $100 fee",
      intentTag: "qual-funded-10k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $10K FUNDED EVAL (~₹8.5K / $100 Fee)] Confirmed: I am funding my own evaluation (not requesting a free funded account or signals). Please send the Free 12-Module Pre-Funded Course + 0.5% Risk Sheet.",
    },
    {
      label: "$25K-$100K+",
      sublabel: "₹14K-₹45K+ fee",
      intentTag: "qual-funded-25k-100k",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $25K-$100K FUNDED EVAL (₹14K-₹45K+ Fee)] Confirmed: I am funding my own evaluation (not requesting a free funded account). Please send the Free 12-Module Pre-Funded Course + static-drawdown broker audit.",
    },
    {
      label: "Course + 60-Day",
      sublabel: "Structured track",
      intentTag: "qual-course-roadmap",
      message:
        "Hi MARKOS Desk, [QUALIFIED REQUEST | TRACK: FOREX COURSE + 60-DAY ROADMAP] Confirmed: I am a serious learner ready for structured training. Please send the Free 12-Module Pre-Funded Course + $100 Founding Pass live desk timings.",
    },
  ],
  defaultMessage:
    "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ PRE-FUNDED 12 MODULES] Confirmed: I am preparing to fund my own $10K-$100K evaluation or join structured training (not requesting a free funded account). Please share the 12 Free Modules.",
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

  // 2. Forex Courses, 60-Day Roadmap & Paid Training Pages
  if (
    path.startsWith("/trading-education") ||
    /(?:forex-trading-course|60-day-roadmap|beginners-full-course|mentor-courses)/.test(
      path,
    )
  ) {
    return FOREX_COURSES_CONTEXT;
  }

  // 3. Price Action, Trading Terms, 4 Sessions/Killzones, 5AM CRT, MSNR, Liquidity & Study Guides
  if (
    /(?:trading-terms|killzones|5am-crt|msnr|6-level-liquidity|daily-bias|fakeouts|candlestick)/.test(
      path,
    )
  ) {
    return STUDY_MORE_CONTEXT;
  }

  // 4. Services Master Hub
  if (path === "/services") {
    return SERVICES_HUB_CONTEXT;
  }

  // 5. Payout, Tax, Legal, Broker Comparison & Bank-Freeze Defense Pages
  if (
    /(?:payout|tax|itr-filing|legal-india|safest-prop-firms|kaise-buy-kare|funded-account-brokers)/.test(
      path,
    )
  ) {
    return PAYOUT_LEGAL_CONTEXT;
  }

  // 6. Order Flow, Volume Profile, Gold (XAUUSD), NASDAQ & Forex Basics Pages
  if (
    /(?:volume-profile|lvn-vs-fvg|xauusd|nasdaq|forex-basics|best-forex-pairs)/.test(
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

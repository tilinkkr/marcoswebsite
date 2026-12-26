import type { InstrumentKey } from "@/components/insights/FundedRiskCalculator";

export type LeadQualificationChip = {
  label: string;
  intentTag: string;
  draftPreview: string;
  message: string;
};

export type BlogLeadBrief = {
  id: string;
  kicker: string;
  headline: string;
  proof: string;
  chips: readonly LeadQualificationChip[];
  primaryCtaLabel: string;
  defaultMessage: string;
  placeholder: string;
  showBrightFundedPartner: boolean;
  calculatorPreset: {
    account: 5000 | 10000 | 25000 | 50000 | 100000;
    instrument: InstrumentKey;
  };
};

const EXACT_BRIEF_BY_SLUG: Readonly<Record<string, BlogLeadBrief>> = {
  "i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027": {
    id: "xauusd-gold-cheat-sheet-2027",
    kicker: "XAUUSD GOLD EXECUTION DESK · 2027",
    headline: "Get Our 2027 XAUUSD Gold Sheet and Risk Plan",
    proof:
      "Gold averages $103 Daily ATR in late 2026. Lock 0.5% ATR-scaled lot math, 5-step levels & clean prop rules before trading XAUUSD live.",
    chips: [
      {
        label: "Get XAUUSD $103 ATR Sizing Sheet",
        intentTag: "xauusd-atr-sizing-2027",
        draftPreview: "Getting 2027 XAUUSD lot-size table for $10K-$100K funded accounts",
        message:
          "Hi MARKOS Desk, I read your I Only Trade XAUUSD 2027 guide. Please share the $103 ATR lot-sizing sheet and 12 Free Pre-Funded Modules.",
      },
      {
        label: "Pick Best Prop Firm for Gold",
        intentTag: "xauusd-best-prop-firm",
        draftPreview: "Comparing cleanest XAUUSD spreads & static drawdown firms",
        message:
          "Hi MARKOS Desk, I want to focus strictly on XAUUSD and need a 60-second audit of the cleanest static prop firm for Gold from my country.",
      },
      {
        label: "Watch Live Gold Desk (6:30 PM IST)",
        intentTag: "xauusd-live-google-meet",
        draftPreview: "Joining weekday London-NY Google Meet live XAUUSD reviews",
        message:
          "Hi MARKOS Desk, I want to join your weekday live Google Meet desk for XAUUSD London-NY overlap execution and ICT/EMA reviews.",
      },
    ],
    primaryCtaLabel: "Get XAUUSD Gold Sheet on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I just read your 2027 XAUUSD Cheat Sheet and 5 Strategies guide and want the 12 Free Pre-Funded Modules plus Gold risk sizing help.",
    placeholder: "Share account size ($10K-$100K), country & session window...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 25000, instrument: "xauusd" },
  },

  "one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy": {
    id: "one-candle-4h-1h-5m-liquidity-2027",
    kicker: "4H-1H-5M LIQUIDITY DESK · 2027",
    headline: "Master the One Candle Move and 4H-1H-5M System",
    proof:
      "Stop getting wicked out before expansion. Walk through real sweep-and-reclaim charts live on Google Meet before paying for an evaluation.",
    chips: [
      {
        label: "Get 4H-1H-5M Pre-Trade Checklist",
        intentTag: "one-candle-4h-1h-5m-checklist",
        draftPreview: "Getting 5-minute daily bias & liquidity-trap filter PDF",
        message:
          "Hi MARKOS Desk, I read your One Candle & 4H-1H-5M Liquidity Trap guide. Please send the pre-trade checklist and 12 Free Pre-Funded Modules.",
      },
      {
        label: "Setup Busy 30-Min Alert Routine",
        intentTag: "busy-trader-4-step-routine",
        draftPreview: "Mapping London/NY TradingView alerts around a 9-to-5 job",
        message:
          "Hi MARKOS Desk, I work full-time and want help setting up the 4-step 30-minute daily alert routine on a clean funded account.",
      },
      {
        label: "Review My Chart Live on Meet",
        intentTag: "liquidity-trap-live-review",
        draftPreview: "Joining weekday Google Meet live structure & bias breakdowns",
        message:
          "Hi MARKOS Desk, I keep getting caught in liquidity sweeps on gold and forex. I want to join your weekday Google Meet live desk.",
      },
    ],
    primaryCtaLabel: "Get 4H-1H-5M Checklist on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I read your One Candle & 4H-1H-5M Liquidity Trap guide and want the 12 Free Pre-Funded Modules and live session timings.",
    placeholder: "Share your timezone, market (Gold/FX) & target account size...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 25000, instrument: "xauusd" },
  },

  "forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027": {
    id: "forex-basics-eli12-news-2027",
    kicker: "BEGINNER TO FUNDED BRIDGE · 2027",
    headline: "Turn Forex Basics and News Data Into Clean Trades",
    proof:
      "Start with our 12 Free Pre-Funded Video Modules covering pips, spreads, CPI/FOMC news shields & 0.5% risk before risking real fees.",
    chips: [
      {
        label: "Unlock 12 Free Starter Modules",
        intentTag: "eli12-12-free-modules",
        draftPreview: "Receiving 12 step-by-step pre-funded beginner video modules",
        message:
          "Hi MARKOS Desk, I just read your Forex Basics & ELI12 Fundamentals guide and want access to your 12 Free Pre-Funded Starter Modules.",
      },
      {
        label: "Verify Best First Funded Account",
        intentTag: "eli12-first-funded-account",
        draftPreview: "Comparing beginner-safe $5K-$10K static evaluations",
        message:
          "Hi MARKOS Desk, I am building my foundation on the 3-pair triad and want help choosing a clean $5K-$10K static funded account when ready.",
      },
      {
        label: "Join Live Weekday Beginner Desk",
        intentTag: "eli12-live-beginner-desk",
        draftPreview: "Learning CPI/NFP news shields & demo rules live on Google Meet",
        message:
          "Hi MARKOS Desk, I want to learn forex fundamentals, news filters & risk math step by step with your live weekday mentors.",
      },
    ],
    primaryCtaLabel: "Unlock 12 Free Modules on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I read your Forex Basics & ELI12 Fundamentals guide. Please share the 12 Free Pre-Funded Starter Modules and next steps.",
    placeholder: "Share country, experience level & learning goal...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "eurusd" },
  },

  "10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan": {
    id: "10-skills-2027-60-day-plan",
    kicker: "60-DAY COMPETENCY & ANTI-TILT DESK",
    headline: "Build All 10 Trading Skills With 60-Day Accountability",
    proof:
      "75%-78% of prop traders blow Daily Drawdown on tilt. Pair the 60-day blueprint with daily Google Meet accountability and 12 Free Modules.",
    chips: [
      {
        label: "Start the 60-Day Competency Plan",
        intentTag: "60-day-plan-whatsapp",
        draftPreview: "Getting the 60-day syllabus + 12 Free Pre-Funded Modules",
        message:
          "Hi MARKOS Desk, I read your 10 Trading Skills & 60-Day Forex Plan. Please send the 12 Free Pre-Funded Modules and 60-day tracker.",
      },
      {
        label: "Fix Daily Drawdown & Tilt Leaks",
        intentTag: "anti-tilt-drawdown-audit",
        draftPreview: "Auditing revenge-trading leaks & setting 0.5% / 1.5% risk locks",
        message:
          "Hi MARKOS Desk, I want to eliminate daily drawdown breaches before buying my next funded account. Can you share your anti-tilt rules?",
      },
      {
        label: "Join $100 Live Accountability Desk",
        intentTag: "60-day-live-desk-pass",
        draftPreview: "Joining weekday Google Meet execution & journal reviews",
        message:
          "Hi MARKOS Desk, I want to join the $100 Founding Pass weekday live desk so I build consistent trading habits over the next 60 days.",
      },
    ],
    primaryCtaLabel: "Start 60-Day Plan on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I read your Trading Rules at 28 vs 18 and 60-Day Plan guide and want the 12 Free Pre-Funded Modules + accountability details.",
    placeholder: "Share your biggest trading leak & target funded account...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "forex-gold-trading-guide-malayalam-kerala-2027": {
    id: "kerala-malayalam-geo-2027",
    kicker: "KERALA MALAYALAM & INDIA LIVE DESK",
    headline: "Join Kerala Malayalam Live Gold and Funded Desk",
    proof:
      "Malayalam & English weekday Google Meet sessions (6:30 PM IST), RBI/MCX/e-FIRA clarity & 12 Free Pre-Funded Modules before spending a rupee.",
    chips: [
      {
        label: "Get 12 Free Malayalam Prep Modules",
        intentTag: "kerala-ml-12-modules",
        draftPreview: "Getting 12 free pre-funded video modules with Malayalam support",
        message:
          "Hi MARKOS Desk, ഞാൻ നിങ്ങളുടെ 2027 കേരള മലയാളം ഫോറെക്സ് & ഗോൾഡ് ഗൈഡ് വായിച്ചു. 12 Free Pre-Funded Modules-ഉം ലൈവ് സെഷൻ സമയവും അയക്കാമോ?",
      },
      {
        label: "Verify India Prop Firm & e-FIRA",
        intentTag: "kerala-ml-prop-efira",
        draftPreview: "Checking cleanest static prop firm + Riseworks e-FIRA route for India",
        message:
          "Hi MARKOS Desk, എനിക്ക് ഇന്ത്യയിൽ നിന്ന് സുരക്ഷിതമായി ഒരു $10K-$100K funded account എടുക്കണം. RBI Alert List & Riseworks e-FIRA ചെക്ക് ചെയ്യാമോ?",
      },
      {
        label: "Join 6:30 PM IST Malayalam Meet",
        intentTag: "kerala-ml-live-meet",
        draftPreview: "Joining Kochi/Kozhikode/Gulf Malayali weekday Google Meet desk",
        message:
          "Hi MARKOS Desk, എനിക്ക് 6:30 PM IST മലയാളം/ഇംഗ്ലീഷ് Google Meet ലൈവ് ട്രേഡിംഗ് ഡെസ്കിൽ ചേരാൻ താല്പര്യമുണ്ട്. ഡീറ്റെയിൽസ് ഷെയർ ചെയ്യാമോ?",
      },
    ],
    primaryCtaLabel: "Message Kerala Malayalam Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, ഞാൻ നിങ്ങളുടെ 2027 കേരള മലയാളം ഫോറെക്സ് & XAUUSD ഗോൾഡ് ഗൈഡ് വായിച്ചു. 12 Free Pre-Funded Modules & live desk details അയക്കാമോ?",
    placeholder: "Share your Kerala district / Indian city & trading goal...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027": {
    id: "gcc-arabic-english-geo-2027",
    kicker: "GCC DUBAI · SAUDI · QATAR DESK",
    headline: "Verify GCC Halal Gold Rules and Evening Live Desk",
    proof:
      "After-work 5:00 PM GST / 4:00 PM AST Google Meet sessions, Sharia swap-free checks & verified GCC country prop eligibility.",
    chips: [
      {
        label: "Check UAE / Saudi / Qatar Eligibility",
        intentTag: "gcc-country-prop-check",
        draftPreview: "Auditing live GCC prop acceptance & swap-free Gold fees",
        message:
          "Hi MARKOS Desk, I am based in the GCC (UAE/Saudi/Qatar/Kuwait/Oman/Bahrain) and want a 60-second check on swap-free Gold prop firms accepting my residency.",
      },
      {
        label: "Claim 12 Free Pre-Funded Modules",
        intentTag: "gcc-12-free-modules",
        draftPreview: "Unlocking 12 free starter modules for $25K-$100K GCC buyers",
        message:
          "Hi MARKOS Desk, I read your 2027 GCC Halal Gold & Funded Guide and want the 12 Free Pre-Funded Modules before choosing an evaluation.",
      },
      {
        label: "Join 5:00 PM GST Evening Live Desk",
        intentTag: "gcc-evening-live-desk",
        draftPreview: "Joining weekday London-NY Google Meet desk after office hours",
        message:
          "Hi MARKOS Desk, I work in the GCC and want to join your 5:00 PM GST / 4:00 PM AST weekday live Google Meet XAUUSD & futures desk.",
      },
    ],
    primaryCtaLabel: "Verify GCC Funded Rules on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I am trading from the GCC and read your 2027 Arabic & English Gold/Funded guide. Please share swap-free firm checks and the 12 Free Modules.",
    placeholder: "Share your GCC country (UAE/KSA/Qatar/etc.) & target size...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "xauusd" },
  },

  "forex-gold-futures-funded-trading-usa-canada-states-provinces-2027": {
    id: "usa-canada-high-ticket-geo-2027",
    kicker: "USA & CANADA FUTURES · FOREX DESK",
    headline: "Compare USA Futures and Canada CIRO Funded Tracks",
    proof:
      "Built for US (CME MGC/MNQ, FTMO x OANDA) and Canada (CIRO/OSC/Alberta/Quebec AMF) traders targeting $50K-$150K funded capital.",
    chips: [
      {
        label: "Audit US CME Futures Prop ($50K-$150K)",
        intentTag: "usa-cme-futures-prop-audit",
        draftPreview: "Comparing Topstep, MFFU & Tradeify total cost & EOD rules",
        message:
          "Hi MARKOS Desk, I am based in the USA and read your 2027 US/Canada guide. Can we compare $50K-$150K CME futures prop rules and MGC/MNQ sizing?",
      },
      {
        label: "Check Canada / Alberta / Quebec Access",
        intentTag: "canada-ciro-amf-check",
        draftPreview: "Auditing compliant Canadian brokers, Riseworks CAD & funded rules",
        message:
          "Hi MARKOS Desk, I am in Canada (ON/BC/AB/QC) and want a quick check on compliant funded accounts, CIRO/AMF rules, and the 12 Free Modules.",
      },
      {
        label: "Join 8:00 AM EST Live NY Open Desk",
        intentTag: "us-ca-ny-open-desk",
        draftPreview: "Trading NY AM Killzone live on Google Meet with 0.5% risk",
        message:
          "Hi MARKOS Desk, I am in North America and want to join your weekday 8:00 AM-11:00 AM EST Google Meet live execution desk ($100 Founding Pass).",
      },
    ],
    primaryCtaLabel: "Compare USA & Canada Tracks on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I am based in the USA or Canada and read your 2027 Futures, Forex & Prop Tax guide. Please share your $50K-$150K comparison & 12 Free Modules.",
    placeholder: "Share your US state or Canadian province & account goal...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "free-funded-accounts-india": {
    id: "free-funded-paid-upgrade-filter",
    kicker: "PAID BUYER FILTER · ZERO FREE ACCOUNTS",
    headline: "Ready to Upgrade From Free Trials to Funded Capital",
    proof:
      "MARKOS does NOT give away free funded accounts. If you have a ₹2,500-₹50,000 budget ($29-$540) for a clean static evaluation, claim our 12 Free Pre-Funded Modules before paying.",
    chips: [
      {
        label: "Compare Clean $5K-$10K Paid Firms ($29-$95)",
        intentTag: "paid-upgrade-5k-10k",
        draftPreview: "Comparing clean static $5K-$10K funded accounts without activation traps",
        message:
          "Hi MARKOS Desk, I have a real budget ($29-$100+) for a clean static funded account (not looking for free accounts) and want your 12 Free Pre-Funded Modules + firm shortlist.",
      },
      {
        label: "Audit $25K-$100K Paid Firm Before Buying",
        intentTag: "paid-upgrade-25k-100k",
        draftPreview: "Running 60-second rule & Riseworks audit before buying $25K-$100K",
        message:
          "Hi MARKOS Desk, I am ready to purchase a $25K-$100K paid evaluation and want your drawdown, RBI Alert List & Riseworks payout audit first.",
      },
      {
        label: "Join Live Weekday Funded Execution Desk ($100)",
        intentTag: "paid-upgrade-live-desk",
        draftPreview: "Joining MARKOS weekday Google Meet live execution desk",
        message:
          "Hi MARKOS Desk, I want to join the $100 Founding Pass weekday live execution desk to pass my next paid evaluation cleanly.",
      },
    ],
    primaryCtaLabel: "Audit a Paid Funded Account on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I am ready to invest in a paid static funded account (not looking for free accounts) and want your 12 Free Pre-Funded Modules + 60-second firm audit.",
    placeholder: "Share budget ($29-$540), country & preferred market...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026": {
    id: "mffu-vs-topstep-futures-2026",
    kicker: "CME FUTURES PROP AUDIT · MFFU VS TOPSTEP",
    headline: "Compare MFFU vs Topstep Real Drawdown Cost Cleanly",
    proof:
      "Topstep ended its 100% first-$10K split after Jan 12, 2026. Verify $0-activation MFFU buffers, Topstep XFA caps & live India/UAE/US eligibility before paying.",
    chips: [
      {
        label: "Compare MFFU Rapid vs Topstep $50K-$150K",
        intentTag: "futures-mffu-vs-topstep-audit",
        draftPreview: "Auditing total cost-to-payout, $2,100 buffer & 90/10 split",
        message:
          "Hi MARKOS Desk, I read your MyFundedFutures vs Topstep 2026 audit and want a 60-second cost, buffer & country eligibility check for a $50K-$150K futures account. Country: ___.",
      },
      {
        label: "Setup TopstepX / Tradovate + MNQ Sizing",
        intentTag: "futures-topstepx-mnq-setup",
        draftPreview: "Getting 1-2 MNQ/MGC micro sizing sheet & EOD drawdown guardrails",
        message:
          "Hi MARKOS Desk, please share your $50K-$150K MNQ/MGC micro sizing sheet and TopstepX / Tradovate EOD drawdown survival rules.",
      },
      {
        label: "Join Live NY Open Futures Desk ($100 Pass)",
        intentTag: "futures-live-ny-desk",
        draftPreview: "Joining weekday London-NY Google Meet futures execution desk",
        message:
          "Hi MARKOS Desk, I want to learn futures trading with structured funding accountability on your weekday live Google Meet desk ($100 Founding Pass).",
      },
    ],
    primaryCtaLabel: "Audit MFFU vs Topstep on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I am comparing MyFundedFutures vs Topstep ($50K-$150K) and want a quick 60-second cost, buffer & country check before paying.",
    placeholder: "Share country, size ($50K/$100K/$150K) & MNQ/ES focus...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026": {
    id: "prop-transparency-hantec-rzr-2026",
    kicker: "PRE-PURCHASE TRANSPARENCY · RZR & FTMO AUDIT",
    headline: "Audit Hidden Prop Rules Before You Swipe Your Card",
    proof:
      "Check RZR Funded (formerly Hantec Trader, Oct 2026), FTMO's RBI Alert List reality, Payout Junction on-chain leaders & hidden 3-minute / consistency traps in 60 seconds.",
    chips: [
      {
        label: "Audit RZR (Hantec) vs FTMO vs FundingPips",
        intentTag: "transparency-rzr-ftmo-audit",
        draftPreview: "Comparing broker-backed RZR Funded, FTMO, The5ers & FundingPips rules",
        message:
          "Hi MARKOS Desk, I read your Prop Firm Transparency & RZR Funded (ex-Hantec) audit and want a 60-second hidden-rules & RBI/country check before buying. Country & firm: ___.",
      },
      {
        label: "Verify India Payout Proof & Riseworks Rail",
        intentTag: "transparency-india-payout-proof",
        draftPreview: "Confirming Payout Junction leaders, Riseworks SWIFT & e-FIRA trail",
        message:
          "Hi MARKOS Desk, I am in India and want to pick a prop firm with verified payout proof, zero P2P freeze risk, and clean Riseworks e-FIRA bank wires.",
      },
      {
        label: "Unlock 12 Free Pre-Funded Prep Modules",
        intentTag: "transparency-12-modules",
        draftPreview: "Completing 12 pre-funded prep modules before paying evaluation fee",
        message:
          "Hi MARKOS Desk, please share your 12 Free Pre-Funded Modules before I purchase my next $10K-$100K evaluation.",
      },
    ],
    primaryCtaLabel: "Run Free 60-Second Rule Audit",
    defaultMessage:
      "Hi MARKOS Desk, before I pay for a prop evaluation, please run a 60-second hidden-rules, transparency & payout-rail check on my target firm.",
    placeholder: "Ask about RZR Funded, FTMO India, FundingPips, The5ers...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 100000, instrument: "xauusd" },
  },

  "instant-funding-without-evaluations-fast-scaling-plans-2026": {
    id: "instant-funding-fast-scaling-2026",
    kicker: "INSTANT FUNDING MATH · $4M FAST SCALING",
    headline: "Compare Instant Funding Traps vs Clean Fast Scaling",
    proof:
      "Before paying EUR 2,999 for FTMO Instant (excluded from $2M scaling) or $444 for FundingPips Zero, compare real cost per $1K drawdown against The5ers $4M doubling & static 2-step tracks.",
    chips: [
      {
        label: "Audit Instant vs 2-Step for My Budget",
        intentTag: "instant-vs-2step-budget-audit",
        draftPreview: "Calculating cost per $1K usable drawdown across Instant & 2-Step",
        message:
          "Hi MARKOS Desk, I am deciding between Instant Funding (FTMO Instant / FundingPips Zero / FundedNext Instant) and a static 2-step or The5ers Hyper Growth scaling track. Budget & country: ___.",
      },
      {
        label: "Plan My $100K -> $4M Fast Scaling Track",
        intentTag: "instant-4m-scaling-plan",
        draftPreview: "Structuring 0.25%-0.50% risk to survive trailing locks & scale fast",
        message:
          "Hi MARKOS Desk, I want a structured scaling roadmap for $50K-$200K funded accounts (The5ers / FundedNext / BrightFunded) plus your 12 Free Pre-Funded Modules.",
      },
      {
        label: "Join Live Day-Trader Risk Accountability Desk",
        intentTag: "instant-live-daytrader-desk",
        draftPreview: "Joining weekday London-NY live execution reviews ($100 Founding Pass)",
        message:
          "Hi MARKOS Desk, I am an active day trader ready to join your weekday Google Meet live execution desk ($100 Founding Pass) to scale funded accounts cleanly.",
      },
    ],
    primaryCtaLabel: "Compare Instant vs Scaling on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I read your Instant Funding & $4M Fast Scaling audit and want a quick cost-per-$1K-drawdown check for my budget and country.",
    placeholder: "Share budget, target size ($10K-$200K) & firm shortlist...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 100000, instrument: "xauusd" },
  },

  "delta-exchange-india-xauusd-paxg-sebi-realtime-risk-brokers-2026": {
    id: "delta-exchange-india-sebi-risk-2026",
    kicker: "INDIA BROKERS & GOLD · RBI / SEBI / FIU-IND",
    headline: "Verify Legal India Gold Routes & Pre-Order Risk",
    proof:
      "Compare Delta Exchange India PAXGUSD/XAUTUSD (FIU-IND) vs SEBI MCX Gold (Dhan native pre-order F&O risk & Zerodha + Sensibull) vs offshore prop rules cleanly.",
    chips: [
      {
        label: "Compare MCX Gold vs Delta PAXG vs Prop",
        intentTag: "india-mcx-delta-prop-compare",
        draftPreview: "Choosing the cleanest legal gold & derivatives route from India",
        message:
          "Hi MARKOS Desk, I read your Delta Exchange India XAUUSD & Pre-Order Risk Brokers guide and want honest clarification comparing SEBI MCX Gold, Delta PAXGUSD, and prop evaluations.",
      },
      {
        label: "Setup 0.5% Risk Math on Gold & F&O",
        intentTag: "india-gold-risk-math",
        draftPreview: "Getting 0.5% Gold Mini / XAUUSD lot-sizing sheet & pre-trade checklist",
        message:
          "Hi MARKOS Desk, please share your 0.5% Gold position-sizing sheet and pre-trade risk checklist for Indian traders (English or Malayalam).",
      },
      {
        label: "SEBI Static-IP Algo & Live Study Desk",
        intentTag: "india-sebi-algo-study-desk",
        draftPreview: "Exploring white-box broker setup & weekday 6:30 PM IST Google Meet",
        message:
          "Hi MARKOS Desk, I trade from India and want details on your weekday 6:30 PM IST live study desk and 12 Free Starter Modules.",
      },
    ],
    primaryCtaLabel: "Clarify Legal India Routes on WhatsApp",
    defaultMessage:
      "Hi MARKOS Desk, I am trading from India and want honest clarification on legal MCX Gold / Dhan / Zerodha setups vs Delta Exchange PAXG vs prop firms.",
    placeholder: "Ask about Dhan, Zerodha, Delta PAXG, MCX Gold, or prop rules...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "paid-forex-trading-community-funded-account-buyers-guide-2026": {
    id: "paid-forex-community-buyers-2026",
    kicker: "SERIOUS FOREX COMMUNITY · PAID BUYER DESK",
    headline: "Join Our Live Funded Desk & 12 Free Modules",
    proof:
      "Built for capital-ready traders choosing a serious forex community and their first $5K-$100K funded account: zero paid signals, zero IB deposit traps, live weekday Google Meet sessions.",
    chips: [
      {
        label: "Unlock 12 Free Pre-Funded Video Modules",
        intentTag: "community-buyer-12-modules",
        draftPreview: "Getting 12 pre-funded prep lessons before buying your first challenge",
        message:
          "Hi MARKOS Desk, I am preparing to buy a paid funded account and want your 12 Free Pre-Funded Video Modules before choosing a firm. Country & planned account size: ___.",
      },
      {
        label: "Join Paid Weekday Live Community ($100 Pass)",
        intentTag: "community-buyer-founding-pass",
        draftPreview: "Joining MARKOS weekday London-NY Google Meet live trading community",
        message:
          "Hi MARKOS Desk, I am looking for a serious zero-signal forex & funded-account trading community and want details on the $100 Founding Pass + weekday session schedule.",
      },
      {
        label: "Help Me Pick My First $5K-$50K Funded Firm",
        intentTag: "community-buyer-pick-firm",
        draftPreview: "Getting 60-second static drawdown & payout rail match for my budget",
        message:
          "Hi MARKOS Desk, I have budget ready to purchase a $5K-$50K funded account and want your 60-second firm recommendation for my country and trading schedule.",
      },
    ],
    primaryCtaLabel: "Join Live Desk & Unlock 12 Modules",
    defaultMessage:
      "Hi MARKOS Desk, I am looking for a serious forex trading community to buy and pass a funded account cleanly. Please share the 12 Free Pre-Funded Modules and $100 Founding Pass details.",
    placeholder: "Share country, planned account size ($5K-$100K) & session hours...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 25000, instrument: "eurusd" },
  },

  "best-forex-broker-claude-codex-api-raw-spreads-2026": {
    id: "best-forex-broker-claude-codex-api-2026",
    kicker: "ECN BROKERS & CLAUDE/CODEX API · $11K -> $100",
    headline: "Test Our Broker-Ready AI Trading Bot for 10 Days",
    proof:
      "Funding $1,000+ at a regulated ECN broker? Compare raw spreads + official IBKR/cTrader MCP & test our deterministic bot for 10 days at $100 (full custom desk: $11,000).",
    chips: [
      {
        label: "10-Day Broker Bot Trial ($100)",
        intentTag: "broker-bot-10day-100",
        draftPreview: "Claiming 10-day bot trial ($100 vs $11,000 build) + API setup",
        message:
          "Hi MARKOS Engineering Desk, I read your Best Forex Brokers for Claude & OpenAI Codex guide and want the 10-Day Trading Bot trial ($100 vs $11,000 custom build). Country & broker: ___.",
      },
      {
        label: "Audit Regulated ECN Broker for Me",
        intentTag: "broker-ecn-audit-global",
        draftPreview: "Requesting raw-spread & swap-free broker shortlist for my country",
        message:
          "Hi MARKOS Desk, I am ready to deposit $1,000+ into a regulated ECN forex broker and want an independent raw-spread / API / swap-free shortlist. Country: ___.",
      },
      {
        label: "Wire Claude / Codex MCP to Broker",
        intentTag: "broker-claude-codex-mcp",
        draftPreview: "Setting up IBKR MCP, cTrader Remote MCP, or OANDA v20 REST",
        message:
          "Hi MARKOS Engineering Desk, I want help connecting Claude Code or OpenAI Codex CLI safely to Interactive Brokers, cTrader (Pepperstone/IC Markets), or OANDA v20.",
      },
    ],
    primaryCtaLabel: "Claim 10-Day Trading Bot ($100)",
    defaultMessage:
      "Hi MARKOS Engineering Desk, I want an ECN broker API shortlist and the 10-Day Trading Bot trial ($100 vs $11,000 full build). Country & broker: ___.",
    placeholder: "Share country (USA/UK/UAE/AU/CA/SG/DE/NRI) & broker...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "eurusd" },
  },

  "paid-prop-firms-100k-200k-scaling-funded-passing-community-2026": {
    id: "paid-prop-100k-200k-community-2026",
    kicker: "$100K-$200K FUNDED SCALING · TOS-SAFE DESK",
    headline: "Scale $100K-$200K Paid Funded Accounts With Real Coaching",
    proof:
      "Built strictly for budget-qualified funded buyers (no free accounts, no remote-login passing scams). Includes our 12 Free Pre-Funded Modules + weekday live London-NY desk.",
    chips: [
      {
        label: "Choose Best $100K-$200K Paid Firm",
        intentTag: "prop-paid-100k-200k-select",
        draftPreview: "Comparing FTMO US, The5ers, BrightFunded, Topstep & Tradeify drawdown cost",
        message:
          "Hi MARKOS Desk, I am ready to buy a paid $25K-$200K funded account and want your real-drawdown cost audit + 12 Free Pre-Funded Modules. Country & target size: ___.",
      },
      {
        label: "Join TOS-Safe Passing Community",
        intentTag: "prop-tos-passing-community",
        draftPreview: "Joining personal-device live execution desk for consistency survival",
        message:
          "Hi MARKOS Desk, I want to join your personal-device funded passing & scaling community ($100 Founding Pass) to survive consistency rules cleanly. Country: ___.",
      },
      {
        label: "Unlock 12 Free Pre-Funded Modules",
        intentTag: "prop-12-free-modules-paid",
        draftPreview: "Claiming 12 pre-funded prep modules before paying evaluation fee",
        message:
          "Hi MARKOS Desk, please send the 12 Free Pre-Funded Modules before I purchase my next $50K-$200K evaluation.",
      },
    ],
    primaryCtaLabel: "Choose Funded Account & Join Desk",
    defaultMessage:
      "Hi MARKOS Desk, I am planning a paid $25K-$200K funded account and want your Scaling Desk details + 12 Free Pre-Funded Modules.",
    placeholder: "Share country, firm (FTMO/The5ers/Topstep/Tradeify) & account size...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 100000, instrument: "xauusd" },
  },

  "how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026": {
    id: "forex-fundamentals-macro-ai-2026",
    kicker: "FOREX FUNDAMENTALS ('FUNDAS') · LIVE MACRO DESK",
    headline: "Master Forex Fundamentals, Yield Spreads & Macro Execution",
    proof:
      "Replace $150/mo terminals with TradingView sovereign yield spreads, CFTC COT & Claude/Codex macro scoring on our weekday London-NY live execution desk.",
    chips: [
      {
        label: "Get DIY Yield-Spread & Macro Pack",
        intentTag: "fundas-macro-scorecard-pack",
        draftPreview: "Claiming US02Y-DE02Y / US10Y-JP10Y scorecard + 12 starter modules",
        message:
          "Hi MARKOS Desk, I read your Forex Fundamentals guide and want the DIY TradingView Yield-Spread + COT Macro Scorecard & 12 Free Starter Modules.",
      },
      {
        label: "Join Weekday Live Macro Desk",
        intentTag: "fundas-live-macro-desk",
        draftPreview: "Joining London-NY live fundamentals & technical execution sessions",
        message:
          "Hi MARKOS Desk, I want to trade forex using fundamentals + technicals with your weekday live desk ($100 Founding Pass). Country & pairs traded: ___.",
      },
      {
        label: "Automate News Guard With AI Bot",
        intentTag: "fundas-ai-news-bot",
        draftPreview: "Pairing Claude/Codex macro parser with 10-Day $100 bot trial",
        message:
          "Hi MARKOS Engineering Desk, I want to pair Claude/Codex macro-news parsing with a deterministic bot (10-Day $100 trial vs $11,000 custom build).",
      },
    ],
    primaryCtaLabel: "Get Macro Scorecard & Live Desk",
    defaultMessage:
      "Hi MARKOS Desk, I want to trade forex using fundamentals (yield spreads, central banks & COT) and join your weekday live desk.",
    placeholder: "Share country, pairs (EURUSD/USDJPY/XAUUSD) & broker or prop firm...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "eurusd" },
  },

  "how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026": {
    id: "ai-trading-claude-vs-codex-2026",
    kicker: "CLAUDE CODE VS CODEX CLI · $11K -> $100 TRIAL",
    headline: "Try Our Risk-Guarded AI Trading Bot for 10 Days",
    proof:
      "Skip risky black-box bots and $11,000 upfront fees. Test our two-plane deterministic bot for 10 days at $100 across US, UK, UAE/GCC, AU, CA & SG rails.",
    chips: [
      {
        label: "Claim 10-Day AI Bot ($100)",
        intentTag: "codex-claude-10day-100",
        draftPreview: "Claiming 10-day bot trial ($100 discounted from $11,000 build)",
        message:
          "Hi MARKOS Engineering Desk, I read your Claude Code vs OpenAI Codex trading guide and want the 10-Day Trading Bot access at $100 (instead of $11,000 full build). Country & broker: ___.",
      },
      {
        label: "Build Custom Claude/Codex Bot",
        intentTag: "codex-claude-custom-build",
        draftPreview: "Scoping private white-box Python / Pine / MQL5 source build",
        message:
          "Hi MARKOS Engineering Desk, I want to build a private white-box trading system using Claude Code / OpenAI Codex + deterministic execution guards.",
      },
      {
        label: "Audit My Trade Journal & Strategy",
        intentTag: "codex-claude-journal-audit",
        draftPreview: "Running Monte Carlo & OOS audit on an existing strategy",
        message:
          "Hi MARKOS Desk, I want a Monte Carlo / walk-forward audit on my strategy plus details on the $100 10-Day Bot Trial.",
      },
    ],
    primaryCtaLabel: "Claim 10-Day Trading Bot ($100)",
    defaultMessage:
      "Hi MARKOS Engineering Desk, I want to claim the 10-Day Trading Bot trial at $100 (discounted from $11,000 full custom desk build).",
    placeholder: "Share region (USA/UK/GCC/AU/CA/SG), broker & target market...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "xauusd" },
  },

  "automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026": {
    id: "automated-bots-9-countries-2026",
    kicker: "GLOBAL AUTOMATED BOTS · $11,000 -> $100 TRIAL",
    headline: "Deploy a Compliant Global Trading Bot for $100",
    proof:
      "US FIFO/CME, UK 0% CGT Spread Betting, UAE/Saudi Swap-Free, Germany repealed EUR 20K cap, AU/CA/SG ready. Test our bot 10 days for $100 (full custom desk: $11,000).",
    chips: [
      {
        label: "Claim 10-Day Global Bot ($100)",
        intentTag: "global-bot-10day-100",
        draftPreview: "Starting 10-day bot trial ($100 vs $11,000 custom desk)",
        message:
          "Hi MARKOS Engineering Desk, I read your 9-Country Automated Trading Bots guide and want the 10-Day Trading Bot trial at $100 (discounted from $11,000 custom build). Country & broker: ___.",
      },
      {
        label: "UK / Germany / UAE Tax-Ready Bot",
        intentTag: "global-bot-uk-de-uae",
        draftPreview: "Setting up UK Spread Betting, German BaFin, or UAE Swap-Free bot",
        message:
          "Hi MARKOS Engineering Desk, I want the $100 10-Day Bot Trial configured for UK Spread Betting / Germany BaFin / UAE-Saudi Swap-Free compliance.",
      },
      {
        label: "US FIFO / CME Futures Bot Setup",
        intentTag: "global-bot-us-cme-fifo",
        draftPreview: "Configuring FIFO-native OANDA v20 or CME Tradovate/IBKR bot",
        message:
          "Hi MARKOS Engineering Desk, I trade from the USA/Canada and want the $100 10-Day Bot Trial for CME Futures or FIFO-compliant OANDA v20.",
      },
    ],
    primaryCtaLabel: "Claim 10-Day Trading Bot ($100)",
    defaultMessage:
      "Hi MARKOS Engineering Desk, I want to test your compliant automated trading bot for 10 days at $100 (instead of $11,000 full custom desk build).",
    placeholder: "Share country (USA/UK/UAE/Saudi/AU/CA/SG/DE/India) & platform...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "multi-agent-ai-trading-team-claude-87-accuracy-56-agents-audit-2026": {
    id: "multi-agent-ai-trading-team-2026",
    kicker: "10-DAY TRADING BOT ACCESS · $11,000 -> $100",
    headline: "Test Our Deterministic AI Trading Bot for 10 Days ($100)",
    proof:
      "Full custom multi-agent trading desk build is $11,000. Try our production bot on US (CME Futures, Alpaca, OANDA) or GCC (Dubai/Riyadh Swap-Free MT5) rails for 10 days at $100.",
    chips: [
      {
        label: "Claim 10-Day Trading Bot ($100)",
        intentTag: "bot-10day-100-multiagent",
        draftPreview: "Claiming 10-day bot trial ($100 vs $11,000 full custom desk)",
        message:
          "Hi MARKOS Engineering Desk, I read your 10-Agent AI Trading Team & 87% Claude Audit and want to claim the 10-Day Trading Bot Starter Trial ($100 instead of $11,000 full build). Region (US/UAE/Saudi/Other): ___.",
      },
      {
        label: "US Futures / Equities Bot Setup",
        intentTag: "bot-us-cme-alpaca",
        draftPreview: "Checking US CME Tradovate / Alpaca / CFTC-compliant bot access",
        message:
          "Hi MARKOS Engineering Desk, I trade from the US (CME Futures / Alpaca / OANDA) and want to test your 10-Day Trading Bot ($100 offer) with deterministic risk guards.",
      },
      {
        label: "GCC Dubai / Saudi Swap-Free Bot",
        intentTag: "bot-gcc-swapfree-desk",
        draftPreview: "Checking GCC DFSA / Swap-Free pre-rollover MT5 & TradingView bot",
        message:
          "Hi MARKOS Engineering Desk, I trade from the GCC (UAE/Saudi/Qatar) and want the 10-Day Trading Bot ($100 offer) with Sharia swap-free pre-rollover flattening.",
      },
    ],
    primaryCtaLabel: "Claim 10-Day Trading Bot ($100)",
    defaultMessage:
      "Hi MARKOS Engineering Desk, I want the 10-Day Trading Bot discounted access ($100 instead of $11,000 full custom build). Region & broker/platform: ___.",
    placeholder: "Share US/GCC region, broker (Tradovate/MT5/Alpaca) & asset focus...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "automate-tradingview-24-7-no-vps-6-steps-5-free-quant-repos-2026": {
    id: "automate-tradingview-no-vps-2026",
    kicker: "24/7 NO-VPS BOT ACCESS · $11,000 -> $100",
    headline: "Get Our No-VPS Trading Bot for 10 Days ($100)",
    proof:
      "Skip fragile Windows VPS servers and $11,000 custom upfront builds. Test our hardened TradingView webhook & MT5/Futures bot for 10 days at $100 (US & GCC edge ready).",
    chips: [
      {
        label: "10-Day No-VPS Bot Access ($100)",
        intentTag: "bot-10day-100-novps",
        draftPreview: "Claiming 10-day TradingView No-VPS bot access ($100 vs $11,000)",
        message:
          "Hi MARKOS Engineering Desk, I read your TradingView 24/7 No-VPS & 5 Quant Repos guide and want the 10-Day Trading Bot trial at $100 (discounted from $11,000 custom build). Platform/broker: ___.",
      },
      {
        label: "Cloudflare Worker + Broker Bridge",
        intentTag: "bot-cloudflare-webhook",
        draftPreview: "Checking TradingView IP-allowlisted serverless webhook setup",
        message:
          "Hi MARKOS Engineering Desk, I want help wiring a zero-VPS TradingView webhook bot (Cloudflare Worker / PickMyTrade / MetaApi) plus the 10-Day $100 trial.",
      },
      {
        label: "Custom Quant Repo Build (Nautilus / Lean)",
        intentTag: "bot-quant-repo-custom",
        draftPreview: "Discussing private source-code NautilusTrader / Freqtrade / MT5 build",
        message:
          "Hi MARKOS Engineering Desk, I want to start with the 10-Day $100 bot trial and explore a private source-code build on NautilusTrader / Lean / MT5.",
      },
    ],
    primaryCtaLabel: "Claim 10-Day No-VPS Bot ($100)",
    defaultMessage:
      "Hi MARKOS Engineering Desk, I want to claim the 10-Day Trading Bot trial ($100 vs $11,000 custom build) for 24/7 TradingView No-VPS execution.",
    placeholder: "Share TradingView/MT5/Tradovate broker & US or GCC city...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "self-healing-ai-trading-bot-1989-ideas-claude-code-day-trader-2026": {
    id: "self-healing-ai-bot-1989-2026",
    kicker: "DETERMINISTIC BOT TRIAL · $11,000 -> $100",
    headline: "Try Our Risk-Guarded Trading Bot for 10 Days ($100)",
    proof:
      "Avoid curve-fit bots and unsafe live self-modification. Test our walk-forward validated bot with hard circuit breakers for 10 days at $100 (regular full custom desk: $11,000).",
    chips: [
      {
        label: "Claim 10-Day Bot Trial ($100)",
        intentTag: "bot-10day-100-selfhealing",
        draftPreview: "Testing risk-guarded bot for 10 days at $100 (was $11,000 build)",
        message:
          "Hi MARKOS Engineering Desk, I read your Self-Healing Bot & 1,989 Strategy Stress-Test guide and want the 10-Day Trading Bot access at $100 (instead of $11,000 custom desk). Region: ___.",
      },
      {
        label: "Audit My Strategy (DSR / PBO)",
        intentTag: "bot-dsr-pbo-audit",
        draftPreview: "Requesting walk-forward, slippage & overfitting review + 10-day bot",
        message:
          "Hi MARKOS Engineering Desk, I want to run my strategy through your walk-forward / Deflated Sharpe audit and claim the 10-Day $100 bot trial.",
      },
      {
        label: "US & GCC 24/7 Claude Code Desk",
        intentTag: "bot-claude-code-desk",
        draftPreview: "Setting up separated Claude Code research + deterministic execution",
        message:
          "Hi MARKOS Engineering Desk, I want details on the 10-Day $100 Trading Bot access and separating Claude Code research from deterministic 24/7 execution.",
      },
    ],
    primaryCtaLabel: "Claim 10-Day Trading Bot ($100)",
    defaultMessage:
      "Hi MARKOS Engineering Desk, I want to try your deterministic trading bot for 10 days at $100 (discounted from $11,000 full custom desk build).",
    placeholder: "Share market (CME Futures / Gold / FX), region (US/GCC) & platform...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "xauusd" },
  },

  "best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026": {
    id: "best-forex-course-60-day-roadmap-2026",
    kicker: "FOREX COURSES & 60-DAY ROADMAP · INDIA & GCC",
    headline: "Finish 12 Free Modules Before Paying ₹50K+ Courses",
    proof:
      "Paid weekday live Google Meet desk ($100 Founding Pass) for India, Bangalore & Malayalam learners preparing for $10K-$100K accounts.",
    chips: [
      {
        label: "Unlock 12 Free Modules + 60-Day Roadmap",
        intentTag: "course-60day-12-modules",
        draftPreview: "Claiming the Free 12-Module Pre-Funded Course + 60-Day execution plan",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | FOREX COURSE + 60-DAY ROADMAP] Confirmed: serious learner (no free accounts/signals). Please send the Free 12-Module Pre-Funded Course & $100 Founding Pass live class schedule.",
      },
      {
        label: "Bangalore / Metro 6:30 PM IST Live Desk",
        intentTag: "course-bangalore-ist",
        draftPreview: "Checking after-office 6:30 PM IST live classes for Bengaluru & Indian metros",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | BANGALORE / METRO FOREX COURSE] I want after-office 6:30 PM IST live mentorship instead of ₹25K-₹50K classroom fees. Share the syllabus & 12 Free Pre-Funded Modules.",
      },
      {
        label: "Kerala & GCC Malayalam Live Course",
        intentTag: "course-malayalam-gcc",
        draftPreview: "Checking bilingual Malayalam/English evening desk (6:30 PM IST / 5 PM Dubai)",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA MALAYALAM / GCC COURSE] Send the Free 12-Module Pre-Funded Course and live Malayalam/English weekday class schedule ($100 Pass).",
      },
    ],
    primaryCtaLabel: "Unlock 12 Free Modules + Course Plan",
    defaultMessage:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | FOREX COURSE + 60-DAY ROADMAP] Confirmed: preparing for structured training or a self-funded $10K+ evaluation. Share the Free 12-Module Pre-Funded Course.",
    placeholder: "Share city (Bangalore/Kerala/GCC), experience level & $10K+ target...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "eurusd" },
  },

  "simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026": {
    id: "simple-forex-strategy-wealth-math-2026",
    kicker: "$10K-$100K SCALING & BROKER DOUBTS · 2026",
    headline: "Scale One Simple Strategy Safely Across $10K-$100K",
    proof:
      "Verify India $10K-$100K broker prices, Riseworks e-FIRA payouts & finish our Free 12-Module Pre-Funded Course before checkout.",
    chips: [
      {
        label: "Prepare $10K-$25K Account + 12 Free Modules",
        intentTag: "strategy-qual-10k-25k",
        draftPreview: "Funding my own $10K-$25K evaluation (~₹8.5K-₹17K) after 12 prep modules",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $10K-$25K FUNDED (~₹8.5K-₹17K Fee)] Confirmed: funding my own evaluation (not requesting a free funded account). Send the Free 12-Module Pre-Funded Course & broker audit.",
      },
      {
        label: "Verify $50K-$100K Broker & Payout Doubts",
        intentTag: "strategy-qual-50k-100k",
        draftPreview: "Verifying $50K-$100K static rules, card FX cost & Riseworks e-FIRA rails",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $50K-$100K FUNDED] Before buying a $50K-$100K account in India/GCC, please verify static drawdown & Riseworks e-FIRA rules + share the Free 12-Module Course.",
      },
      {
        label: "Join Live 15-Min Daily Market Analysis Desk",
        intentTag: "strategy-qual-live-analysis",
        draftPreview: "Watching live DXY, EURUSD & XAUUSD 0.5% risk execution on Google Meet",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | LIVE MARKET ANALYSIS + COURSE] I want to master your 1-setup strategy & 15-min daily market analysis routine live ($100 Founding Pass + 12 Free Modules).",
      },
    ],
    primaryCtaLabel: "Verify $10K+ Rules + Get 12 Free Modules",
    defaultMessage:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K STRATEGY & BROKER CHECK] Confirmed: funding my own $10K+ evaluation. Share the Free 12-Module Pre-Funded Course & India broker price check.",
    placeholder: "Share funded tier ($10K/$25K/$50K/$100K), broker doubt or strategy question...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 25000, instrument: "xauusd" },
  },

  "trading-terms-forex-sessions-killzones-free-tradingview-tools-2027": {
    id: "trading-terms-killzones-free-tools-2027",
    kicker: "WANT TO STUDY MORE? · FREE 12-VIDEO SYLLABUS",
    headline: "Master Forex Sessions, Killzones & Free Tools Live",
    proof:
      "Learn candlesticks, S&R, liquidity, IST/Dubai killzones, Gold news & clean chart setup live on weekday Google Meet.",
    chips: [
      {
        label: "Want to Study More (Free 12-Video Syllabus)",
        intentTag: "study-terms-12-videos",
        draftPreview: "Claiming the free 12-video beginner-to-funded study syllabus",
        message:
          "Hi MARKOS Desk, I read your Trading Terms, 4 Forex Sessions, Killzones & Free Tools (2027) guide and want to study more. Please send the Free 12-Video Study Syllabus on WhatsApp.",
      },
      {
        label: "Get IST/Dubai Killzone Clock & TV Hex Palettes",
        intentTag: "study-killzone-hex-pack",
        draftPreview: "Requesting printable IST/Dubai killzone schedule & TradingView hex sheet",
        message:
          "Hi MARKOS Desk, please send your printable IST & Dubai Forex Killzones schedule, 4 Major Gold News checklist, and Top 5 TradingView hex color presets.",
      },
      {
        label: "Join Live Weekday Beginner Study Room",
        intentTag: "study-beginner-live-desk",
        draftPreview: "Checking Mon-Fri London-NY Google Meet study desk timings",
        message:
          "Hi MARKOS Desk, I want to study trading terms, multi-timeframe analysis, and disciplined 0.5% risk live with your mentors. Share weekday Google Meet timings.",
      },
    ],
    primaryCtaLabel: "Want to Study More? Contact Us",
    defaultMessage:
      "Hi MARKOS Desk, I read your Trading Terms, 4 Forex Sessions, Killzones, Gold News & Free TradingView Tools (2027) guide and want to study more. Please share the Free 12-Video Syllabus.",
    placeholder: "Ask about killzones, TradingView hex colors, gold news or free 12 videos...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027": {
    id: "5am-crt-msnr-liquidity-bias-2027",
    kicker: "PRICE ACTION & LIQUIDITY DESK · STUDY MORE",
    headline: "Master 5AM CRT, MSNR & 6-Level Liquidity Live",
    proof:
      "Stop being exit liquidity: watch live 6-level sweeps, 5AM CRT IST/Dubai triggers, MSNR levels & anti-fakeout checks.",
    chips: [
      {
        label: "Learn 5AM CRT, MSNR & 6-Level Liquidity Live",
        intentTag: "study-crt-msnr-live",
        draftPreview: "Joining live London-NY walkthroughs of 5AM CRT, MSNR & FVG+OB",
        message:
          "Hi MARKOS Desk, I read your 5AM CRT, MSNR, 6-Level Liquidity & Anti-Fakeout (2027) guide and want to study these models live with your mentors. Share desk details.",
      },
      {
        label: "Get 4-Rule Anti-Fakeout & Daily Bias Checklist",
        intentTag: "study-fakeout-bias-pdf",
        draftPreview: "Claiming the anti-fakeout, daily bias & Free 12-Video study pack",
        message:
          "Hi MARKOS Desk, please send your 6-Level Liquidity Map, 4-Rule Anti-Fakeout Checklist, Monday Gold routine, and the Free 12-Video Study Syllabus on WhatsApp.",
      },
      {
        label: "Fix My Stop-Hunt & XAUUSD Entry Timing",
        intentTag: "study-xauusd-stop-hunt-fix",
        draftPreview: "Auditing premature breakout entries & stop-hunt errors on XAUUSD",
        message:
          "Hi MARKOS Desk, I keep getting wicked out by fakeouts on XAUUSD and Forex. Can I share my recent setups for a quick liquidity & daily-bias review?",
      },
    ],
    primaryCtaLabel: "Want to Study More? Contact Us",
    defaultMessage:
      "Hi MARKOS Desk, I read your 5AM CRT, MSNR, 6-Level Liquidity Map, FVG+OB & Daily Bias (2027) guide and want to study more with your live desk.",
    placeholder: "Ask about 5AM CRT IST/Dubai clock, MSNR, fakeouts, or daily bias...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027": {
    id: "ai-trading-desk-13-repos-2027",
    kicker: "AI QUANT & BOT ENGINEERING · $0 STACK",
    headline: "Build Your Own White-Box AI Trading Bot Safely",
    proof:
      "100% client-owned source code across Python, MT5, TradingView & OpenBB, plus our Free 12-Video Course.",
    chips: [
      {
        label: "Request Custom AI / MT5 / Python Bot Quote",
        intentTag: "custom-ai-bot-quote",
        draftPreview: "Scoping a white-box trading bot with 100% GitHub IP ownership",
        message:
          "Hi MARKOS Engineering Desk, I read your $130K AI Trading Desk & 13 GitHub Repos (2027) guide and want a transparent quote to build my custom white-box trading bot.",
      },
      {
        label: "Get 8-Step Zero-to-AI Roadmap + Free 12 Videos",
        intentTag: "ai-8step-free-course",
        draftPreview: "Claiming the 8-step quant roadmap and Free 12-Video Funded Course",
        message:
          "Hi MARKOS desk, please send me the 8-Step AI Trading Systems Roadmap and the Free 12-Video Funded Account Course on WhatsApp.",
      },
      {
        label: "Build a SEBI-2026 Indian Stock or Crypto Bot",
        intentTag: "india-crypto-bot-build",
        draftPreview: "Checking SEBI static-IP <=10 OPS India bot or non-custodial crypto/DEX bot",
        message:
          "Hi MARKOS Engineering Desk, I want to build a SEBI-compliant Indian stock market bot or non-custodial crypto/Telegram bot. Share pricing and timeline.",
      },
    ],
    primaryCtaLabel: "Message MARKOS Bot & AI Desk",
    defaultMessage:
      "Hi MARKOS Systems Desk, I read your $130K AI Trading Desk & 13 Open-Source GitHub Repos (2027) guide and want help building my AI trading bot or claiming the Free 12-Video Course.",
    placeholder: "Ask about OpenBB, Nautilus, MT5/Python bot cost, or 8-step course...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027": {
    id: "prop-algo-free-grok-audit-2027",
    kicker: "PROP ALGO COMPLIANCE · FREE AUDIT",
    headline: "Pass Prop Firms With Compliant Personal-Device Risk Tools",
    proof:
      "Avoid HFT, shared-EA & overfit backtest bans: build clean personal risk guards + claim the Free 12-Video Course.",
    chips: [
      {
        label: "Audit My Free Prop Algo Before Starting Eval",
        intentTag: "prop-algo-tos-audit",
        draftPreview: "Verifying FTMO, FundedNext, Topstep & Apex EA/API compliance",
        message:
          "Hi MARKOS Desk, I read your Free Prop-Firm Algo & 9,000 Strategies Audit (2027). Please check if my personal EA/webhook setup is safe for FTMO / FundedNext / Topstep.",
      },
      {
        label: "Build a Custom Prop Daily Kill-Switch EA",
        intentTag: "prop-killswitch-ea",
        draftPreview: "Requesting a personal MT5/Python equity kill-switch & lot calculator",
        message:
          "Hi MARKOS Engineering Desk, I want a custom personal-device MT5 Risk Guard EA (daily equity kill-switch + news filter) so I never breach daily drawdown.",
      },
      {
        label: "Get Free 12-Video Passing Course + Hybrid Desk",
        intentTag: "hybrid-free-12-videos",
        draftPreview: "Joining the Hybrid Human + AI live Google Meet desk & claiming 12 free videos",
        message:
          "Hi MARKOS Desk, I want to combine manual execution with disciplined risk automation and claim the Free 12-Video Funded Account Passing Course.",
      },
    ],
    primaryCtaLabel: "Audit Prop Algo & Get Free 12 Videos",
    defaultMessage:
      "Hi MARKOS Desk, I read your Free Prop-Firm Algo, Grok/Claude Bot Audit & Manual vs AI guide (2027) and want to audit my setup or claim the Free 12-Video Course.",
    placeholder: "Ask about FTMO/Topstep EA rules, Grok/Claude audits, or risk guards...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 50000, instrument: "xauusd" },
  },

  "forex-insights-live-funded-account-how-it-works-kannada-tamil-telugu-hindi-2026": {
    id: "forex-insights-live-multilingual-2026",
    kicker: "FREE 12-VIDEO COURSE · INDIA & GCC",
    headline: "Claim Your Free 12-Video Funded Account Course Now",
    proof:
      "Live IST/GST session desk, MT5 & TradingView workflow, plus Kannada, Tamil, Telugu, Malayalam & Hindi support.",
    chips: [
      {
        label: "Get Free 12-Video Funded Account Course",
        intentTag: "free-12-video-course",
        draftPreview: "Requesting free 12-video step-by-step funded passing curriculum",
        message:
          "Hi MARKOS desk, I read your Forex Insights Live & How Funded Accounts Work (2026) guide. Please send me the Free 12-Video Funded Account Course on WhatsApp.",
      },
      {
        label: "Help Setup MT5 / TradingView & Buy Safely",
        intentTag: "mt5-tv-buy-setup",
        draftPreview: "Need help choosing a safe plan, buying from India/GCC & linking MT5",
        message:
          "Hi MARKOS desk, I want help choosing my first funded account, avoiding UPI/P2P bank freeze traps, and setting up MT5 & TradingView cleanly.",
      },
      {
        label: "Join Regional Language Desk (KN/ML/TA/TE/HI)",
        intentTag: "multilingual-geo-desk",
        draftPreview: "Asking for Kannada, Tamil, Telugu, Malayalam or Hindi mentor desk timings",
        message:
          "Hi MARKOS desk, I want live weekday Google Meet & WhatsApp guidance in my preferred language (Kannada/Tamil/Telugu/Malayalam/Hindi/English). Please share timings.",
      },
    ],
    primaryCtaLabel: "Get 12 Free Videos on WhatsApp",
    defaultMessage:
      "Hi MARKOS desk, I read your Forex Insights Live & Multilingual Funded Account Guide (2026). Please share the Free 12-Video Course and live IST/GST desk timings.",
    placeholder: "Ask about MT5, TradingView, buying from India/GCC, or free 12 videos...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026": {
    id: "prop-passing-cpi-ea-fundednext-2026",
    kicker: "PASSING DESK · 0.5% RISK BLUEPRINT",
    headline: "Pass Your $10K-$100K Funded Account Without Risking Bans",
    proof:
      "Skip banned passing bots & CPI gambles: get our Free 12-Module Pre-Funded Course and live Google Meet execution reviews.",
    chips: [
      {
        label: "Get 12 Free Pre-Funded Modules + $10K Plan",
        intentTag: "passing-12-video-10k",
        draftPreview: "Requesting the 12-module pre-funded course and $10K 0.5% lot-sizing sheet",
        message:
          "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ PASSING PLAN] Confirmed: funding my own evaluation. Send the Free 12-Module Pre-Funded Course and $10K 0.5% risk sheet.",
      },
      {
        label: "Audit My FundedNext / FundingPips Account Rules",
        intentTag: "passing-firm-audit",
        draftPreview: "Checking Stellar / FundingPips Zero consistency & news limits before trading",
        message:
          "Hi MARKOS desk, I am preparing for a FundedNext / FundingPips evaluation (or instant account) and want a 2-minute consistency, drawdown & news-rule sanity check.",
      },
      {
        label: "Join Live Weekday Passing Desk (Tamil/Telugu/ML/EN)",
        intentTag: "passing-regional-desk",
        draftPreview: "Joining live weekday execution reviews to pass cleanly on my own IP",
        message:
          "Hi MARKOS desk, instead of risking banned passing bots/services, I want to pass my funded challenge cleanly with live Google Meet mentorship. Share details.",
      },
    ],
    primaryCtaLabel: "Get Free 12-Video Passing Course",
    defaultMessage:
      "Hi MARKOS desk, I read your 2026 Prop Firm Passing Strategy, CPI/1-Trade Math & Passing Bot Audit and want the Free 12-Video Course & $5K passing checklist.",
    placeholder: "Ask about $5K risk math, FundedNext, FundingPips Zero, or passing coaching...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027": {
    id: "rahul-volume-profile-lvn-ict-2027",
    kicker: "ORDER-FLOW DESK · RAHUL RAJA",
    headline: "Confirm LVNs, CVD & Footprint Live With Rahul",
    proof:
      "Believe in numbers, not just patterns: live Volume Profile, CVD absorption & 15-min ORB desk Mon-Fri.",
    chips: [
      {
        label: "Get Rahul's Volume Profile, CVD & Footprint Tools",
        intentTag: "vp-orderflow-tools",
        draftPreview: "Requesting live Volume Profile, Footprint & CVD confirmation tool setup",
        message:
          "Hi MARKOS & Rahul Raja desk, I read your LVNs Are the Real FVGs (2027) guide. Please share the Volume Profile, Footprint & CVD tools you use to confirm heavy buyers/sellers.",
      },
      {
        label: "Learn 15-Min ORB Retest + 61.8%/70.5% Fib Live",
        intentTag: "vp-orb-fib-desk",
        draftPreview: "Joining weekday Google Meet desk for live ORB retest & LVN breakdowns",
        message:
          "Hi MARKOS desk, I want to watch Rahul Raja mark 15-min ORB retests, 61.8%/70.5% Fibonacci zones, and LVN reactions live on Google Meet. Please share timings.",
      },
      {
        label: "Apply Order Flow to Pass a $50K-$100K Account",
        intentTag: "vp-funded-apply",
        draftPreview: "Pairing LVN/CVD confirmation with 0.5% funded-account risk rules",
        message:
          "Hi MARKOS desk, I want to combine LVN + CVD confirmation with strict 0.5% risk sizing to pass my funded account cleanly. Please share desk details.",
      },
    ],
    primaryCtaLabel: "Get Order-Flow Tools & Live Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS & Rahul Raja desk, I read your Volume Profile (LVN vs FVG), 8 Liquidity Patterns & ICT 2027 playbook and want your order-flow confirmation tools & live Google Meet schedule.",
    placeholder: "Ask about LVNs, CVD divergence, Footprint, ORB or live desk...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027": {
    id: "rahul-forex-basics-psychology-2027",
    kicker: "FOREX FOUNDATIONS · INDIA, KERALA & GCC",
    headline: "Master Forex Basics & 5 Risk Rules Live",
    proof:
      "1-hour/day evening London-NY community (5 PM Dubai GST / 6:30 PM IST) in English & Malayalam.",
    chips: [
      {
        label: "Get 5 Risk Rules & $100 Gold Sizing Sheet",
        intentTag: "fx-basics-risk-sheet",
        draftPreview: "Requesting Rahul Raja's 5 risk rules & 0.01 lot survival sizing sheet",
        message:
          "Hi MARKOS & Rahul Raja desk, I read your Forex Basics & $100 Gold 1:300 Leverage guide. Please send your 5 Risk Management Rules sheet and 3-pair beginner checklist.",
      },
      {
        label: "Join 1-Hr/Day Mallu & GCC Evening Community",
        intentTag: "fx-basics-gcc-mallu",
        draftPreview: "Checking after-work 5 PM GST / 6:30 PM IST English & Malayalam live room",
        message:
          "Hi MARKOS desk, I am a working professional in India/Kerala/GCC looking to build a disciplined 1-hour/day trading skill with a genuine community. Share evening Google Meet details.",
      },
      {
        label: "Clarify Legal India Forex vs Futures & Crypto",
        intentTag: "fx-basics-legal-check",
        draftPreview: "Checking SEBI/RBI compliant paths vs offshore broker traps for 2026-27",
        message:
          "Hi MARKOS desk, before I deposit funds into forex, futures, or crypto, help me understand the legal India/GCC routes and avoid unregulated apps.",
      },
    ],
    primaryCtaLabel: "Message Rahul Raja's Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS desk, I read Rahul Raja's 2026-2027 Forex Basics, Spread, 5 Risk Rules & Psychology guide and want your beginner risk checklist and 1-hour/day live desk schedule.",
    placeholder: "Ask about forex basics, $100 Gold risk, India legality or GCC desk...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "how-to-pass-100k-funded-account-coaching-kerala-india-2026": {
    id: "high-ticket-passing-coaching-2026",
    kicker: "FUNDED PASSING COACHING · $10K-$100K",
    headline: "Pass Your $10K-$100K Evaluation With Live Accountability",
    proof:
      "Compliant 0.5% live Google Meet passing coaching across India, Kerala's 9 districts & GCC (zero login passing).",
    chips: [
      {
        label: "Audit My Failed Phase 1/2 Journal (Free)",
        intentTag: "ht-pass-phase2-recovery",
        draftPreview: "Applying for a 20-trade Phase 1/2 drawdown failure audit before next reset",
        message:
          "Hi MARKOS desk, I failed a Phase 1/2 funded challenge (or am preparing for a $10K-$100K evaluation) and want a quick journal audit before paying another fee.",
      },
      {
        label: "Apply for Live Passing Coaching (India/Kerala/GCC)",
        intentTag: "ht-pass-live-coaching",
        draftPreview: "Checking live evening Google Meet passing coaching in EN/Malayalam",
        message:
          "Hi MARKOS desk, I want compliant 1-on-1 live accountability (zero login sharing) to pass my funded account cleanly. Please share weekday desk timings & $100 access.",
      },
      {
        label: "Get $10K-$100K Phase 1 & Phase 2 Lot Sheet",
        intentTag: "ht-pass-100k-sheet",
        draftPreview: "Requesting 0.5% Phase 1 & 0.25% Phase 2 survival sizing blueprint",
        message:
          "Hi MARKOS desk, please send your $10K-$100K Controlled Sprinter (0.5%) & Phase 2 Sniper (0.25%) survival lot sheet on WhatsApp.",
      },
    ],
    primaryCtaLabel: "Apply for Passing Coaching on WhatsApp",
    defaultMessage:
      "Hi MARKOS desk, I read your 93% Funded Failure & Coaching Guide and want live 0.5% accountability to pass my $10K-$100K evaluation cleanly.",
    placeholder: "Share account size ($10K-$100K), city/country & biggest blocker...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 50000, instrument: "xauusd" },
  },

  "forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026": {
    id: "high-ticket-mentor-capital-2026",
    kicker: "VERIFIED MENTOR & CAPITAL DESK · 2026",
    headline: "Plan Your $500-$5,000 Forex Capital & Mentor First",
    proof:
      "Zero offshore IB links & zero hype: $100 Founding Pass live weekday Google Meet desk & 6-module syllabus.",
    chips: [
      {
        label: "Audit My $500-$5,000 Forex vs Funded Split",
        intentTag: "ht-mentor-capital-split",
        draftPreview: "Comparing personal forex vs Hybrid Buffer funded split for my capital",
        message:
          "Hi MARKOS desk, I have $500-$5,000+ ready to deploy in trading and want an honest Hybrid Buffer split check vs personal broker vs static funded account.",
      },
      {
        label: "Verify MARKOS Mentors & 6-Module Syllabus",
        intentTag: "ht-mentor-syllabus-check",
        draftPreview: "Requesting named mentor verification, live desk schedule & $100 Pass",
        message:
          "Hi MARKOS desk, I am done with YouTube strategy-hopping and want to verify your named mentors (Rahul Raja & Linu Babu), 6-module syllabus & $100 Founding Pass.",
      },
      {
        label: "Vet a Paid Forex Course or Broker IB Link",
        intentTag: "ht-mentor-scam-vet",
        draftPreview: "Running the 7-point IB conflict audit before paying for a course",
        message:
          "Hi MARKOS desk, before I pay for a forex mentorship or deposit into a recommended broker link, can you run a quick 7-point red-flag audit?",
      },
    ],
    primaryCtaLabel: "Verify Live Mentorship on WhatsApp",
    defaultMessage:
      "Hi MARKOS desk, I read your $500/$1K/$5K Forex Return Math & Mentor Audit and want to verify your weekday live Google Meet mentorship and syllabus.",
    placeholder: "Share capital ready ($500-$5K+), YouTube/live level & location...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "eurusd" },
  },

  "best-global-forex-crypto-trading-communities-gcc-india-kerala-2026": {
    id: "high-ticket-global-community-2026",
    kicker: "GLOBAL LIVE TRADING ROOM · ANY COUNTRY",
    headline: "Join a Zero-Signal Global Forex & Crypto Live Desk",
    proof:
      "Weekday London-NY Google Meet sessions aligned for UK/EU, USA/CA, Dubai/GCC, India/Kerala & AU/SG.",
    chips: [
      {
        label: "Check Live Room Hours for My Country",
        intentTag: "ht-comm-timezone-match",
        draftPreview: "Checking GMT/EST/GST/AST/IST/AEDT weekday live desk windows",
        message:
          "Hi MARKOS desk, I am looking for a disciplined global forex/gold/crypto trading community (zero signals). Please share live Google Meet hours for my country.",
      },
      {
        label: "GCC / Dubai / Kerala Bilingual Desk Info",
        intentTag: "ht-comm-gcc-kerala",
        draftPreview: "Checking after-work 5 PM GST / 6:30 PM IST English & Malayalam room",
        message:
          "Hi MARKOS desk, I am based in the GCC / India / Kerala and want to join an after-work live forex & funded-account trading community (EN/Malayalam).",
      },
      {
        label: "Audit a Paid Discord or Telegram Group",
        intentTag: "ht-comm-group-audit",
        draftPreview: "Applying the 10-point pre-payment audit to a trading group",
        message:
          "Hi MARKOS desk, before I pay for a monthly Discord or Telegram forex/crypto group, can you help me verify whether it passes your 10-point audit?",
      },
    ],
    primaryCtaLabel: "Check Live Room Access on WhatsApp",
    defaultMessage:
      "Hi MARKOS desk, I read your 2026 Global Forex & Crypto Trading Communities Audit and want weekday live Google Meet schedule & Founding Pass details for my timezone.",
    placeholder: "Share your country/city, markets (Forex/Gold/Crypto) & timezone...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 25000, instrument: "xauusd" },
  },

  "which-funded-account-to-buy-forex-crypto-passing-service-guide-2026": {
    id: "buyer-budget-funded-forex-crypto-2026",
    kicker: "BUYER CAPITAL AUDIT · STATIC RULES 2026",
    headline: "Compare Funded Account, Forex & Crypto Splits First",
    proof:
      "Unbiased 2-minute budget & static-drawdown rule audit for $50 to $1,000+ buyers worldwide.",
    chips: [
      {
        label: "Match My $50-$500 Budget to Clean Static Rules",
        intentTag: "buyer-budget-match",
        draftPreview: "Matching budget ($50-$1,000+) to a clean funded account vs forex/crypto split",
        message:
          "Hi MARKOS, I have capital ready to start and want an honest 2-minute audit comparing which static-drawdown funded account vs personal forex/crypto split fits my budget.",
      },
      {
        label: "Audit a Prop Firm or Passing Service Before Paying",
        intentTag: "buyer-passing-scam-check",
        draftPreview: "Checking IP/CID ban risks and payout rules before paying any fee",
        message:
          "Hi MARKOS, before I spend money on a funded account or a passing service, can you verify the firm's drawdown/payout terms and show me the safe self-pass math?",
      },
      {
        label: "Join Weekday Live Desk Before Challenge #1",
        intentTag: "buyer-live-desk-prep",
        draftPreview: "Preparing with 0.5% risk sizing on weekday Google Meet before buying",
        message:
          "Hi MARKOS, I am planning to buy a funded account and want to learn 0.5% risk discipline on your weekday live Google Meet desk before risking my fee.",
      },
    ],
    primaryCtaLabel: "Get 2-Min Budget & Rule Audit on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your 2026 Funded Account vs Forex vs Crypto Buyer Guide and want a quick 2-minute budget and static-drawdown rule check before I spend my fee.",
    placeholder: "Share your budget ($50/$150/$500+), country & market doubt...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "best-forex-pairs-to-trade-eurusd-gbpusd-usdjpy-gbpjpy-xauusd-2026": {
    id: "global-major-forex-pairs-2026",
    kicker: "MAJOR FOREX PAIRS · GLOBAL DESK",
    headline: "Master Major Forex Pairs With 0.5% Risk Discipline",
    proof:
      "Live London-NY overlap desk (13:00-17:00 GMT / 8 AM EST / 5 PM Dubai / 6:30 PM IST) for any country.",
    chips: [
      {
        label: "Get 9-Pair Pip & Lot-Size Cheat Sheet",
        intentTag: "forex-pairs-lot-sheet",
        draftPreview: "Requesting EURUSD, GBPUSD, USDJPY, GBPJPY & XAUUSD lot-size sheet",
        message:
          "Hi MARKOS, I am trading major forex pairs (EURUSD/GBPUSD/USDJPY/XAUUSD). Please send your 9-pair 0.5% prop-safe lot sheet and session overlap timings.",
      },
      {
        label: "Pick My First 2 Pairs for a Funded Account",
        intentTag: "forex-pairs-prop-match",
        draftPreview: "Choosing the cleanest 2 low-spread pairs for my timezone",
        message:
          "Hi MARKOS, help me pick the best 2 major forex pairs for my local timezone and funded-account drawdown rules.",
      },
      {
        label: "Join Global Weekday London-NY Study Desk",
        intentTag: "global-forex-community-join",
        draftPreview: "Checking global weekday Google Meet desk from my country",
        message:
          "Hi MARKOS, I want to join a disciplined global forex trading community (zero signals) during the London-NY overlap. Please share schedule and details.",
      },
    ],
    primaryCtaLabel: "Message Global Forex Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your 2026 Best Forex Pairs guide (EURUSD, GBPUSD, USDJPY, GBPJPY, XAUUSD) and want your 9-pair risk sheet and weekday live desk schedule.",
    placeholder: "Ask about EURUSD, GBPUSD, USDJPY, GBPJPY, Gold or sessions...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "eurusd" },
  },

  "best-funded-account-brokers-prop-firms-vs-forex-brokers-2026": {
    id: "global-funded-account-brokers-2026",
    kicker: "FUNDED BROKER AUDIT · GLOBAL 2026",
    headline: "Compare Funded Account Brokers & Raw Feeds First",
    proof:
      "Verified Axi Select, Blueberry, OANDA, BrightFunded, FTMO & MT5/cTrader raw spread audits.",
    chips: [
      {
        label: "Compare Broker-Backed vs Prop Firm Feeds",
        intentTag: "funded-broker-comparison",
        draftPreview: "Comparing Axi Select / Blueberry / OANDA vs FTMO / BrightFunded",
        message:
          "Hi MARKOS, I am looking for a funded account broker. Help me compare broker-backed programs vs independent prop firms for my country and platform (MT5/cTrader).",
      },
      {
        label: "Check Live Country Eligibility & Payout Rail",
        intentTag: "funded-broker-country-check",
        draftPreview: "Verifying live country acceptance & Riseworks/SWIFT/SEPA/Wise rails",
        message:
          "Hi MARKOS, before I open a funded account, can you verify live country eligibility, raw spread costs, and cleanest payout rails for my location?",
      },
      {
        label: "Join Global Funded Account Community",
        intentTag: "funded-broker-community",
        draftPreview: "Joining weekday Google Meet risk desk before evaluation #1",
        message:
          "Hi MARKOS, I am planning to get a funded account and want to join your global weekday Google Meet community to prepare cleanly first.",
      },
    ],
    primaryCtaLabel: "Audit Your Broker Choice on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your 2026 Best Funded Account Brokers guide and want a quick 60-second audit comparing broker-backed funding vs prop firms for my country.",
    placeholder: "Ask about Axi Select, Blueberry, FTMO, BrightFunded, MT5/cTrader...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "forex-trading-community-groups-signals-mentor-india-2026": {
    id: "india-forex-community-mentor-2026",
    kicker: "INDIA FOREX MENTOR DESK · ZERO SIGNALS",
    headline: "Verify India's Zero-Signal Forex Mentor Desk First",
    proof:
      "All 28 Indian states & Kerala: weekday 6:30 PM IST Google Meet, 0.5% risk math & named mentors.",
    chips: [
      {
        label: "Skip Blind Signals · See Live IST Process",
        intentTag: "india-signals-vs-mentor",
        draftPreview: "Asking how MARKOS weekday 6:30 PM IST mentorship works without signals",
        message:
          "Hi MARKOS, I want to avoid Telegram signal scams and learn forex risk management cleanly. Please explain your weekday 6:30 PM IST Google Meet mentorship.",
      },
      {
        label: "Verify Forex Mentor & Syllabus (India/Kerala)",
        intentTag: "india-mentor-syllabus",
        draftPreview: "Requesting 6-module syllabus, mentor profiles & $100 Founding Pass details",
        message:
          "Hi MARKOS, I am looking for a genuine forex trading mentor in India (English/Malayalam). Please share your 6-module syllabus and weekly schedule.",
      },
      {
        label: "Audit a WhatsApp Group or Check RBI/SEBI Rules",
        intentTag: "india-scam-rbi-audit",
        draftPreview: "Checking a trading group/app before depositing or joining",
        message:
          "Hi MARKOS, before I join a forex group or pay any fee in India, can you share your 7-point scam audit and RBI/SEBI compliance checklist?",
      },
    ],
    primaryCtaLabel: "Verify Desk 1-to-1 on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your 2026 India Forex Community, Groups, Signals & Mentor Legal Audit and want to check your weekday IST Google Meet schedule.",
    placeholder: "Ask about India mentorship, IST timings, or vetting a group...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "instant-funding-tier-list-funded-account-guide-2026": {
    id: "instant-funding-tier-list-2026",
    kicker: "PROP RULE AUDIT · A-TO-F VERDICT",
    headline: "Audit Any Instant or Evaluation Plan Before Paying",
    proof:
      "Verified 31 plans across 18 firms: static vs trailing DD, AI bot bans & 0.5% pass math.",
    chips: [
      {
        label: "Compare A-Tier Static vs Instant Plans",
        intentTag: "instant-tier-list-audit",
        draftPreview: "Comparing A-tier static 2-step vs instant funding rules",
        message:
          "Hi MARKOS, I read your Instant Funding Tier List (31 plans A-F). Help me pick a clean static-drawdown account for my budget and country.",
      },
      {
        label: "Check AI Agent / Consistency / Firm Safety",
        intentTag: "prop-rule-compliance-check",
        draftPreview: "Verifying AI agent rules, FundedNext/Apex/FundingPips or small firms",
        message:
          "Hi MARKOS, before I pay for a funded account (FundedNext 1-Step, FundingPips, Apex, PropStar or Funded Hive), can you verify consistency & payout caps?",
      },
      {
        label: "5K First-Payout Plan & Live Desk Invite",
        intentTag: "5k-journey-live-desk",
        draftPreview: "Requesting 0.5% risk sheet & weekday Google Meet schedule",
        message:
          "Hi MARKOS, I want to pass my first $5K-$10K funded account cleanly without blowing daily drawdown. Share your 0.5% risk sheet & weekday desk timings.",
      },
    ],
    primaryCtaLabel: "Send Rule Check on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your 2026 Instant Funding Tier List & Funded Account Mastery Guide and want a quick 60-second rule check before buying a plan.",
    placeholder: "Ask about FundedNext, FundingPips, Apex, AI bots or 5K sizing...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "kerala-forex-trading-malayalam-tax-mt5-community-guide-2026": {
    id: "kerala-malayalam-tax-mt5-community",
    kicker: "KERALA & MALAYALAM DESK · EN / ML",
    headline: "Join Kerala's Scam-Free Malayalam & English Trading Desk",
    proof:
      "Zero signal spam: Calicut, Kochi & GCC Malayali weekday reviews (6:30 PM IST / 5 PM Dubai).",
    chips: [
      {
        label: "Malayalam Tax Niyamangal & Riseworks Sheet",
        intentTag: "kerala-tax-efira-checklist",
        draftPreview: "Requesting ITR-3, RBI FEMA & Riseworks e-FIRA checklist",
        message:
          "Hi MARKOS, I read your Kerala Forex Malayalam guide (tax niyamangal). Please share your Riseworks e-FIRA & CA discussion checklist.",
      },
      {
        label: "Verify Kerala App, MT5 Setup or Group",
        intentTag: "kerala-scam-app-check",
        draftPreview: "Checking SEBI apps vs MT5 demo & vetting a Kerala group",
        message:
          "Hi MARKOS, I am from Kerala/GCC and want help verifying SEBI trading apps vs safe MT5 prop demo setup without falling for Telegram/WhatsApp scams.",
      },
      {
        label: "Join Free Malayalam Brief & Evening Desk",
        intentTag: "kerala-community-join",
        draftPreview: "Joining Kerala & Calicut/Kochi Malayalam trader desk",
        message:
          "Hi MARKOS, I am looking for a genuine Kerala Malayalam & English trading community (Calicut/Kochi/GCC). Share free study guides & weekday desk timings.",
      },
    ],
    primaryCtaLabel: "Message Kerala Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your Kerala Forex Trading in Malayalam guide (Tax Niyamangal, MT5 & Community) and want to connect with your Malayalam/English mentor desk.",
    placeholder: "Ask in English or Malayalam about MT5, tax trail or Kerala desk...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  "wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026": {
    id: "nasdaq-23-5-hub",
    kicker: "NASDAQ 23/5 DESK · INDIA & GCC",
    headline: "Trade Nasdaq 23/5 Without Overnight Spread Traps",
    proof:
      "Verified SEC 34-105199 & DTCC 24x5 rules; live NY open desk Mon-Fri (EN/ML).",
    chips: [
      {
        label: "23/5 Overnight vs NY-Open Risk Sheet",
        intentTag: "nasdaq-23-5-risk-sheet",
        draftPreview: "Requesting Nasdaq 23/5 overnight vs NY-open risk sheet",
        message:
          "Hi MARKOS, I am trading around the Nasdaq 23/5 launch (NVDA/QQQ/MNQ). Please send your overnight vs 9:30 AM ET NY-open risk sheet.",
      },
      {
        label: "India LRS / GCC Broker vs MNQ Prop",
        intentTag: "nasdaq-23-5-access",
        draftPreview: "Clarifying legal US stock access vs MNQ/US100 funded accounts",
        message:
          "Hi MARKOS, I am based in India/GCC and want to clarify legal broker access for US stocks vs Nasdaq MNQ/US100 funded accounts.",
      },
      {
        label: "Join Tonight's Live NY-Open Desk",
        intentTag: "nasdaq-live-meet",
        draftPreview: "Requesting tonight's 8 PM IST / 6:30 PM Dubai desk access",
        message:
          "Hi MARKOS, I want to watch tonight's live New York open Nasdaq desk session (8 PM IST / 6:30 PM Dubai). Please share timings and $100 access details.",
      },
    ],
    primaryCtaLabel: "Send Desk Brief on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your Wall Street 23/5 Nasdaq & NYSE Arca hub and want your overnight vs NY-open risk checklist and live desk timings.",
    placeholder: "Ask about Nasdaq 23/5 hours, MNQ sizing or live desk...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026": {
    id: "nasdaq-23-5-prop-rules",
    kicker: "NASDAQ PROP AUDIT · MNQ VS US100",
    headline: "Pick a Clean Nasdaq Funded Account First",
    proof:
      "Live rule checks across Topstep, Tradeify, FTMO & FundingPips before you pay.",
    chips: [
      {
        label: "Compare Topstep/Tradeify MNQ vs US100",
        intentTag: "nasdaq-futures-vs-cfd",
        draftPreview: "Comparing CME MNQ futures vs US100 CFD prop firms",
        message:
          "Hi MARKOS, I am ready to start a Nasdaq funded account. Help me compare CME MNQ futures (Topstep/Tradeify) vs US100 CFD for my country and budget.",
      },
      {
        label: "Verify 4:10 PM Flatten & GCC Eligibility",
        intentTag: "nasdaq-flatten-gcc",
        draftPreview: "Checking India/GCC country eligibility & daily flatten cutoff",
        message:
          "Hi MARKOS, before I pay for a Nasdaq prop challenge, can you verify country eligibility (India/UAE/Saudi/Qatar) and daily flatten cutoff rules?",
      },
      {
        label: "50K MNQ 0.5% Sheet + Live Desk Invite",
        intentTag: "nasdaq-50k-sheet",
        draftPreview: "Requesting $50K MNQ micro-sizing sheet & NY-open desk",
        message:
          "Hi MARKOS, please send your 50K MNQ / US100 micro-sizing sheet and weekday Google Meet NY-open desk details.",
      },
    ],
    primaryCtaLabel: "Send Prop Audit on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I am comparing Nasdaq funded accounts (MNQ futures vs US100 CFD) after Dec 6 and want a quick 60-second rule audit before paying.",
    placeholder: "Ask about Topstep, Tradeify, FTMO, flatten cutoffs...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026": {
    id: "nasdaq-futures-live-stream",
    kicker: "LIVE MNQ STREAM · ZERO-DELAY SETUP",
    headline: "Trade Real-Time MNQ Live at NY Open",
    proof:
      "Real CME Level-1/2 MNQ sessions on @topctraderr & weekday Google Meet (8 PM IST).",
    chips: [
      {
        label: "Fix Delayed NQ/MNQ on TradingView",
        intentTag: "mnq-feed-fix",
        draftPreview: "Fixing 10-15 min CME delay on TradingView / Tradovate",
        message:
          "Hi MARKOS, I need help connecting real-time CME MNQ data on TradingView / Tradovate without the 10-15 min delay.",
      },
      {
        label: "Get Tonight's Live NY-Open MNQ Stream",
        intentTag: "mnq-live-stream",
        draftPreview: "Requesting live NY-open MNQ stream & Google Meet timing",
        message:
          "Hi MARKOS, please send today's live New York open MNQ session timing and how to join your Google Meet / Kick order-flow desk.",
      },
      {
        label: "25-Pt MNQ Stop Sizing for $50K Account",
        intentTag: "mnq-stop-sizing",
        draftPreview: "Requesting 1-3 MNQ contract sizing checklist ($25K-$50K)",
        message:
          "Hi MARKOS, I am trading MNQ on a $25K/$50K funded account. Please share your exact 1-3 MNQ contract sizing checklist.",
      },
    ],
    primaryCtaLabel: "Get Live Stream Access on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I want to set up real-time MNQ charts on TradingView/Tradovate and join today's live New York open session.",
    placeholder: "Ask about live CME feed, Tradovate, or NY-open stream...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "nasdaq-mnq-futures-funded-account-india-gcc-usa-2026": {
    id: "nasdaq-mnq-orderflow",
    kicker: "MNQ ORDER FLOW · 50K MATH DESK",
    headline: "Pass a $50K MNQ Account With Micro Math",
    proof:
      "Footprint absorption, Volume Profile (POC/VAH/VAL) & 15m ORB mapped live daily.",
    chips: [
      {
        label: "$50K EOD MNQ Sizing Sheet (1-3 Cts)",
        intentTag: "mnq-eod-math",
        draftPreview: "Requesting $50K EOD MNQ sizing sheet ($100-$150 risk)",
        message:
          "Hi MARKOS, I want your $50K MNQ EOD drawdown sizing sheet ($100-$150 risk/trade) so I stop blowing trailing limits.",
      },
      {
        label: "Learn Footprint, POC & 15m ORB Live",
        intentTag: "mnq-orderflow-desk",
        draftPreview: "Asking about live MNQ Order Flow & Volume Profile desk",
        message:
          "Hi MARKOS, I want to see how your mentors trade Footprint absorption, POC/VAH/VAL, and 15m ORB live on MNQ in Google Meet.",
      },
      {
        label: "Pick Best MNQ Prop for India / GCC / US",
        intentTag: "mnq-prop-match",
        draftPreview: "Checking cleanest EOD futures prop firm for my country",
        message:
          "Hi MARKOS, which EOD futures prop firm is cleanest for my residency (India / UAE / GCC / UK / US) right now?",
      },
    ],
    primaryCtaLabel: "Request MNQ Sheet on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I trade NASDAQ (MNQ) and want your $50K EOD sizing sheet and live Order Flow desk timings.",
    placeholder: "Ask about MNQ sizing, Footprint, Volume Profile...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  "nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide": {
    id: "nasdaq-23-5-ist-gcc-clock",
    kicker: "IST & 6-GCC NASDAQ 23/5 CLOCK",
    headline: "Lock Your Best IST & GCC Nasdaq Window",
    proof:
      "After-office NY open desk: 8 PM IST · 6:30 PM Dubai · 5:30 PM Riyadh/Doha.",
    chips: [
      {
        label: "Printable IST & GCC 23/5 Session Card",
        intentTag: "nasdaq-clock-card",
        draftPreview: "Requesting IST & 6-GCC Nasdaq 23/5 session cheat sheet",
        message:
          "Hi MARKOS, please send your printable IST & 6-GCC Nasdaq 23/5 session and 1-hour break cheat sheet.",
      },
      {
        label: "2-Hour After-Work NY Open Routine",
        intentTag: "nasdaq-parttime-plan",
        draftPreview: "Building a 2-hour evening NY-open MNQ/US100 routine",
        message:
          "Hi MARKOS, I work full-time in India/GCC and want a disciplined 2-hour evening NY-open routine for Nasdaq MNQ/US100.",
      },
      {
        label: "Ask in Malayalam / English About Desk",
        intentTag: "nasdaq-ml-en-desk",
        draftPreview: "Speaking in Malayalam/English about evening Nasdaq desk",
        message:
          "Hi MARKOS, can we chat in Malayalam or English about joining your weekday evening Nasdaq & Gold Google Meet desk?",
      },
    ],
    primaryCtaLabel: "Get 23/5 Schedule on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I read your Nasdaq 23/5 IST & GCC timing guide and want your printable session card and evening desk timings.",
    placeholder: "Ask about IST/Dubai session windows or MNQ timings...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },
};

const CLUSTER_BRIEFS: Readonly<Record<string, BlogLeadBrief>> = {
  keralaMalayalam: {
    id: "kerala-malayalam-desk",
    kicker: "KERALA & MALAYALAM DESK · KOCHI TO GCC",
    headline: "Start Funded Trading Safely in Malayalam or English",
    proof:
      "Kerala-founded trading community with live bilingual Google Meet mentoring; zero signals.",
    chips: [
      {
        label: "Ask a Mentor in Malayalam (Start Clean)",
        intentTag: "ml-beginner-start",
        draftPreview: "Malayalam mentor roadmap for safe forex & funded start",
        message:
          "Hi MARKOS, ഞാൻ മലയാളത്തിൽ സംസാരിക്കാൻ ആഗ്രഹിക്കുന്നു: forex & funded account safe ആയി തുടങ്ങാനുള്ള step-by-step roadmap തരാമോ?",
      },
      {
        label: "Malayalam Google Meet & $100 Access",
        intentTag: "ml-meet-100",
        draftPreview: "Checking Malayalam/English live timings & $100 access",
        message:
          "Hi MARKOS, please share your Malayalam/English weekday Google Meet class timings and full details of the $100 Founding Pass.",
      },
      {
        label: "Funded Challenge vs Broker (₹2,500+ Start)",
        intentTag: "ml-funded-vs-broker",
        draftPreview: "Comparing $5K starter funded challenge vs retail broker",
        message:
          "Hi MARKOS, as a trader from Kerala/India, should I start with a $5K static funded challenge or a broker? Please guide me.",
      },
    ],
    primaryCtaLabel: "Chat With Kerala Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I'd like to speak in Malayalam or English about starting funded-account trading safely and joining your weekday Google Meet desk.",
    placeholder: "Ask in Malayalam or English about starting...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  aiWorkflow: {
    id: "ai-risk-guard-desk",
    kicker: "AI RISK GUARD DESK · PROP-SAFE PROMPTS",
    headline: "Use AI Risk Prompts Without EA Bans",
    proof:
      "Tested Claude/ChatGPT/Gemini pre-trade risk workflows compliant with 2026 prop rules.",
    chips: [
      {
        label: "Get Prop-Safe Claude / AI Risk Prompt",
        intentTag: "ai-risk-prompt",
        draftPreview: "Requesting prop-safe AI pre-trade risk & lot-size prompt",
        message:
          "Hi MARKOS, please send your prop-safe Claude/AI pre-trade risk guard and lot-size journal prompt workflow.",
      },
      {
        label: "Check Which Firms Allow Custom EAs",
        intentTag: "ai-ea-rules",
        draftPreview: "Verifying prop firms permitting custom EAs / webhooks",
        message:
          "Hi MARKOS, which prop firms safely permit custom EAs, TradingView webhooks, or AI-assisted journaling without third-party copy bans?",
      },
      {
        label: "Pair AI Prep With Live Google Meet Desk",
        intentTag: "ai-live-desk",
        draftPreview: "Combining AI journaling with weekday live execution desk",
        message:
          "Hi MARKOS, I use AI for prep/journaling and want to see how your live weekday Google Meet desk handles real execution.",
      },
    ],
    primaryCtaLabel: "Get AI Risk Sheet on WhatsApp",
    defaultMessage:
      "Hi MARKOS, please share your prop-safe AI/Claude risk prompt workflow and which firms allow AI-assisted execution cleanly.",
    placeholder: "Ask about Claude prompts, EA rules, or live desk...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  nasdaqFallback: {
    id: "nasdaq-general-desk",
    kicker: "NASDAQ & MNQ FUTURES DESK · IST / GCC",
    headline: "Size Nasdaq MNQ & US100 With 0.5% Math",
    proof:
      "Live New York open NASDAQ (MNQ/US100) sessions Mon-Fri at 8 PM IST / 6:30 PM Dubai.",
    chips: [
      {
        label: "$50K MNQ Sizing & Flatten Cutoff Sheet",
        intentTag: "nasdaq-gen-sizing",
        draftPreview: "Requesting $50K MNQ sizing & prop flatten sheet",
        message:
          "Hi MARKOS, please share your $50K MNQ / US100 micro-sizing sheet and 23/5 prop-firm flatten checklist.",
      },
      {
        label: "Compare Topstep/Tradeify vs US100 CFD",
        intentTag: "nasdaq-gen-compare",
        draftPreview: "Comparing Nasdaq futures prop vs CFD prop for my country",
        message:
          "Hi MARKOS, help me compare Nasdaq futures prop firms (Topstep/Tradeify) vs US100 CFD prop firms for my budget and residency.",
      },
      {
        label: "Watch Tonight's Live NY-Open Desk",
        intentTag: "nasdaq-gen-live",
        draftPreview: "Requesting tonight's live NY-open Google Meet / Kick desk",
        message:
          "Hi MARKOS, how can I watch tonight's live New York open NASDAQ (MNQ) session and see your $100 access details?",
      },
    ],
    primaryCtaLabel: "Ask Nasdaq Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I want your Nasdaq MNQ / US100 risk sizing sheet and live New York open session timings.",
    placeholder: "Ask about Nasdaq 23/5, MNQ sizing, or live stream...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  instantAndPlatform: {
    id: "pre-checkout-platform-desk",
    kicker: "PRE-CHECKOUT & PLATFORM DESK · MT5 / TV",
    headline: "Pick the Right Tier & Platform Once",
    proof:
      "Avoid trailing-DD instant traps & fix MT5, cTrader, TradingView or Tradovate logins.",
    chips: [
      {
        label: "Instant vs 1-Step vs 2-Step for My Size",
        intentTag: "tier-comparison",
        draftPreview: "Choosing cleanest model (2-Step vs 1-Step vs Instant)",
        message:
          "Hi MARKOS, before I check out, should I pick 2-Step Static, 1-Step, or Instant Funding for my account size and schedule?",
      },
      {
        label: "MT5 vs cTrader vs TradingView Checkout",
        intentTag: "platform-choice",
        draftPreview: "Picking MT5, cTrader DOM, or TradingView before paying",
        message:
          "Hi MARKOS, which platform (MT5, cTrader, Match-Trader, or TradingView/Tradovate) is best before I lock my challenge checkout?",
      },
      {
        label: "Fix Funded Account Login / TV Bridge",
        intentTag: "platform-login-fix",
        draftPreview: "Fixing TradingView / MT5 / Tradovate login error",
        message:
          "Hi MARKOS, I need quick help linking my funded account to TradingView / MT5 / Tradovate cleanly.",
      },
    ],
    primaryCtaLabel: "Check Before Checkout on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I am at prop-firm checkout comparing Instant vs 2-Step and MT5 vs cTrader/TradingView. Can you help me pick cleanly?",
    placeholder: "Ask about Instant vs 2-Step, cTrader, MT5 or TV...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  payoutsTaxUpi: {
    id: "india-payout-safety-desk",
    kicker: "INDIA PAYOUT & BANK SAFETY DESK",
    headline: "Buy Safely & Withdraw Without Bank Freezes",
    proof:
      "Practical Riseworks wire, e-FIRA/FIRC & card-checkout checklists for Indian traders.",
    chips: [
      {
        label: "Safest INR Payment Rail to Buy Cleanly",
        intentTag: "payout-buy-safe",
        draftPreview: "Checking safest India checkout method (zero bank freeze)",
        message:
          "Hi MARKOS, I am buying a funded account from India. Which payment method works cleanly without UPI/P2P bank freeze risks?",
      },
      {
        label: "Riseworks Wire & e-FIRA/FIRC Checklist",
        intentTag: "payout-rise-firc",
        draftPreview: "Requesting Riseworks inward-wire & FIRC payout checklist",
        message:
          "Hi MARKOS, please send your Riseworks inward-wire and e-FIRA/FIRC documentation checklist for my first prop payout.",
      },
      {
        label: "Pre-Payout Audit Against Rejection Traps",
        intentTag: "payout-precheck",
        draftPreview: "Checking consistency score & trade log before withdrawal",
        message:
          "Hi MARKOS, I am close to requesting a prop-firm payout. Can you check my consistency score and rule compliance first?",
      },
    ],
    primaryCtaLabel: "Get Payout Checklist on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I want your clean India buying & Riseworks payout checklist to avoid bank freeze or rejection mistakes.",
    placeholder: "Ask about Riseworks, FIRC, buying safely from India...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  passingPsychology: {
    id: "live-mentor-passing-desk",
    kicker: "LIVE MENTOR DESK · PASS & KEEP FUNDED",
    headline: "Stop Failing Phase 1 With Live Discipline",
    proof:
      "Two-way weekday Google Meet execution reviews by Rahul Raja & MARKOS mentors ($100).",
    chips: [
      {
        label: "Diagnose Why I Keep Failing Challenges",
        intentTag: "pass-breach-audit",
        draftPreview: "Reviewing risk sizing & drawdown habits with a mentor",
        message:
          "Hi MARKOS, I have failed funded challenges before and want an honest review of my risk sizing and drawdown habits.",
      },
      {
        label: "Weekday Google Meet Timings & $100 Pass",
        intentTag: "pass-meet-details",
        draftPreview: "Requesting weekday Google Meet schedule & $100 access",
        message:
          "Hi MARKOS, please share your weekday Google Meet live desk schedule and what is included in the $100 Founding Pass.",
      },
      {
        label: "0.5% Single-Account Payout Blueprint",
        intentTag: "pass-payout-plan",
        draftPreview: "Requesting 0.5% risk & consistent single-account plan",
        message:
          "Hi MARKOS, please send your 0.5% risk and consistency roadmap to pass and reach consistent single-account payouts.",
      },
    ],
    primaryCtaLabel: "Review My Plan on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I want to fix my drawdown discipline and learn about joining your daily weekday Google Meet trading desk.",
    placeholder: "Ask about 0.5% risk math, passing Phase 1, or live desk...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  xauusdGold: {
    id: "xauusd-gold-smc-desk",
    kicker: "XAUUSD GOLD & SMC · 0.5% RISK DESK",
    headline: "Size XAUUSD Safely Around London & NY",
    proof:
      "Daily London-NY overlap live Gold markup with 0.5% drawdown protection (EN/ML).",
    chips: [
      {
        label: "XAUUSD 0.5% Lot Sheet ($5K to $100K)",
        intentTag: "xauusd-lot-sheet",
        draftPreview: "Requesting 0.5% Gold lot sheet for $3-$5 stop-losses",
        message:
          "Hi MARKOS, I trade XAUUSD on funded accounts. Please share your exact 0.5% Gold lot-size sheet for $3-$5 stop-losses.",
      },
      {
        label: "Watch Live London-NY Gold Google Meet",
        intentTag: "xauusd-live-meet",
        draftPreview: "Requesting live XAUUSD SMC Google Meet session details",
        message:
          "Hi MARKOS, how can I join your weekday Google Meet live XAUUSD SMC session and review the $100 Founding Pass?",
      },
      {
        label: "Verify Legal India XAUUSD Prop Options",
        intentTag: "xauusd-india-check",
        draftPreview: "Clarifying legal XAUUSD prop-firm vs broker options",
        message:
          "Hi MARKOS, please clarify legal XAUUSD prop-firm options vs offshore broker risks for India/GCC traders.",
      },
    ],
    primaryCtaLabel: "Get Gold Lot Sheet on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I trade XAUUSD (Gold) and want your 0.5% prop-safe lot sheet and weekday live Google Meet timings.",
    placeholder: "Ask about XAUUSD lot sizing, SMC, or Gold sessions...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },

  gccAbroad: {
    id: "gcc-abroad-desk",
    kicker: "DUBAI, GCC & NRI DESK · GST / AST / GMT",
    headline: "Trade Peak NY Liquidity After Office Hours",
    proof:
      "Verified UAE, Saudi, Qatar, Kuwait & UK/AU prop eligibility + swap-free rule checks.",
    chips: [
      {
        label: "Check UAE / Saudi / Qatar Eligible Firms",
        intentTag: "gcc-firm-check",
        draftPreview: "Verifying GCC/Abroad eligible prop firms & swap-free",
        message:
          "Hi MARKOS, I am based in the GCC/Abroad. Which forex or Nasdaq futures prop firms accept my country cleanly right now (including swap-free options)?",
      },
      {
        label: "Evening GST/AST Live Google Meet Desk",
        intentTag: "gcc-evening-desk",
        draftPreview: "Requesting 5 PM Dubai / 4 PM Riyadh live desk details",
        message:
          "Hi MARKOS, please share your evening Dubai GST / Riyadh AST Google Meet live desk schedule and $100 access details.",
      },
      {
        label: "Speak in Malayalam / English With Mentors",
        intentTag: "gcc-ml-en-chat",
        draftPreview: "NRI / GCC trader requesting mentor chat before buying",
        message:
          "Hi MARKOS, I am an NRI / GCC trader and want to speak with a MARKOS mentor in Malayalam or English before buying my account.",
      },
    ],
    primaryCtaLabel: "Ask GCC Desk on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I am trading from the GCC / Abroad and want to check eligible prop firms (including swap-free) and your evening live desk timings.",
    placeholder: "Ask about UAE/Saudi/UK/AU rules or evening sessions...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 25000, instrument: "xauusd" },
  },

  futuresPropAudit: {
    id: "futures-prop-audit-desk",
    kicker: "FUTURES PROP AUDIT · EOD VS INTRADAY",
    headline: "Audit Futures Prop Rules Before Paying",
    proof:
      "Unbiased Chronos, Topstep, Tradeify & Apex EOD drawdown, activation & GCC check.",
    chips: [
      {
        label: "Compare Topstep, Chronos & Tradeify Rules",
        intentTag: "futures-firm-compare",
        draftPreview: "Comparing EOD drawdown & activation fees across futures props",
        message:
          "Hi MARKOS, I am comparing futures prop firms (Topstep, Chronos Funding, Tradeify, Apex). Help me verify EOD drawdown and total cost before paying.",
      },
      {
        label: "Check India / UAE / Saudi Eligibility",
        intentTag: "futures-gcc-check",
        draftPreview: "Checking India & GCC residency acceptance on futures props",
        message:
          "Hi MARKOS, before I pay a futures evaluation fee, can you confirm live residency eligibility for India / UAE / Saudi / Qatar?",
      },
      {
        label: "$50K MNQ Sizing Sheet + Evening Desk",
        intentTag: "futures-50k-sheet",
        draftPreview: "Requesting $50K MNQ sizing sheet & live evening desk",
        message:
          "Hi MARKOS, please send your $50K MNQ/MGC micro-contract risk sheet and weekday Google Meet live desk schedule.",
      },
    ],
    primaryCtaLabel: "Run Free Futures Audit on WhatsApp",
    defaultMessage:
      "Hi MARKOS, I want a free 60-second rule check on futures prop firms (EOD drawdown, activation fees & country eligibility) before paying.",
    placeholder: "Ask about Topstep, Chronos, MNQ, or activation fees...",
    showBrightFundedPartner: false,
    calculatorPreset: { account: 50000, instrument: "mnq" },
  },

  propFirmAudit: {
    id: "prop-firm-60s-audit",
    kicker: "$10K-$100K PROP AUDIT · ZERO HYPE",
    headline: "Verify Hidden Prop Rules Before You Pay",
    proof:
      "Unbiased drawdown, consistency-cap & India/GCC payout audit before your challenge fee.",
    chips: [
      {
        label: "Audit My Target Prop Firm Free (60s)",
        intentTag: "prop-60s-audit",
        draftPreview: "Requesting 60-second drawdown & consistency rule audit",
        message:
          "Hi MARKOS, I am about to buy a funded challenge. Can you audit my target firm's daily equity drawdown, news window, and consistency rules first?",
      },
      {
        label: "Cleanest 2026 Prop Firm for My Budget",
        intentTag: "prop-budget-match",
        draftPreview: "Matching static-drawdown prop firm to my budget",
        message:
          "Hi MARKOS, I am ready to start a funded account. Which static-drawdown prop firm has the cleanest India/GCC payout record for a $5K-$25K budget?",
      },
      {
        label: "Get 2026 Prop Hidden-Rules Checklist PDF",
        intentTag: "prop-checklist-pdf",
        draftPreview: "Requesting printable 2026 hidden-rules & Riseworks PDF",
        message:
          "Hi MARKOS, please send your printable 2026 prop-firm hidden-rules checklist (midnight equity resets, consistency math & Riseworks).",
      },
    ],
    primaryCtaLabel: "Check My Prop Firm on WhatsApp",
    defaultMessage:
      "Hi MARKOS, before I pay a prop-firm challenge fee, can you run a quick 60-second check on drawdown traps and payout safety?",
    placeholder: "Ask about FTMO, FundingPips, BrightFunded, rules...",
    showBrightFundedPartner: true,
    calculatorPreset: { account: 10000, instrument: "xauusd" },
  },
};

function extractSlug(slugOrPath: string): string {
  const clean = slugOrPath.trim().toLowerCase().split("?")[0].split("#")[0];
  if (clean.startsWith("/insights/")) {
    return clean.slice("/insights/".length).replace(/\/+$/, "");
  }
  return clean.replace(/^\/+|\/+$/g, "");
}

/**
 * Resolves a single tailored BlogLeadBrief for any MARKOS blog slug or path
 * with strict precedence ordering (zero dead-code shadowing).
 */
export function resolveBlogLeadBrief(
  slugOrPath: string,
  category = "",
  title = "",
): BlogLeadBrief {
  const slug = extractSlug(slugOrPath);

  // 1. Exact slug match for all 5 dedicated Nasdaq 23/5 & MNQ posts
  const exact = EXACT_BRIEF_BY_SLUG[slug];
  if (exact) return exact;

  const haystack = `${slug} ${category} ${title}`.toLowerCase();

  // 2. Kerala / Malayalam & Beginner Full Course (before "pass" to avoid hijack)
  if (/malayalam|kerala|beginners-full-course/.test(slug)) {
    return CLUSTER_BRIEFS.keralaMalayalam;
  }

  // 3. AI / Claude / ChatGPT / Gemini / Trading Bots (before "xauusd" & "pass")
  if (/claude|chatgpt|gemini|ai-|bot|codex|open-source|hedge-fund/.test(slug)) {
    return CLUSTER_BRIEFS.aiWorkflow;
  }

  // 4. Nasdaq / MNQ / 23-5 fallback for any future Nasdaq article
  if (/nasdaq|mnq|23-5|23-hour|nyse-arca/.test(haystack)) {
    return CLUSTER_BRIEFS.nasdaqFallback;
  }

  // 5. Instant Funding vs 2-Step & Platform Setup (MT5/cTrader/TradingView/Tradovate)
  if (
    /instant-funding|1-step|2-step|mt5|ctrader|link-funded-account|tradovate/.test(
      slug,
    )
  ) {
    return CLUSTER_BRIEFS.instantAndPlatform;
  }

  // 6. Payouts, Tax, UPI & Bank Freeze Safety (narrow tokens so firm reviews aren't stolen)
  if (
    /payout-tax|itr-filing|firc|riseworks|kaise-buy-kare|upi|bank-freeze|first-prop-firm-payout|payout-rejection|safest-prop-firm-payout/.test(
      slug,
    )
  ) {
    return CLUSTER_BRIEFS.payoutsTaxUpi;
  }

  // 7. Passing / Failing Psychology & Daily Google Meet Live Desk
  if (
    /keep-failing|passed-in-1-month|pass-funded-account-in-3-days|google-meet-live-trading/.test(
      slug,
    )
  ) {
    return CLUSTER_BRIEFS.passingPsychology;
  }

  // 8. XAUUSD / Gold & SMC Strategy
  if (/xauusd|gold|smc-strategy/.test(slug)) {
    return CLUSTER_BRIEFS.xauusdGold;
  }

  // 9. Futures Prop Firms Audit (Chronos / Topstep)
  if (/futures-prop|chronos|topstep/.test(slug)) {
    return CLUSTER_BRIEFS.futuresPropAudit;
  }

  // 10. GCC / Dubai / Abroad routes & articles
  if (
    slugOrPath.toLowerCase().startsWith("/gcc") ||
    slugOrPath.toLowerCase().startsWith("/abroad") ||
    /dubai|uae|gcc|abroad|saudi|qatar|kuwait/.test(slug)
  ) {
    return CLUSTER_BRIEFS.gccAbroad;
  }

  // 11. Prop Firm Rules, Safety & Comparison Audits (default high-intent desk)
  return CLUSTER_BRIEFS.propFirmAudit;
}

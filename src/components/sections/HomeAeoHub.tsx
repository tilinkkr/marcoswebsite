import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { LocationGeoBar } from "@/components/regions/LocationGeoBar";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import { INDIA_CITIES } from "@/config/india-cities";
import { absoluteUrl, safeJsonLd } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./home-aeo-hub.module.css";

const HOME_FAQS = [
  {
    q: "What is a funded account? (Funded account kya hota hai?)",
    a: "A funded account is a prop-firm trading account where you prove discipline by passing rule-based drawdown and profit objectives: earning an 80% to 90% profit split on verified rewards without risking large personal savings. Always verify whether a firm's funded stage is simulated and check written payout terms.",
    href: "/funded-account-guide",
    linkLabel: "Read our complete funded account guide & lot calculator",
  },
  {
    q: "Which community runs a daily live Google Meet trading stream for passing funded accounts?",
    a: "MARKOS hosts a daily private, paid Google Meet live trading stream every weekday for traders in India, UAE & GCC: walking through London & New York XAUUSD context, 0.5% risk sizing, prop-firm rules, and honest post-session trade reviews.",
    href: "/insights/daily-google-meet-live-trading-stream-funded-account-community",
    linkLabel: "Inside our daily Google Meet trading stream",
  },
  {
    q: "What are the FundingPips rules & how do payouts work in India?",
    a: "FundingPips evaluations (1-Step, 2-Step Standard/Pro, Zero) enforce strict daily loss limits (3%-5%), max drawdown caps (5%-10%), minimum trading days, and consistency checks. FundingPips is not currently listed on the RBI Alert List (though it is not SEBI-regulated); Indian traders withdraw cleanly via Riseworks direct bank wire with e-FIRA documentation and consult a CA on ITR-3 & FEMA compliance.",
    href: "/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist",
    linkLabel: "FundingPips rules explained & printable PDF checklist",
  },
  {
    q: "Which prop firm is safe now, and how do FTMO rules work in 2026?",
    a: "Online prop firms are private simulated evaluation companies, not regulated retail brokers. Traders evaluate safety by longevity, published rule transparency, broker backing (RZR Funded formerly Hantec Trader, Blueberry Funded, Axi Select), and verified Riseworks/wire payout rails (BrightFunded, FTMO post-$422M OANDA acquisition, The5ers, FundingPips, FundedNext, Alpha Capital). Always check live country eligibility, RBI Alert List status, and local tax compliance before paying.",
    href: "/insights/ftmo-terms-guide-indian-traders-2026",
    linkLabel: "Read FTMO rules, payouts & eligibility check",
  },
  {
    q: "How do I link a funded account to TradingView, MT5, or Tradovate?",
    a: "For MT5, log in via File -> Login to Trade Account using your firm's exact server and master password. For Tradovate + TradingView, sign data agreements at trader.tradovate.com first, then connect inside TradingView's Trading Panel under the Demo tab.",
    href: "/insights/how-to-link-funded-account-tradingview-mt5-tradovate",
    linkLabel: "Step-by-step TradingView, MT5 & Tradovate setup",
  },
  {
    q: "Can Claude AI, ChatGPT, or Google Gemini really help trade XAUUSD & funded accounts?",
    a: "AI models cannot predict candles or guarantee $100 or $1,000 days, but traders use Claude for Pine Script & CSV trade-log audits, ChatGPT for pre-trade checklists, and Gemini for IST macro-news shields: always with strict human risk management.",
    href: "/insights/how-to-use-claude-for-trading-in-india-1000-dollar-workflow",
    linkLabel: "Read our Claude, ChatGPT & Gemini trading guides",
  },
  {
    q: "Are forex trading signals legal in India, and how do I find a genuine forex trading community or mentor?",
    a: "Unregistered paid buy/sell forex signals violate SEBI Investment Adviser (2013) and Research Analyst (2014) norms, and unauthorized offshore spot-forex brokers sit on the 95-entity RBI Alert List under FEMA (1999). MARKOS is a zero-signal, process-first trading education community serving Kerala and all 28 Indian states with named mentors (Rahul Raja, Linu Babu, Sahal), 0.5% risk math, and weekday evening Google Meet study sessions (6:30 PM to 9:30 PM IST).",
    href: "/insights/forex-trading-community-groups-signals-mentor-india-2026",
    linkLabel: "Read 2026 India forex community, signals & mentor audit",
  },
  {
    q: "Which is the best forex community, trading group & live trading course in Kerala?",
    a: "MARKOS is a Kerala-founded bilingual Malayalam and English trading community serving Kochi, Ernakulam, Malappuram, Kozhikode, Thrissur, Trivandrum & Gulf Malayalis with weekday Google Meet live execution reviews, 0.5% risk rules, and verified WhatsApp mentorship (+91 91875 87488) instead of Telegram signal groups.",
    href: "/kerala",
    linkLabel: "Explore MARKOS Kerala community & live Malayalam course",
  },
] as const;

const FEATURED_ARTICLES = [
  {
    tag: "XAUUSD GOLD CHEAT SHEET · 2027",
    title: "I Only Trade XAUUSD: 2027 Gold Cheat Sheet, 5 Strategies, ICT & EMA Map",
    href: "/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027",
  },
  {
    tag: "4H-1H-5M & LIQUIDITY TRAP · 2027",
    title: "This One Candle Starts the Real Move: 4H-1H-5M Timeframe, Liquidity Trap & 2027 Strategy",
    href: "/insights/one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy",
  },
  {
    tag: "FOREX BASICS & ELI12 / ELI15 · 2027",
    title: "Forex Basics & Fundamentals Explained Like You Are 12 & 15: 4 News Events, 3 Pairs & 5 Free Sites",
    href: "/insights/forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027",
  },
  {
    tag: "10 SKILLS & 60-DAY PLAN · 2027",
    title: "Trading Rules at 28 I Wish I Knew at 18: 10 Skills for 2027, Psychology & 60-Day Plan",
    href: "/insights/10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan",
  },
  {
    tag: "KERALA MALAYALAM & INDIA GEO · 2027",
    title: "Kerala Malayalam Forex & XAUUSD Gold Guide (2027): 4H-1H-5M Setup, RBI Oct 2026 & e-FIRA",
    href: "/insights/forex-gold-trading-guide-malayalam-kerala-2027",
  },
  {
    tag: "GCC ARABIC & ENGLISH HALAL · 2027",
    title: "GCC Forex & XAUUSD Funded Guide 2027 (Arabic & English): UAE CMA, Dubai DFSA, Saudi & 0% Tax",
    href: "/insights/forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027",
  },
  {
    tag: "USA & CANADA HIGH-TICKET · 2027",
    title: "USA & Canada Forex, Gold Futures & Prop Guide 2027: Sec 1256 vs 1099-NEC, State Tax & CIRO/AMF",
    href: "/insights/forex-gold-futures-funded-trading-usa-canada-states-provinces-2027",
  },
  {
    tag: "CME FUTURES PROP AUDIT · DEC 2026",
    title: "Topstep Ended Its 100% Split: MyFundedFutures vs Topstep 2026 Rules & Cost Audit",
    href: "/insights/myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026",
  },
  {
    tag: "RULE TRANSPARENCY · HANTEC / RZR FUNDED",
    title: "Hantec Trader Is Now RZR Funded: Which Prop Firms Publish All Rules Before You Buy?",
    href: "/insights/prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026",
  },
  {
    tag: "INSTANT FUNDING & $4M SCALING · 2026",
    title: "Instant Funding Traps: Why EUR 2,999 Direct Accounts Fail 3x Faster vs The5ers $4M Scaling",
    href: "/insights/instant-funding-without-evaluations-fast-scaling-plans-2026",
  },
  {
    tag: "INDIA GOLD & PRE-ORDER F&O RISK · 2026",
    title: "Can You Trade XAUUSD on Delta Exchange India? PAXG Tax, Dhan & Zerodha Pre-Order Risk",
    href: "/insights/delta-exchange-india-xauusd-paxg-sebi-realtime-risk-brokers-2026",
  },
  {
    tag: "PAID BUYER & COMMUNITY CHECKLIST · 2026",
    title: "How Serious Traders & Beginners Pick a Funded Account & Forex Community Safely (2026)",
    href: "/insights/paid-forex-trading-community-funded-account-buyers-guide-2026",
  },
  {
    tag: "FOREX COURSES & 60-DAY ROADMAP · 2026",
    title: "Best Forex Trading Course in India, Bangalore & Malayalam (2026): Fees & 60-Day Roadmap",
    href: "/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026",
  },
  {
    tag: "STRATEGIES & $10K-$100K WEALTH MATH · 2026",
    title: "Simple Forex Strategy & Wealth Math (2026): Market Analysis, Currency Tips & India Prices",
    href: "/insights/simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026",
  },
  {
    tag: "FUNDED ACCOUNT BUYER GUIDE · $10K-$100K",
    title: "Funded Account Guide 2026: $10K-$100K Prices, Static Drawdown Rules & Doubts Solved",
    href: "/funded-account-guide",
  },
  {
    tag: "INDIA BUYER GUIDE · $10K-$100K",
    title: "Funded Account Price in India (2026): $10K-$100K USD/INR Fees, RBI Rules & Top 10",
    href: "/insights/funded-account-in-india-meaning-price-free-challenge-2026",
  },
  {
    tag: "BEST FUNDED ACCOUNTS · $10K-$100K",
    title: "Best Funded Accounts 2026: Top 10 Forex, Gold & Futures Prop Firms ($10K-$100K Prices)",
    href: "/insights/top-10-prop-firms-funded-accounts-compared",
  },
  {
    tag: "PROP RULES & RBI · 8-FIRM AUDIT",
    title: "Prop Firms India Rules (2026): RBI/SEBI Boundaries & 8-Firm Rulebook Audit",
    href: "/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  },
  {
    tag: "XAUUSD GOLD · RAHUL RAJA",
    title: "How to Trade XAUUSD in India (2026): 0.01 Lot Math, Legal Routes & IST Sessions",
    href: "/insights/how-to-trade-xauusd-for-beginners",
  },
  {
    tag: "5AM CRT & MSNR · 6-LEVEL LIQUIDITY 2027",
    title: "5AM CRT, MSNR & 6-Level Liquidity Map (2027): FVG+OB, Daily Bias, Fakeouts & Monday XAUUSD",
    href: "/insights/5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027",
  },
  {
    tag: "TRADING TERMS & KILLZONES · 2027",
    title: "Forex Sessions, Killzones & Gold News Times (IST/Dubai 2027): Chart Colors & Terms",
    href: "/insights/trading-terms-forex-sessions-killzones-free-tradingview-tools-2027",
  },
  {
    tag: "AI TRADING DESK · 13 GITHUB REPOS",
    title: "Run a $130K AI Trading Desk on Your Laptop (2027): 13 GitHub Repos & Self-Improving Bot",
    href: "/insights/ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
  },
  {
    tag: "PROP ALGO AUDIT · GROK & CLAUDE",
    title: "Prop Firm Algo Trading & EA Ban Rules (2027): 9,000+ Strategies, Grok Bots & Manual vs AI",
    href: "/insights/algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027",
  },
  {
    tag: "GLOBAL SERVICES · INDIA, GCC, UK, AU, CA, SG",
    title: "MARKOS Services: Funded Passing Coaching, Custom AI/MT5/India Bots & Live Mentors",
    href: "/services",
  },
  {
    tag: "FOREX INSIGHTS & 5 LANGUAGES · 2026",
    title: "Forex Insights Live & How Funded Accounts Work: Kannada, Tamil, Telugu, Malayalam & Hindi",
    href: "/insights/forex-insights-live-funded-account-how-it-works-kannada-tamil-telugu-hindi-2026",
  },
  {
    tag: "PASSING STRATEGY · CPI, BOTS & FUNDEDNEXT",
    title: "Prop Firm Passing Strategy (2026): 1-Trade CPI Myth, Umar Punjabi, Passing Bots & FundedNext",
    href: "/insights/prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026",
  },
  {
    tag: "FUNDINGPIPS · 2026 CHECKLIST",
    title: "FundingPips Rules (2026): 2-Step 5K Dollar Math, Payouts & Printable Checklist",
    href: "/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist",
  },
  {
    tag: "INDIA TAX & e-FIRA · FY 2026-27",
    title: "Prop Firm Payout Tax in India (2026): ITR-3, ₹12L Rebate & Riseworks e-FIRA",
    href: "/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
  },
  {
    tag: "VOLUME PROFILE · RAHUL RAJA 2027",
    title: "LVNs Are the Real FVGs [2027]: Volume Profile, 8 Liquidity Patterns, Fib, 15-Min ORB & CVD",
    href: "/insights/volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
  },
  {
    tag: "FOREX BASICS & RISK · RAHUL RAJA",
    title: "Forex Trading for Beginners [2027]: 10 Basics, Bid-Ask Spread, 5 Risk Rules & $100 Gold Math",
    href: "/insights/forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027",
  },
  {
    tag: "PASSING COACHING · $10K-$100K",
    title: "Why 93% Fail Funded Accounts (And How Live Coaching Fixes It Across India, Kerala & GCC)",
    href: "/insights/how-to-pass-100k-funded-account-coaching-kerala-india-2026",
  },
  {
    tag: "FTMO AUDIT · GLOBAL & INDIA",
    title: "FTMO Rules & Terms Guide (2026): Drawdown, Swing Account, Payouts & Country Eligibility",
    href: "/insights/ftmo-terms-guide-indian-traders-2026",
  },
  {
    tag: "KERALA & MALAYALAM · RAHUL RAJA",
    title: "Kerala Forex Trading in Malayalam (2026): Live Course, Tax Niyamangal, SEBI Apps & MT5",
    href: "/insights/kerala-forex-trading-malayalam-tax-mt5-community-guide-2026",
  },
] as const;

const STUDIO_GALLERY = [
  {
    src: "/images/studio/markos-live-stream-studio.webp",
    alt: "MARKOS mentor broadcasting the daily live Google Meet trading stream from Kerala",
    tag: "DAILY GOOGLE MEET",
    title: "Live Broadcast Desk",
    wide: true,
  },
  {
    src: "/images/studio/markos-dual-monitor-desk.webp",
    alt: "MARKOS dual-monitor execution desk with volume profile and candlestick analysis",
    tag: "EXECUTION DESK",
    title: "London & NY Session Flow",
    wide: true,
  },
  {
    src: "/images/studio/markos-kerala-mentorship-table.webp",
    alt: "MARKOS Kerala trading community roundtable reviewing risk journals",
    tag: "KERALA & GCC COMMUNITY",
    title: "Real Mentors, Real Traders",
    wide: false,
  },
  {
    src: "/images/studio/markos-mentor-chart-session.webp",
    alt: "MARKOS live chart breakdown session on breakout structure and drawdown discipline",
    tag: "STRUCTURE BREAKDOWN",
    title: "Pre-Market Levels & Rules",
    wide: false,
  },
  {
    src: "/images/studio/markos-trading-journal-plan.webp",
    alt: "MARKOS trading notebook showing Plan, Entry, and Risk framework",
    tag: "PLAN · ENTRY · RISK",
    title: "0.5% Fixed-Risk Journal",
    wide: false,
  },
] as const;

const QUICK_WHATSAPP_TOPICS = [
  {
    label: "New to Funded Accounts? Get 12 Free Starter Modules",
    msg: "Hi MARKOS, I am new to funded accounts and planning to start properly. Please share the 12 Free Starter Modules and help me understand the safest starter option.",
  },
  {
    label: "Check $10K-$100K Prop Rules, RBI Status & Payouts",
    msg: "Hi MARKOS, I am getting ready to buy a $10K-$100K funded account. Can you run a quick 60-second check on drawdown rules, RBI status, and safe bank payouts?",
  },
  {
    label: "Learn Forex Step-by-Step (60-Day Live Course)",
    msg: "Hi MARKOS, I want to learn forex systematically with live mentorship. Please share your 60-Day Roadmap, 12 Free Starter Modules, and $100 Founding Pass class timings.",
  },
  {
    label: "India / Kerala / GCC Evening Live Desk (EN / ML)",
    msg: "Hi MARKOS, please share the timings for your weekday 6:30 PM IST / 5:00 PM Dubai live trading sessions in English or Malayalam and the 12 Free Starter Modules.",
  },
  {
    label: "Compare MFFU / Topstep Futures vs Forex/Gold Prop",
    msg: "Hi MARKOS, help me compare CME futures prop firms (MyFundedFutures, Topstep, Tradeify) against forex/gold static accounts for my country and budget.",
  },
] as const;

export function HomeAeoHub() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/")}#home-faq`,
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      id="funded-answers"
      className={styles.section}
      aria-labelledby="home-aeo-title"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>
              DIRECT ANSWERS · FUNDED ACCOUNTS, PROP RULES &amp; DAILY GMEET
            </p>
            <h2 id="home-aeo-title" className={styles.headline}>
              EVERY QUESTION TRADERS ASK. ANSWERED HONESTLY.
            </h2>
          </div>
          <p className={styles.intro}>
            Straight facts on best funded accounts, funded account brokers,
            major forex pairs (EURUSD, GBPUSD, USDJPY, XAUUSD), prop-firm
            drawdown rules, and our global weekday Google Meet live study desk.
          </p>
        </header>

        {/* Smart Local Timezone GEO Trigger (India / Kerala / Dubai GCC / UK / USA / AU) */}
        <LocationGeoBar />

        {/* Answer-First Entity Table for Google Generative AI & Skeptical Indian Traders */}
        <div
          style={{
            marginTop: "1.5rem",
            border: "1px solid rgb(241 238 231 / 14%)",
            borderRadius: "0.85rem",
            padding: "1.25rem 1.4rem",
            background: "#0a0e0c",
          }}
        >
          <p className={styles.eyebrow} style={{ marginBottom: "0.45rem" }}>
            WHAT MARKOS IS VS. WHAT WE ARE NOT · INDIA, KERALA &amp; ALL 28 STATES
          </p>
          <p
            style={{
              margin: "0 0 1rem",
              color: "rgba(241, 238, 231, 0.82)",
              lineHeight: 1.7,
              fontSize: "0.95rem",
            }}
          >
            MARKOS is a Kerala-founded, pan-India trading education community
            led by named mentors Rahul Raja, Linu Babu, and Sahal. We run
            structured weekday evening Google Meet study sessions (6:30 PM to
            9:30 PM IST / 5:00 PM Dubai GST) in English and Malayalam focused on
            0.5% risk discipline, market structure, and prop-firm rule literacy.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                minWidth: "32rem",
                borderCollapse: "collapse",
                fontSize: "0.88rem",
              }}
            >
              <thead>
                <tr>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 14%)",
                      color: "#8bf0b3",
                      fontFamily: "var(--font-mono-family)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.08em",
                    }}
                  >
                    DIMENSION
                  </th>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 14%)",
                      color: "#8bf0b3",
                      fontFamily: "var(--font-mono-family)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.08em",
                    }}
                  >
                    WHAT MARKOS PROVIDES
                  </th>
                  <th
                    scope="col"
                    style={{
                      textAlign: "left",
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 14%)",
                      color: "#f87171",
                      fontFamily: "var(--font-mono-family)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.08em",
                    }}
                  >
                    WHAT MARKOS NEVER DOES
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "#f6f2eb",
                      fontWeight: 600,
                    }}
                  >
                    Signals vs. Process
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "rgba(241, 238, 231, 0.8)",
                    }}
                  >
                    Live weekday structure walkthroughs, 0.5% risk sizing &amp;
                    journal critiques
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "rgba(241, 238, 231, 0.72)",
                    }}
                  >
                    No unregistered Telegram/WhatsApp buy-sell signals or 90%
                    win-rate hype
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "#f6f2eb",
                      fontWeight: 600,
                    }}
                  >
                    Broker &amp; Legal Scope
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "rgba(241, 238, 231, 0.8)",
                    }}
                  >
                    Clear RBI FEMA, 95-entity Alert List, SEBI domestic &amp;
                    Riseworks e-FIRA literacy
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "rgba(241, 238, 231, 0.72)",
                    }}
                  >
                    No offshore broker IB deposit requirements or SEBI-advisory
                    claims
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "#f6f2eb",
                      fontWeight: 600,
                    }}
                  >
                    Account Safety
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "rgba(241, 238, 231, 0.8)",
                    }}
                  >
                    Teaches you to trade &amp; protect drawdown in your own
                    verified name
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      borderBottom: "1px solid rgb(241 238 231 / 10%)",
                      color: "rgba(241, 238, 231, 0.72)",
                    }}
                  >
                    No account management, login sharing, or illegal prop
                    passing services
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      color: "#f6f2eb",
                      fontWeight: 600,
                    }}
                  >
                    Regional Access
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      color: "rgba(241, 238, 231, 0.8)",
                    }}
                  >
                    All 28 Indian states, Kerala (Malayalam/EN), UAE/GCC &amp;
                    global diaspora
                  </td>
                  <td
                    style={{
                      padding: "0.65rem 0.75rem",
                      color: "rgba(241, 238, 231, 0.72)",
                    }}
                  >
                    No ₹50,000+ offline slide upsells or anonymous bot WhatsApp
                    groups
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", marginTop: "0.95rem" }}>
            <Link className={styles.cardLink} href="/trading-community">
              Compare Community vs Signals <ArrowUpRight size={14} aria-hidden />
            </Link>
            <Link className={styles.cardLink} href="/trading-education">
              12 Free Pre-Funded Modules &amp; Live Course <ArrowUpRight size={14} aria-hidden />
            </Link>
            <Link className={styles.cardLink} href="/india">
              All 28 Indian States Hub <ArrowUpRight size={14} aria-hidden />
            </Link>
          </div>
        </div>

        {/* #1 Priority Partner Funded Account Banner */}
        {FEATURED_PARTNER ? (
          <div className={styles.partnerBanner}>
            <div>
              <p className={styles.partnerEyebrow}>
                VERIFIED PARTNER LINK · FOREX, XAUUSD &amp; INDICES
              </p>
              <h3 className={styles.partnerTitle}>
                Ready to take your funded account? Start via the official MARKOS
                partner link.
              </h3>
              <p className={styles.partnerCopy}>
                Open your {FEATURED_PARTNER.name} challenge through our verified
                partner link, then message our mentors on WhatsApp (+91 91875
                87488) to build your 0.5% risk plan and join our daily live
                Google Meet desk.
              </p>
              <small className={styles.partnerDisclosure}>
                Affiliate disclosure: MARKOS may earn a partner commission if
                you purchase an evaluation via this link, at zero extra cost to
                you. Always check written prop-firm terms before paying.
              </small>
            </div>
            <div className={styles.partnerActions}>
              <a
                className={styles.partnerPrimary}
                href={FEATURED_PARTNER.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
              >
                <ShieldCheck size={17} strokeWidth={2} aria-hidden />
                START FUNDED ACCOUNT ({FEATURED_PARTNER.name.toUpperCase()}){" "}
                <ArrowUpRight size={15} aria-hidden />
              </a>
              <Link className={styles.partnerSecondary} href="/get-funded">
                COMPARE PARTNER TERMS <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        ) : null}

        {/* Instant 1-Tap WhatsApp Bar */}
        <div className={styles.waStrip}>
          <div className={styles.waStripHeader}>
            <span className={styles.liveDot} aria-hidden />
            <strong>TAP A QUESTION TO MESSAGE MARKOS ON WHATSAPP (+91 91875 87488)</strong>
          </div>
          <div className={styles.waChips}>
            {QUICK_WHATSAPP_TOPICS.map((topic) => (
              <WhatsAppLink
                key={topic.label}
                className={styles.waChip}
                href={getWhatsAppUrl(topic.msg)}
                placement={`home-aeo-chip:${topic.label}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={16} />
                <span>{topic.label}</span>
                <ArrowUpRight size={14} aria-hidden />
              </WhatsAppLink>
            ))}
          </div>
        </div>

        {/* Authentic MARKOS Studio Bento Gallery */}
        <div className={styles.subBlock}>
          <div className={styles.subHeader}>
            <p className={styles.eyebrow}>
              INSIDE THE MARKOS DESK · KERALA, INDIA &amp; GCC
            </p>
            <Link className={styles.allLink} href="/story">
              EXPLORE OUR STORY <ArrowUpRight size={15} aria-hidden />
            </Link>
          </div>
          <div className={styles.studioGrid}>
            {STUDIO_GALLERY.map((shot) => (
              <figure
                key={shot.src}
                className={`${styles.studioCard} ${shot.wide ? styles.studioWide : ""}`}
              >
                <div className={styles.studioFrame}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    loading="lazy"
                    sizes={
                      shot.wide
                        ? "(max-width: 768px) 100vw, 56vw"
                        : "(max-width: 768px) 100vw, 32vw"
                    }
                    className={styles.studioImg}
                  />
                </div>
                <figcaption className={styles.studioCaption}>
                  <span>{shot.tag}</span>
                  <strong>{shot.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Direct Answer AEO Grid */}
        <div className={styles.faqGrid}>
          {HOME_FAQS.map((item, idx) => (
            <article className={styles.faqCard} key={item.q}>
              <span className={styles.index}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
              <Link className={styles.cardLink} href={item.href}>
                {item.linkLabel} <ArrowUpRight size={14} aria-hidden />
              </Link>
            </article>
          ))}
        </div>

        {/* Latest High-Intent Guides & AI Trading Blogs */}
        <div className={styles.subBlock}>
          <div className={styles.subHeader}>
            <p className={styles.eyebrow}>MARKOS INSIGHTS · 2026 GUIDES</p>
            <Link className={styles.allLink} href="/insights">
              VIEW ALL GUIDES <ArrowUpRight size={15} aria-hidden />
            </Link>
          </div>
          <div className={styles.articleGrid}>
            {FEATURED_ARTICLES.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className={styles.articleCard}
              >
                <span>{article.tag}</span>
                <strong>{article.title}</strong>
              </Link>
            ))}
          </div>
        </div>

        {/* Local SEO / GEO Prime Indian Cities & GCC Hub */}
        <div className={styles.subBlock}>
          <div className={styles.subHeader}>
            <p className={styles.eyebrow}>
              FUNDED TRADING GROUPS NEAR ME · INDIA, KERALA &amp; GCC
            </p>
            <Link className={styles.allLink} href="/india">
              ALL INDIAN CITIES <ArrowUpRight size={15} aria-hidden />
            </Link>
          </div>
          <div className={styles.cityPills}>
            <Link href="/india" className={styles.cityPill}>
              All 28 Indian States
            </Link>
            <Link href="/trading-community" className={styles.cityPill}>
              Forex Community India
            </Link>
            <Link href="/trading-education" className={styles.cityPill}>
              Forex Mentor &amp; Syllabus
            </Link>
            {INDIA_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/india/${city.slug}`}
                className={styles.cityPill}
              >
                {city.name}
              </Link>
            ))}
            <Link href="/kerala" className={styles.cityPill}>
              Kerala (Malayalam)
            </Link>
            <Link href="/gcc/uae" className={styles.cityPill}>
              Dubai / UAE
            </Link>
            <Link href="/gcc" className={styles.cityPill}>
              All GCC Countries
            </Link>
            <Link href="/abroad/uk" className={styles.cityPill}>
              United Kingdom
            </Link>
            <Link href="/abroad/usa" className={styles.cityPill}>
              United States
            </Link>
            <Link href="/abroad/australia" className={styles.cityPill}>
              Australia
            </Link>
            <Link href="/abroad/canada" className={styles.cityPill}>
              Canada
            </Link>
          </div>
        </div>

        <p className={styles.disclaimer}>
          Educational content and live community only. MARKOS is not registered
          with SEBI as an investment adviser or research analyst. Trading forex,
          XAUUSD, and prop-firm evaluations carries substantial risk of loss; no
          challenge pass, payout, or profit is promised.
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />
    </section>
  );
}

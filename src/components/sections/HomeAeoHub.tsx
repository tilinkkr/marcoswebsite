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
    a: "A funded account is a prop-firm trading account where you prove discipline by passing rule-based drawdown and profit objectives: earning an 80%–90% profit split on verified rewards without risking large personal savings. Always verify whether a firm's funded stage is simulated and check written payout terms.",
    href: "/insights/funded-account-in-india-meaning-price-free-challenge-2026",
    linkLabel: "Read full meaning, price & free challenge guide",
  },
  {
    q: "Which community runs a daily live Google Meet trading stream for passing funded accounts?",
    a: "MARKOS hosts a daily private, paid Google Meet live trading stream every weekday for traders in India, UAE & GCC: walking through London & New York XAUUSD context, 0.5% risk sizing, prop-firm rules, and honest post-session trade reviews.",
    href: "/insights/daily-google-meet-live-trading-stream-funded-account-community",
    linkLabel: "Inside our daily Google Meet trading stream",
  },
  {
    q: "What are the FundingPips rules & how do payouts work in India?",
    a: "FundingPips evaluations (1-Step, 2-Step Standard/Pro, Zero) enforce strict daily loss limits (4%–5%), max drawdown caps (6%–10%), minimum trading days, and consistency checks. Indian traders typically receive verified rewards via Rise or crypto rails and should consult a CA on income-tax & FEMA compliance.",
    href: "/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist",
    linkLabel: "FundingPips rules explained & printable PDF checklist",
  },
  {
    q: "Which prop firm is safe now, and how do FTMO rules work in 2026?",
    a: "Online prop firms are private simulated evaluation companies, not regulated retail brokers. Traders evaluate safety by longevity, static drawdown transparency, broker backing (Axi Select, Blueberry Funded, OANDA Prop), and proven Riseworks/wire payout rails (BrightFunded, FTMO, The5ers, FundingPips, Alpha Capital). Always verify live country eligibility and local tax compliance before paying.",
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
    tag: "BEST FUNDED ACCOUNTS · DEC 2026",
    title: "Best Funded Accounts (Dec 2026): Top 10 Forex, Gold & Futures Prop Firms Compared",
    href: "/insights/top-10-prop-firms-funded-accounts-compared",
  },
  {
    tag: "FUNDED BROKERS · GLOBAL 2026",
    title: "Best Funded Account Brokers (2026): Regulated Broker-Backed Funding vs. Prop Firms",
    href: "/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026",
  },
  {
    tag: "MAJOR FOREX PAIRS · 9-PAIR TOOL",
    title: "Best Forex Pairs to Trade (2026): EURUSD, GBPUSD, USDJPY, GBPJPY & XAUUSD Guide",
    href: "/insights/best-forex-pairs-to-trade-eurusd-gbpusd-usdjpy-gbpjpy-xauusd-2026",
  },
  {
    tag: "TIER LIST A-F · 31 PLANS AUDIT",
    title: "Instant Funding Tier List (31 Plans Ranked A-F) & Complete Funded Account Mastery Guide 2026",
    href: "/insights/instant-funding-tier-list-funded-account-guide-2026",
  },
  {
    tag: "XAUUSD GOLD · RAHUL RAJA",
    title: "How to Trade XAUUSD (Gold) Legally [2026]: MCX, Tokenized Gold, Prop Firms & 0.01 Lot Math",
    href: "/insights/how-to-trade-xauusd-for-beginners",
  },
  {
    tag: "COMMUNITY & SIGNALS · 2026 AUDIT",
    title: "Forex Trading Community, Groups, Signals & Mentor in India (2026): Legal & Scam Audit",
    href: "/insights/forex-trading-community-groups-signals-mentor-india-2026",
  },
  {
    tag: "CONSISTENCY MATH · LINU BABU",
    title: "Consistency Rule in Funded Accounts (2026): 15%-50% Formula, Dilution Math & Payout Safety",
    href: "/insights/consistency-rule-funded-account",
  },
  {
    tag: "FTMO AUDIT · GLOBAL & INDIA",
    title: "FTMO Rules & Terms Guide (2026): Drawdown, Swing Account, Payouts & Country Eligibility",
    href: "/insights/ftmo-terms-guide-indian-traders-2026",
  },
  {
    tag: "WALL STREET 23/5 · BREAKING DEC 6",
    title: "Wall Street Goes 23/5 (Dec 6): Nasdaq & NYSE Arca FAQ, NVDA, TSLA, AAPL, QQQ ETF & Reddit Truth",
    href: "/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026",
  },
  {
    tag: "FUNDINGPIPS PDF · LINU BABU",
    title: "FundingPips Rules PDF [2026]: 2-Step 5K Account, Drawdown Math & Riseworks Payouts",
    href: "/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist",
  },
  {
    tag: "PROP RULES & RBI · LINU BABU",
    title: "Prop Firms India Rules [2026]: SEBI Pro-Account vs Retail Prop, FIRC, GST & 6-Firm Table",
    href: "/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  },
  {
    tag: "KERALA & MALAYALAM · RAHUL RAJA",
    title: "Kerala Forex Trading in Malayalam (2026): Tax Niyamangal, SEBI Apps, MT5 & Free Community",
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
    label: "Forex Community & Mentor Guidance (India / Zero Signals)",
    msg: "Hi MARKOS, I am looking for a genuine forex trading community and mentor in India (not a signal group). Please share your weekday IST Google Meet schedule.",
  },
  {
    label: "Start Funded Account (Our Link + Mentor)",
    msg: "Hi MARKOS, I want to start a funded account using your verified partner link and get mentor support on your daily Google Meet stream.",
  },
  {
    label: "Best Forex Broker & XAUUSD Legal Check (India)",
    msg: "Hi MARKOS, I want to check the safest legal way to trade XAUUSD / Forex from India (SEBI apps vs prop firms) before depositing.",
  },
  {
    label: "Trading Course & Daily Google Meet (Kerala / India)",
    msg: "Hi MARKOS, I am looking for a genuine forex & funded-account trading course and daily Google Meet community in Kerala / India.",
  },
  {
    label: "Futures Prop Firms (Chronos / Topstep / MNQ)",
    msg: "Hi MARKOS, I am comparing futures prop firms (Chronos Funding, Topstep, MNQ) vs forex/gold funded accounts. Please guide me.",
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
              Forex Mentor &amp; 6-Module Syllabus <ArrowUpRight size={14} aria-hidden />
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

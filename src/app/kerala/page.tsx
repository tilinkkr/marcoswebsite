import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";
import local from "../gcc/gcc.module.css";

const title = "Forex Trading Course & Community Kerala (Malayalam)";
const description =
  "Paid live Malayalam & English forex course, $10K+ funded account coaching & verified Kerala community (Kochi, Calicut, Malappuram, GCC). 6:30 PM IST.";

export const metadata: Metadata = {
  title: { absolute: `${title} | MARKOS` },
  description,
  alternates: { canonical: "/kerala" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/kerala",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Best Forex Community & Trading Group in Kerala" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | MARKOS`,
    description,
    images: ["/images/brand/markos-og.jpg"],
  },
};

const districts = [
  {
    name: "Ernakulam & Kochi",
    href: "/india/kochi",
    note: "IT professionals and desk traders across Kakkanad, Infopark, Edappally and Marine Drive joining evening London-NY Google Meet sessions.",
  },
  {
    name: "Malappuram & Kozhikode",
    href: "/join",
    note: "Active Malabar & Gulf-corridor traders across Malappuram (Mallapuram), Perinthalmanna, Manjeri, Tirur and Calicut studying XAUUSD & prop-firm rules cleanly.",
  },
  {
    name: "Thrissur, Kannur & Palakkad",
    href: "/trading-education",
    note: "Structured Malayalam & English evening classes focused on 0.5% risk discipline, drawdown rules and journaling without Telegram signal hype.",
  },
  {
    name: "Thiruvananthapuram & Kollam",
    href: "/insights/funded-account-malayalam-guide-challenge-passing-kerala-2026",
    note: "Technopark engineers and full-time learners preparing step-by-step for funded account challenges in their own name.",
  },
] as const;

const faqs = [
  {
    q: "How do I join a genuine forex trading WhatsApp group in Kerala?",
    a: "Instead of posting public invite links that attract spam bots and fake signal sellers, MARKOS verifies every member through one direct WhatsApp message (+91 91875 87488). Our team explains the weekday Google Meet desk, Malayalam and English support, and membership details before adding you.",
  },
  {
    q: "Should I join a forex trading Mallu Telegram group or channel link?",
    a: "Be very careful with open Mallu forex Telegram groups and channels. Kerala Cyber Cell regularly warns about fake Telegram signal rooms asking for UPI deposits, account-management logins, or guaranteed daily returns. If you want peer accountability, verify the mentors by name and attend live screen-share reviews rather than blind Telegram calls.",
  },
  {
    q: "Is there a forex trading group for Ernakulam, Malappuram and Kozhikode traders?",
    a: "Yes. MARKOS is an active Indian and Kerala trading community with members across Ernakulam (Kochi), Malappuram, Kozhikode, Thrissur, Thiruvananthapuram, Kannur and Kollam, plus Malayalis working in Dubai, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain.",
  },
  {
    q: "Where can I learn a forex trading Malayalam course or live class?",
    a: "Visit our dedicated Trading Education page (/trading-education) for our structured Malayalam and English class format, or message +91 91875 87488 on WhatsApp to ask about the current weekday Google Meet schedule.",
  },
  {
    q: "Is there a funded account group in Kerala that helps pass challenges?",
    a: "Avoid any group offering paid account-passing services where someone logs into your account: prop firms detect IP/device sharing and cancel payouts. MARKOS is a live funded-account study group in Kerala where you learn 0.25% to 0.5% risk discipline and pass your evaluation honestly in your own name.",
  },
  {
    q: "Is forex trading legal in Kerala and India in 2026?",
    a: "Indian residents may trade regulated MCX Gold / GoldM futures and permitted INR currency pairs through SEBI-registered Indian brokers under RBI FEMA rules. Offshore retail margin apps sit outside SEBI oversight and many appear on the RBI Alert List. Simulated prop-firm evaluations are non-SEBI private evaluations; verify live country terms and consult a CA.",
  },
  {
    q: "What makes MARKOS one of the best forex communities and trading groups in Kerala?",
    a: "Most local academies focus only on Indian equity/options theory or anonymous Telegram calls. MARKOS is built specifically for forex, XAUUSD (Gold), and prop-firm funded-account execution with live weekday Google Meet sessions (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST), transparent 0.5% fixed-risk rules, and bilingual Malayalam and English mentor reviews.",
  },
  {
    q: "How do I verify a trading group in Kerala is not a disguised broker or signal scam?",
    a: "Check four red flags before paying anyone: (1) do they promise fixed daily profits or challenge-passing logins, (2) do they force you to deposit via an unregulated offshore IB referral link, (3) do they hide mentor names, and (4) do they only post winning screenshots? MARKOS publishes named mentors, zero signal calls, and verifiable live screen-share reviews.",
  },
  {
    q: "Who teaches inside the MARKOS Kerala trading community?",
    a: "Rahul Raja (10+ years of live trading experience) leads trading mentorship and daily Google Meet reviews, Linu Babu handles prop-firm rule audits and operations, and Sahal leads technical tools and AI workflows. None is registered with SEBI as an investment adviser; MARKOS is strictly education and community.",
  },
];

export default function KeralaPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA MALAYALAM COURSE & $10K+ DESK] Confirmed: serious learner (no free accounts/signals). Please share the Free 12-Module Pre-Funded Course & evening Malayalam/English live class timings ($100 Founding Pass).",
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/kerala")}#webpage`,
        url: absoluteUrl("/kerala"),
        name: title,
        inLanguage: ["en-IN", "ml-IN"],
        about: [
          { "@type": "State", name: "Kerala" },
          { "@type": "City", name: "Ernakulam" },
          { "@type": "City", name: "Kochi" },
          { "@type": "City", name: "Malappuram" },
          { "@type": "City", name: "Kozhikode" },
          { "@type": "City", name: "Thrissur" },
          { "@type": "City", name: "Thiruvananthapuram" },
          { "@type": "City", name: "Kannur" },
          { "@type": "City", name: "Kollam" },
          { "@type": "Thing", name: "Best forex community in Kerala" },
          { "@type": "Thing", name: "Best trading group in Kerala" },
          { "@type": "Thing", name: "Funded trading account" },
        ],
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "main section:first-of-type p"],
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${absoluteUrl("/kerala")}#kerala-org`,
        name: "MARKOS Kerala Forex & Funded Account Trading Community",
        url: absoluteUrl("/kerala"),
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        telephone: "+91-91875-87488",
        address: {
          "@type": "PostalAddress",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        areaServed: [
          "Kerala",
          "Kochi",
          "Ernakulam",
          "Kozhikode",
          "Malappuram",
          "Thrissur",
          "Thiruvananthapuram",
          "Kannur",
          "Kollam",
          "United Arab Emirates",
        ],
        availableLanguage: ["English", "Malayalam"],
        makesOffer: {
          "@type": "Offer",
          name: "MARKOS Founding Pass Live Forex & Funded Account Mentorship",
          price: "100",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: absoluteUrl("/join"),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/kerala")}#faq`,
        inLanguage: ["en-IN", "ml-IN"],
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Kerala Trading Community",
            item: absoluteUrl("/kerala"),
          },
        ],
      },
    ],
  };

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>
              MARKOS / KERALA &amp; MALAYALAM TRADING COMMUNITY
            </p>
            <h1>
              Best forex community &amp; trading group in Kerala (Malayalam &amp; English)
            </h1>
            <p className={styles.lede}>
              MARKOS is a transparent Kerala-based forex, gold (XAUUSD) and
              funded-account community serving Indian and Malayali traders across
              Ernakulam (Kochi), Malappuram, Kozhikode, Thrissur,
              Thiruvananthapuram, Kannur and the GCC. No fake Telegram signals:
              just daily live Google Meet reviews and 0.5% risk discipline.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement="kerala-hero"
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                <WhatsAppIcon size={17} />
                <span>Book Live Malayalam Course &amp; Desk Info (WhatsApp)</span>
              </WhatsAppLink>
              <Link className={styles.action} href="/trading-education">
                MALAYALAM COURSE &amp; CLASSES →
              </Link>
              {FEATURED_PARTNER ? (
                <a
                  className={styles.action}
                  href={FEATURED_PARTNER.url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                >
                  START FUNDED ACCOUNT ({FEATURED_PARTNER.name.toUpperCase()}) ↗
                </a>
              ) : null}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={local.malayalam} lang="ml">
            <span className={styles.label}>മലയാളത്തിൽ</span>
            <p>
              കേരളത്തിൽ വിശ്വസനീയമായ ഒരു ഫോറെക്സ് ട്രേഡിംഗ് WhatsApp ഗ്രൂപ്പും
              ഫണ്ടഡ് അക്കൗണ്ട് കമ്മ്യൂണിറ്റിയും തേടുകയാണോ? എറണാകുളം, മലപ്പുറം,
              കോഴിക്കോട്, തൃശൂർ, തിരുവനന്തപുരം തുടങ്ങി കേരളത്തിലെയും ഗൾഫിലെയും
              മലയാളി ട്രേഡർമാർക്കായി MARKOS ദിവസേന ലൈവ് Google Meet
              സെഷനുകളും 0.5% റിസ്ക് മാനേജ്മെന്റ് പരിശീലനവും നൽകുന്നു.
              വ്യാജ ടെലിഗ്രാം സിഗ്നലുകൾ ഒഴിവാക്കി ശരിയായ രീതിയിൽ പഠിക്കാൻ
              WhatsApp-ൽ മെസ്സേജ് ചെയ്യുക.
            </p>
          </div>

          <div className={styles.sectionHeader}>
            <p className={styles.label}>ACROSS KERALA DISTRICTS</p>
            <h2>
              Forex traders across Ernakulam, Malappuram, Kozhikode &amp;
              Trivandrum
            </h2>
          </div>
          <div className={local.countryGrid}>
            {districts.map((item) => (
              <Link key={item.name} className={local.countryCard} href={item.href}>
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>
              MALLU TELEGRAM GROUPS VS VERIFIED WHATSAPP COMMUNITY
            </p>
            <h2>
              Why we verify members on WhatsApp instead of posting public
              Telegram links
            </h2>
          </div>
          <p>
            Many Kerala traders first search for a{" "}
            <strong>forex trading Mallu Telegram group</strong>,{" "}
            <strong>forex trading signals</strong>, or an open{" "}
            <strong>forex trading group WhatsApp link</strong>. Public invite
            links get flooded by bots, fake account-recovery agents, and
            unregulated signal sellers that Kerala Cyber Cell regularly warns
            against. At MARKOS, every Indian and Malayali trader speaks directly
            with our real team on WhatsApp (+91 91875 87488) first, checks our
            weekday Google Meet schedule (6:30 PM to 9:30 PM IST), and joins a
            clean, moderated peer room.
          </p>
          <div className={local.table}>
            <table>
              <caption>
                MARKOS Kerala Community vs. Anonymous Mallu Telegram Signal
                Groups &amp; Passing Desks (2026 Audit)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Check</th>
                  <th scope="col">MARKOS Kerala &amp; GCC Desk</th>
                  <th scope="col">Typical Mallu Telegram / WhatsApp Signal Groups</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Mentors &amp; Verification</strong>
                  </td>
                  <td>
                    Named mentors (Rahul Raja, Linu Babu, Sahal); direct 1-to-1
                    WhatsApp verification (+91 91875 87488)
                  </td>
                  <td>
                    Anonymous handles, fake professor profiles &amp; bot
                    testimonials
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Signals vs. Skill</strong>
                  </td>
                  <td>
                    Zero buy/sell signal selling; teaches 0.5% risk sizing,
                    market structure &amp; journaling in Malayalam &amp; English
                  </td>
                  <td>
                    Blind buy/sell calls violating SEBI IA/RA rules; losing
                    trades deleted
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Broker / IB Pressure</strong>
                  </td>
                  <td>
                    Zero mandatory offshore broker deposits; transparent RBI
                    FEMA &amp; Riseworks e-FIRA literacy
                  </td>
                  <td>
                    Forces deposits under RBI Alert List offshore IB links or
                    personal UPI passing fees
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Live Schedule</strong>
                  </td>
                  <td>
                    Mon to Fri 6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai
                    GST (fits Kerala IT &amp; Gulf jobs)
                  </td>
                  <td>Random unverified chat spam with zero live Q&amp;A</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className={local.links}>
            <li>
              <Link href="/insights/forex-gold-trading-guide-malayalam-kerala-2027">
                Kerala Malayalam Forex &amp; XAUUSD Gold Guide (2027): 4H-1H-5M
                Setup, RBI Oct 2026 Rule, ₹12L Tax &amp; e-FIRA
              </Link>
            </li>
            <li>
              <Link href="/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027">
                I Only Trade XAUUSD (2027): Gold Cheat Sheet, 5 Strategies, ICT
                Killzones &amp; EMA Map
              </Link>
            </li>
            <li>
              <Link href="/insights/one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy">
                This One Candle Starts the Real Move: 4H-1H-5M Timeframe,
                Liquidity Trap &amp; 2027 Strategy
              </Link>
            </li>
            <li>
              <Link href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026">
                Best Forex Trading Course in India, Bangalore &amp; Malayalam
                (2026): Fees &amp; 60-Day Roadmap
              </Link>
            </li>
            <li>
              <Link href="/insights/simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026">
                Simple Forex Strategy &amp; Wealth Math (2026): Strategies,
                Market Analysis &amp; $10K-$100K India Prices
              </Link>
            </li>
            <li>
              <Link href="/insights/forex-trading-community-groups-signals-mentor-india-2026">
                Forex Trading Community, Groups, Signals &amp; Mentor in India
                (2026): Legal &amp; Scam Audit
              </Link>
            </li>
            <li>
              <Link href="/insights/funded-account-malayalam-guide-challenge-passing-kerala-2026">
                Funded Account Malayalam Guide [2026]: Challenge &amp; Safe
                Passing Rules
              </Link>
            </li>
            <li>
              <Link href="/insights/best-forex-funded-account-india-uk-usa-kerala-reddit-2026">
                Funded Account Company List [2026]: Best Prop Firms for India
                &amp; Kerala
              </Link>
            </li>
            <li>
              <Link href="/trading-education">
                Forex Trading Malayalam Course &amp; Live Classes (Syllabus &amp;
                Timings)
              </Link>
            </li>
            <li>
              <Link href="/insights/how-to-trade-xauusd-for-beginners">
                How to Trade XAUUSD (Gold) Legally in India: SEBI Apps &amp;
                FEMA Check
              </Link>
            </li>
            <li>
              <Link href="/insights/kerala-forex-trading-malayalam-tax-mt5-community-guide-2026">
                Kerala Forex Trading in Malayalam (2026): Tax Niyamangal, SEBI
                Apps, MT5 &amp; Calicut/Kochi Scam-Free Communities
              </Link>
            </li>
            <li>
              <Link href="/insights/instant-funding-tier-list-funded-account-guide-2026">
                Instant Funding Tier List (31 Plans Ranked A-F): Real Pass
                Rates, AI Agent Rules &amp; Funded vs Personal Account
              </Link>
            </li>
            <li>
              <Link href="/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026">
                Wall Street 23/5 (Dec 6): Nasdaq &amp; NYSE Arca FAQ, NVDA &amp;
                QQQ ETF Hub
              </Link>
            </li>
            <li>
              <Link href="/insights/nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide">
                Nasdaq 23/5 Trading Hours IST, Dubai GST &amp; Malayalam Guide
              </Link>
            </li>
            <li>
              <Link href="/insights/nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026">
                Nasdaq Futures Live Today (NQ/MNQ): Real-Time Chart &amp;
                YouTube Live Stream
              </Link>
            </li>
            <li>
              <Link href="/india/kochi">
                Ernakulam &amp; Kochi Funded Trading Group Page
              </Link>
            </li>
            <li>
              <Link href="/gcc">
                Malayali Forex &amp; Funded-Account Traders in Dubai &amp; the
                GCC
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>FUNDED ACCOUNT GROUP IN KERALA</p>
            <h2>Read this before paying any passing group in Kerala</h2>
          </div>
          <ul className={styles.benefits}>
            <li>
              Prop firms ban third-party login sharing and IP switching: paid
              &quot;passing groups&quot; get your funded payout rejected.
            </li>
            <li>
              Never send evaluation credentials, PAN/Aadhaar, or personal UPI
              &quot;release fees&quot; to anonymous Telegram admins.
            </li>
            <li>
              The only skill that survives after passing is 0.25% to 0.5% risk
              sizing, written invalidation, and daily loss discipline.
            </li>
            <li>
              On the MARKOS weekday Google Meet desk, you practice live market
              structure in English and Malayalam and pass in your own name.
            </li>
          </ul>

          <div style={{ display: "grid", gap: "1rem", marginTop: "1.5rem" }}>
            {faqs.map((item) => (
              <article
                key={item.q}
                style={{
                  border: "1px solid rgb(243 241 236 / 14%)",
                  borderRadius: "0.75rem",
                  padding: "1.1rem 1.3rem",
                  background: "#0c0f0d",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.06rem",
                    lineHeight: 1.4,
                    color: "#f6f2eb",
                  }}
                >
                  {item.q}
                </h3>
                <p
                  style={{
                    margin: "0.55rem 0 0",
                    lineHeight: 1.7,
                    color: "rgba(241, 238, 231, 0.78)",
                  }}
                >
                  {item.a}
                </p>
              </article>
            ))}
          </div>
          <div className={local.ctaBand}>
            <WhatsAppLink
              className={local.whatsapp}
              href={whatsapp}
              placement="kerala-faq"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={17} />
              <span>Get the Verified MARKOS WhatsApp Group Access</span>
            </WhatsAppLink>
            <Link className={styles.action} href="/join">
              EXPLORE $100 FOUNDING PASS →
            </Link>
            <Link
              className={styles.action}
              href="/insights/how-to-pass-100k-funded-account-coaching-kerala-india-2026"
            >
              $10K-$100K PASSING COACHING GUIDE (KERALA &amp; GCC) →
            </Link>
          </div>
          <p className={styles.legal}>
            Education and community only, not financial, legal or tax advice.
            MARKOS is not SEBI-registered. Trading carries substantial risk of
            loss; no challenge pass, payout or profit is promised.
          </p>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

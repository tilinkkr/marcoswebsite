import type { Metadata } from "next";
import Link from "next/link";

import { FundedRiskCalculator } from "@/components/insights/FundedRiskCalculator";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { INDIA_CITIES } from "@/config/india-cities";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import local from "../gcc/gcc.module.css";
import styles from "../marketing.module.css";

const title = "Forex Trading Course, Mentor & Community India";
const description =
  "Pan-India paid live forex trading course, $10K+ funded coaching & mentor hub across all 28 states: 6:30 PM IST Google Meet, RBI/SEBI clarity & 0.5% risk.";

export const metadata: Metadata = {
  title: { absolute: `${title} | MARKOS` },
  description,
  alternates: { canonical: "/india" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/india",
    images: [
      {
        url: "/images/brand/markos-og.jpg",
        width: 1200,
        height: 630,
        alt: "MARKOS Pan-India Forex Trading Community & Mentorship Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | MARKOS`,
    description,
    images: ["/images/brand/markos-og.jpg"],
  },
};

const ALL_INDIA_REGIONS = [
  {
    region: "South India",
    states:
      "Kerala, Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, Puducherry",
    hubs: "Kochi, Kozhikode (Calicut), Trivandrum, Bengaluru, Chennai, Coimbatore, Hyderabad, Visakhapatnam",
    languages: "English & Malayalam",
    schedule: "6:30 PM to 9:30 PM IST (Mon-Fri after IT/office hours)",
    focus:
      "High retail FX/XAUUSD & prop-firm demand; strict anti-scam vetting against fake Telegram signal rooms",
  },
  {
    region: "West India",
    states: "Maharashtra, Gujarat, Goa, Dadra & Nagar Haveli, Daman & Diu",
    hubs: "Mumbai, Pune, Nagpur, Ahmedabad, Surat, GIFT City, Vadodara, Panaji",
    languages: "English",
    schedule: "6:30 PM to 9:30 PM IST (London-NY Gold & FX overlap)",
    focus:
      "Strong bullion/XAUUSD & institutional-risk focus; separating domestic SEBI NSE/MCX from global prop evaluations",
  },
  {
    region: "North India & NCR",
    states:
      "Delhi NCR, Haryana, Punjab, Chandigarh, Uttar Pradesh, Rajasthan, Uttarakhand, Himachal Pradesh, J&K, Ladakh",
    hubs: "New Delhi, Gurugram, Noida, Chandigarh, Mohali, Jaipur, Lucknow, Kanpur, Dehradun",
    languages: "English",
    schedule: "6:30 PM to 9:30 PM IST (remote live Google Meet study desk)",
    focus:
      "Replacing ₹30,000 to ₹1,00,000 offline slide academies with transparent weekday risk-first live review",
  },
  {
    region: "East India",
    states: "West Bengal, Odisha, Bihar, Jharkhand",
    hubs: "Kolkata, Bhubaneswar, Patna, Ranchi, Siliguri, Jamshedpur",
    languages: "English",
    schedule: "6:30 PM to 9:30 PM IST (remote live Google Meet study desk)",
    focus:
      "Direct online mentor accountability where local options are mostly unverified public WhatsApp groups",
  },
  {
    region: "Central India",
    states: "Madhya Pradesh, Chhattisgarh",
    hubs: "Indore, Bhopal, Gwalior, Jabalpur, Raipur, Bilaspur",
    languages: "English",
    schedule: "6:30 PM to 9:30 PM IST (remote live Google Meet study desk)",
    focus:
      "Protecting commodity and retail traders from unregistered advisory/signal calls via 0.5% risk frameworks",
  },
  {
    region: "Northeast India & GCC NRI",
    states:
      "Assam, Meghalaya, Manipur, Nagaland, Mizoram, Tripura, Arunachal Pradesh, Sikkim (+ UAE/GCC Indian Diaspora)",
    hubs: "Guwahati, Shillong, Imphal, Agartala (+ Dubai, Doha, Riyadh, Muscat, Kuwait)",
    languages: "English & Malayalam",
    schedule: "6:30 PM IST / 5:00 PM Dubai GST / 4:00 PM Saudi-Qatar AST",
    focus:
      "Remote online cohort access across Northeast India plus NRI compliance clarity for GCC residents",
  },
];

const faqs = [
  {
    q: "Is forex trading legal in India across Kerala, Maharashtra, Karnataka, Tamil Nadu, Delhi, and other states?",
    a: "Forex legality in India is governed uniformly at the federal level by RBI (FEMA, 1999) and SEBI, not by individual state laws. Indian residents may trade permitted domestic exchange derivatives (MCX Gold/Commodities, NSE Equities/F&O, and NSE INR currency pairs strictly with underlying FX exposure per RBI 2024/Oct 2026 circulars) via SEBI-registered brokers. Depositing margin with unauthorized offshore spot-forex brokers on the 95-entity RBI Alert List violates FEMA.",
  },
  {
    q: "How do I find a legitimate forex trading community or trading mentor in India?",
    a: "Verify five non-negotiable standards before paying any mentor or group: (1) named instructors with transparent profiles, (2) zero buy/sell signal selling or guaranteed profit promises, (3) zero mandatory offshore broker IB referral deposits, (4) explicit 0.25% to 0.50% risk-sizing rules and losing-trade transparency, and (5) weekday evening study sessions in IST. MARKOS connects traders across all 28 Indian states via Google Meet and direct WhatsApp verification (+91 91875 87488).",
  },
  {
    q: "Are forex trading signals in India legal or worth paying for?",
    a: "Unregistered paid buy/sell trading signals violate SEBI Investment Adviser (2013) and Research Analyst (2014) regulations. Most free Telegram signal rooms monetize offshore broker IB kickbacks when beginners overtrade. Learning structured market analysis, risk sizing, and trade journaling with a transparent mentor community builds durable skill without relying on blind alerts.",
  },
  {
    q: "Why is an online weekday Google Meet community better than local passing groups or offline institutes?",
    a: "Paid prop-firm passing services violate prop-firm IP and third-party trading rules, causing payout bans at compliance review, while daytime offline classrooms miss active global liquidity. MARKOS runs private weekday evening Google Meet walkthroughs (6:30 PM to 9:30 PM IST) so traders from any Indian state learn execution and drawdown discipline live in their own name.",
  },
  {
    q: "Can complete beginners in India join MARKOS before risking money on a funded account?",
    a: "Yes. Beginners start with free educational guides, SEBI/RBI regulatory literacy, and demo position-sizing math (0.25% to 0.50% risk per trade) before paying any prop-firm fee. Message +91 91875 87488 on WhatsApp in English or Malayalam to inspect our weekly schedule first.",
  },
];

export default function IndiaHubPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I am searching for a legitimate forex trading community and mentor in India. Please share your weekday IST Google Meet schedule and details.",
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/india")}#webpage`,
        url: absoluteUrl("/india"),
        name: title,
        description,
        inLanguage: "en-IN",
        dateModified: "2026-12-21",
        about: [
          {
            "@type": "Country",
            name: "India",
            sameAs: "https://www.wikidata.org/wiki/Q668",
          },
          {
            "@type": "Thing",
            name: "Foreign exchange market",
            sameAs: "https://www.wikidata.org/wiki/Q4917",
          },
          {
            "@type": "Thing",
            name: "Risk management",
            sameAs: "https://www.wikidata.org/wiki/Q189447",
          },
        ],
        mentions: [
          {
            "@type": "GovernmentOrganization",
            name: "Reserve Bank of India",
            sameAs: "https://www.wikidata.org/wiki/Q208568",
          },
          {
            "@type": "GovernmentOrganization",
            name: "Securities and Exchange Board of India",
            sameAs: "https://www.wikidata.org/wiki/Q2560654",
          },
        ],
        publisher: { "@id": `${SITE_URL}/#organization` },
        hasPart: INDIA_CITIES.map((city) => ({
          "@type": "WebPage",
          name: `Forex & Funded Trading Community in ${city.name}`,
          url: absoluteUrl(`/india/${city.slug}`),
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
            name: "India Forex Trading Community & Mentor Hub",
            item: absoluteUrl("/india"),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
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
              MARKOS / INDIA · ALL 28 STATES &amp; 8 UTS · FOREX COMMUNITY &amp;
              MENTOR HUB
            </p>
            <h1>
              Forex trading community, groups &amp; mentorship across all Indian
              states
            </h1>
            <p className={styles.lede}>
              <strong>Direct answer:</strong> Whether you are learning from
              Kerala, Maharashtra, Karnataka, Tamil Nadu, Telangana, Delhi NCR,
              Gujarat, West Bengal, Rajasthan, Punjab, Uttar Pradesh, Madhya
              Pradesh, or Northeast India, RBI FEMA and SEBI rules apply
              uniformly nationwide. MARKOS connects Indian traders in one
              process-first weekday Google Meet community (6:30 PM to 9:30 PM
              IST) focused on risk management (0.5% cap), market structure, and
              scam-free peer review with zero signal selling.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement="india-hub-hero"
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                Message MARKOS on WhatsApp (+91 91875 87488)
              </WhatsAppLink>
              <Link className={styles.action} href="/trading-community">
                COMMUNITY VS SIGNALS MATRIX →
              </Link>
              <Link
                className={styles.action}
                href="/insights/forex-trading-community-groups-signals-mentor-india-2026"
              >
                2026 INDIA LEGAL &amp; MENTOR GUIDE →
              </Link>
            </div>
          </div>
        </section>

        <section
          className={styles.section}
          aria-labelledby="all-india-state-coverage"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.label}>ALL 28 STATES &amp; 8 UNION TERRITORIES</p>
            <h2 id="all-india-state-coverage">
              Pan-India Forex Community &amp; IST Mentorship Coverage (2026)
            </h2>
          </div>
          <p
            style={{
              maxWidth: "56rem",
              color: "rgba(241, 238, 231, 0.8)",
              lineHeight: 1.75,
            }}
          >
            Because Indian Standard Time (IST, UTC+5:30) and federal RBI/SEBI
            statutes apply uniformly across India, traders from every state join
            the same structured evening London-to-New-York study desk without
            needing expensive city-level classroom franchises.
          </p>
          <div className={local.table}>
            <table>
              <caption>
                MARKOS Pan-India Online Trading Community Coverage Across All 6
                Indian Macro-Regions (2026)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Macro-Region</th>
                  <th scope="col">States &amp; UTs Covered</th>
                  <th scope="col">Major Trader Metro Hubs</th>
                  <th scope="col">Languages</th>
                  <th scope="col">Live IST Schedule</th>
                  <th scope="col">Regional Focus &amp; Safety Priority</th>
                </tr>
              </thead>
              <tbody>
                {ALL_INDIA_REGIONS.map((row) => (
                  <tr key={row.region}>
                    <td>
                      <strong>{row.region}</strong>
                    </td>
                    <td>{row.states}</td>
                    <td>{row.hubs}</td>
                    <td>{row.languages}</td>
                    <td>{row.schedule}</td>
                    <td>{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          className={styles.section}
          aria-labelledby="india-forex-legal-matrix"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.label}>2026 RBI FEMA &amp; SEBI REALITY</p>
            <h2 id="india-forex-legal-matrix">
              Forex Trading in India (2026): Legal Venues vs. Blocked Signal
              Apps
            </h2>
          </div>
          <div className={local.table}>
            <table>
              <caption>
                2026 Regulatory Breakdown for Indian Residents Studying Forex,
                Gold &amp; Derivatives
              </caption>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Indian Legal / Regulatory Status (2026)</th>
                  <th scope="col">Examples / Scope</th>
                  <th scope="col">Actionable Safety Rule</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>SEBI-Registered Domestic Markets</strong>
                  </td>
                  <td>100% regulated domestic exchanges under SEBI &amp; RBI</td>
                  <td>
                    NSE Equities/F&amp;O, MCX Gold/Silver/Crude via Zerodha,
                    Dhan, Groww, Angel One, Upstox; NSE INR pairs only with
                    underlying FX exposure (Oct 2026 $5M threshold)
                  </td>
                  <td>
                    Verify every broker registration directly on SEBI&apos;s
                    official intermediary register
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Unauthorized Offshore Spot/CFD Apps</strong>
                  </td>
                  <td>
                    Prohibited for Indian resident margin remittances under RBI
                    FEMA (1999) &amp; LRS rules
                  </td>
                  <td>
                    95 entities on the official RBI Alert List (non-exhaustive:
                    absence does not mean authorized)
                  </td>
                  <td>
                    Never deposit personal INR/UPI margin via offshore IB
                    referral links
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Paid Telegram / WhatsApp Forex Signals</strong>
                  </td>
                  <td>
                    Illegal unregistered advisory under SEBI IA (2013) &amp; RA
                    (2014) norms
                  </td>
                  <td>
                    Anonymous &quot;VIP signal&quot; channels, fake SEBI PDFs,
                    account-management &amp; prop passing scams
                  </td>
                  <td>
                    Verify SEBI registration via SEBI Check; report cyber fraud
                    on cybercrime.gov.in or helpline 1930
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Educational Risk &amp; Process Mentorship</strong>
                  </td>
                  <td>
                    Pure financial literacy &amp; risk-discipline education (not
                    SEBI advisory)
                  </td>
                  <td>
                    MARKOS weekday study desk: 0.5% risk sizing, market
                    structure, drawdown literacy, journaling &amp; peer review
                  </td>
                  <td>
                    Confirm named mentors, transparent fees, zero trade calls,
                    and CA tax compliance (ITR-3 / Riseworks e-FIRA)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="india-risk-calc">
          <div className={styles.sectionHeader}>
            <p className={styles.label}>FREE RISK &amp; POSITION-SIZE TOOL</p>
            <h2 id="india-risk-calc">
              Test Your 0.5% Drawdown Survival Math Before Risking Capital
            </h2>
          </div>
          <FundedRiskCalculator
            slug="india-hub"
            category="INDIA FOREX"
            preset={{ account: 10000, instrument: "xauusd" }}
          />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>DEDICATED METRO CITY HUBS</p>
            <h2>Local India trader pages &amp; Kerala Malayalam hub</h2>
          </div>
          <div className={local.countryGrid}>
            <Link className={local.countryCard} href="/kerala">
              <strong>Kerala (All 14 Districts)</strong>
              <span>Malayalam &amp; English · IST (UTC+5:30)</span>
              <span>Kochi · Kozhikode · Thrissur · Trivandrum</span>
            </Link>
            {INDIA_CITIES.map((city) => (
              <Link
                key={city.slug}
                className={local.countryCard}
                href={`/india/${city.slug}`}
              >
                <strong>
                  {city.name}
                  {city.altName ? ` (${city.altName})` : ""}
                </strong>
                <span>{city.state} · IST (UTC+5:30)</span>
                <span>{city.neighborhoods.slice(0, 3).join(" · ")}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>ESSENTIAL INDIA &amp; GLOBAL GUIDES (2027)</p>
            <h2>Core XAUUSD, Forex Fundamentals &amp; State-Wise Playbooks</h2>
          </div>
          <ul className={local.links}>
            <li>
              <Link href="/insights/forex-gold-trading-guide-malayalam-kerala-2027">
                Kerala Malayalam &amp; India State-Wise Forex &amp; Gold Guide (2027):
                RBI Oct 2026 ETCD Rule, MCX, ₹12L Tax &amp; e-FIRA
              </Link>
            </li>
            <li>
              <Link href="/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027">
                I Only Trade XAUUSD (2027): Gold Cheat Sheet, 5-Step Levels, 9/20/50/200
                EMA &amp; 4 Scalping Rules
              </Link>
            </li>
            <li>
              <Link href="/insights/one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy">
                This One Candle Starts the Real Move: 4H-1H-5M Timeframe, Daily Bias
                &amp; Liquidity Trap Exposed
              </Link>
            </li>
            <li>
              <Link href="/insights/forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027">
                Forex Basics &amp; Fundamentals Explained Like You Are 12 &amp; 15:
                4 Major News Catalysts, 3 Pairs &amp; 5 Free Sites
              </Link>
            </li>
            <li>
              <Link href="/insights/10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan">
                Trading Rules at 28 vs 18: 10 Skills for 2027, 5 Anti-Tilt Fixes
                &amp; 60-Day Forex Roadmap
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>DIRECT ANSWERS (ALL-INDIA FAQ)</p>
            <h2>
              Key Questions Indian Forex Traders Ask Before Choosing a Mentor or
              Community
            </h2>
          </div>
          <div style={{ display: "grid", gap: "1rem" }}>
            {faqs.map((item) => (
              <article
                key={item.q}
                style={{
                  border: "1px solid rgb(243 241 236 / 14%)",
                  borderRadius: "0.75rem",
                  padding: "1.15rem 1.35rem",
                  background: "#0c0f0d",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.08rem",
                    lineHeight: 1.4,
                    color: "#f6f2eb",
                  }}
                >
                  {item.q}
                </h3>
                <p
                  style={{
                    margin: "0.6rem 0 0",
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
              placement="india-hub-faq"
              target="_blank"
              rel="noreferrer"
            >
              Ask MARKOS on WhatsApp (+91 91875 87488)
            </WhatsAppLink>
            <Link className={styles.action} href="/kerala">
              KERALA / MALAYALAM HUB →
            </Link>
            <Link className={styles.action} href="/trading-education">
              12 FREE MODULES &amp; LIVE COURSE →
            </Link>
            <Link
              className={styles.action}
              href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026"
            >
              60-DAY ROADMAP &amp; COURSE FEES →
            </Link>
            <Link
              className={styles.action}
              href="/insights/simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026"
            >
              $10K-$100K PRICES &amp; STRATEGIES →
            </Link>
            <Link className={styles.action} href="/gcc">
              UAE &amp; GCC HUB →
            </Link>
          </div>
          <p className={styles.legal}>
            Education and community only, not SEBI-registered investment advice,
            buy/sell signals, legal advice, or tax advice. Trading carries
            substantial risk of loss; no pass, funded account, or payout is
            guaranteed.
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

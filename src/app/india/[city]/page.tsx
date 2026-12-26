import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getIndiaCity, INDIA_CITIES, type IndiaCity } from "@/config/india-cities";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "@/app/marketing.module.css";
import local from "@/app/gcc/gcc.module.css";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INDIA_CITIES.map((city) => ({ city: city.slug }));
}

function cityTitle(city: IndiaCity) {
  return `Forex Trading Course & Mentor in ${city.name} (2026)`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getIndiaCity((await params).city);
  if (!city) return {};
  const path = `/india/${city.slug}`;
  const title = cityTitle(city);
  const description = `Live forex trading course & $10K+ funded account coaching in ${city.name}: 6:30 PM IST Google Meet, 60-day roadmap, zero signals & $100 Founding Pass.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | MARKOS`,
      description,
      url: path,
      images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: `MARKOS ${city.name} Trading Community` }],
    },
  };
}

export default async function IndiaCityPage({ params }: Props) {
  const city = getIndiaCity((await params).city);
  if (!city) notFound();

  const path = `/india/${city.slug}`;
  const whatsapp = getWhatsAppUrl(
    `Hi MARKOS Desk, [QUALIFIED REQUEST | ${city.name.toUpperCase()} FOREX COURSE & $10K+ DESK] Confirmed: serious learner preparing for structured training or a self-funded $10K+ evaluation. Share the Free 12-Module Pre-Funded Course & 6:30 PM IST Google Meet schedule.`,
  );

  const faqs = [
    ...city.extraFaqs,
    {
      q: `Are forex trading signals legal or safe for traders in ${city.name}, ${city.state}?`,
      a: `No. Unregistered paid buy/sell forex signals violate SEBI Investment Adviser (2013) and Research Analyst (2014) norms across India, and unauthorized offshore spot-forex brokers sit on the 95-entity RBI Alert List under FEMA (1999). Instead of selling signals, MARKOS teaches ${city.name} traders 0.5% risk sizing, market structure, and journal discipline during weekday IST evening Google Meet sessions.`,
    },
    {
      q: `Is a funded account legal for traders in ${city.name}, India?`,
      a: "There is no one-word legal answer. Under RBI and FEMA rules, Indian residents may trade permitted currency derivatives only on recognised Indian exchanges through SEBI-registered brokers. Global prop-firm evaluations are typically structured as simulated skill assessments: check current RBI/FEMA guidance and consult a qualified CA before paying.",
    },
    {
      q: `How do traders in ${city.name} get payouts from prop firms like FundingPips or Alpha Capital?`,
      a: "Most global prop firms pay verified rewards via Riseworks, international wire transfer, or stablecoin crypto rails rather than direct UPI. Always verify current payout routes, KYC requirements, and Indian income-tax reporting with a Chartered Accountant.",
    },
    {
      q: `How does MARKOS's daily Google Meet live trading stream help ${city.name} traders?`,
      a: `Every weekday in IST, MARKOS runs a private live Google Meet session covering market context, XAUUSD gold and forex levels, 0.5%–1% risk sizing, and honest post-session trade reviews: helping ${city.name} traders build consistency without buying risky passing services.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: cityTitle(city),
        inLanguage: "en-IN",
        about: [
          { "@type": "City", name: city.name },
          { "@type": "State", name: city.state },
          { "@type": "Thing", name: "Funded trading account" },
          { "@type": "Thing", name: "Daily Google Meet live trading stream" },
        ],
        publisher: { "@id": `${SITE_URL}/#organization` },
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
            name: "India",
            item: absoluteUrl("/india"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: city.name,
            item: absoluteUrl(path),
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

  const otherCities = INDIA_CITIES.filter((c) => c.slug !== city.slug).slice(
    0,
    6,
  );

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>
              MARKOS / INDIA / {city.name.toUpperCase()}
            </p>
            <h1>
              Forex trading community, mentor &amp; live desk in {city.name}
            </h1>
            <p className={styles.lede}>
              <strong>Direct answer:</strong> Searching for a legitimate forex
              trading community, trading mentor, or funded-account group in{" "}
              {city.name} ({city.neighborhoods.slice(0, 4).join(", ")}) without
              Telegram signal scams? MARKOS runs weekday evening Google Meet
              study sessions (6:30 PM to 9:30 PM IST), 0.5% risk discipline, and
              honest RBI/SEBI compliance guidance for traders across {city.name}{" "}
              and {city.state}.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement={`india-${city.slug}-hero`}
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                Join from {city.name} on WhatsApp (+91 91875 87488)
              </WhatsAppLink>
              <Link className={styles.action} href="/funded-account-guide">
                FUNDED ACCOUNT RULES GUIDE →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>FOR TRADERS IN {city.name.toUpperCase()}</p>
            <h2>Built for how {city.name} traders actually trade</h2>
          </div>
          <p>{city.traderProfile}</p>
          <p>{city.localAngle}</p>

          <div className={local.table}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Session</th>
                  <th scope="col">{city.name} time (IST)</th>
                  <th scope="col">Focus inside MARKOS Google Meet</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>London Open</td>
                  <td>1:30 PM – 4:30 PM IST (winter)</td>
                  <td>Asian high/low sweeps, EURUSD, GBPUSD &amp; XAUUSD context</td>
                </tr>
                <tr>
                  <td>London–NY Overlap</td>
                  <td>6:30 PM – 9:30 PM IST (winter)</td>
                  <td>Prime XAUUSD volatility, risk sizing &amp; after-work live review</td>
                </tr>
                <tr>
                  <td>Daily Review &amp; Q&amp;A</td>
                  <td>Weekdays on Google Meet &amp; WhatsApp</td>
                  <td>Drawdown protection, consistency rules &amp; journal breakdowns</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>ESSENTIAL GUIDES</p>
            <h2>Read before paying for any funded account from {city.name}</h2>
          </div>
          <ul className={local.links}>
            <li>
              <Link href="/insights/forex-gold-trading-guide-malayalam-kerala-2027">
                Kerala Malayalam &amp; India State-Wise Forex &amp; Gold Guide (2027):
                RBI Oct 2026 Rule, MCX, ₹12L Tax &amp; e-FIRA
              </Link>
            </li>
            <li>
              <Link href="/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027">
                I Only Trade XAUUSD (2027): Gold Cheat Sheet, 5 Strategies, ICT
                Killzones &amp; 4 Scalping Rules
              </Link>
            </li>
            <li>
              <Link href="/insights/forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027">
                Forex Basics &amp; Fundamentals Explained Like You Are 12 &amp; 15:
                4 Major News Catalysts, 3 Pairs &amp; 5 Free Sites
              </Link>
            </li>
            <li>
              <Link href="/insights/forex-trading-community-groups-signals-mentor-india-2026">
                Forex Trading Community, Groups, Signals &amp; Mentor in India
                (2026): Legal &amp; Scam Audit
              </Link>
            </li>
            <li>
              <Link href="/trading-community">
                MARKOS Forex Trading Community India: Signals vs. Mentorship
                Matrix &amp; 0.5% Calculator
              </Link>
            </li>
            <li>
              <Link href="/trading-education">
                Forex Trading Mentor Syllabus &amp; 7-Point Verification
                Checklist (India &amp; Kerala)
              </Link>
            </li>
            <li>
              <Link href="/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist">
                FundingPips rules explained (2024–2026) &amp; printable PDF checklist
              </Link>
            </li>
            <li>
              <Link href="/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026">
                Which prop firm is safe now? Payouts in India &amp; FTMO legal check
              </Link>
            </li>
            <li>
              <Link href="/insights/how-to-link-funded-account-tradingview-mt5-tradovate">
                How to link a funded account to TradingView, MT5 &amp; Tradovate
              </Link>
            </li>
            <li>
              <Link href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026">
                Best forex trading course in India, {city.name} &amp; 60-day beginner roadmap (2026)
              </Link>
            </li>
            <li>
              <Link href="/insights/funded-account-in-india-meaning-price-free-challenge-2026">
                Funded account prices in India (2026): $10K-$100K USD/INR table, RBI/SEBI doubts &amp; payouts
              </Link>
            </li>
            <li>
              <Link href="/insights/how-to-use-claude-for-trading-in-india-1000-dollar-workflow">
                Using Claude AI for trading in India: real prompt workflow &amp; risk rules
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>FAQ · {city.name.toUpperCase()}</p>
            <h2>Questions from {city.name} traders</h2>
          </div>
          <div style={{ display: "grid", gap: "1rem", marginTop: "1.25rem" }}>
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
              placement={`india-${city.slug}-faq`}
              target="_blank"
              rel="noreferrer"
            >
              Message MARKOS from {city.name} on WhatsApp
            </WhatsAppLink>
            <Link className={styles.action} href="/india">
              ALL INDIAN CITIES →
            </Link>
          </div>

          <div className={styles.sectionHeader}>
            <p className={styles.label}>OTHER INDIAN CITIES</p>
            <h2>Nearby MARKOS city guides</h2>
          </div>
          <div className={local.countryGrid}>
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                className={local.countryCard}
                href={`/india/${other.slug}`}
              >
                <strong>{other.name}</strong>
                <span>{other.state}</span>
              </Link>
            ))}
          </div>

          <p className={styles.legal}>
            Education and community only, not SEBI-registered investment
            advice, legal advice, or tax advice. Prop-firm evaluations carry a
            high risk of loss and no pass, funding, or payout is guaranteed.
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

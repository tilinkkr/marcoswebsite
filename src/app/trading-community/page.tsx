import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { FundedRiskCalculator } from "@/components/insights/FundedRiskCalculator";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import local from "../gcc/gcc.module.css";
import styles from "../marketing.module.css";

export const metadata: Metadata = {
  title: "Forex Trading Community & Groups in India (2026): Mentor vs Signals",
  description:
    "Compare forex trading communities, groups & signal scams in India (2026): SEBI/RBI rules, 4-way mentor audit table, 0.5% risk calculator & IST schedule.",
  alternates: { canonical: "/trading-community" },
  openGraph: {
    title:
      "Forex Trading Community & Groups in India (2026): Mentor vs Signals | MARKOS",
    description:
      "Compare forex trading communities, groups & signal scams in India (2026): SEBI/RBI rules, 4-way mentor audit table, 0.5% risk calculator & IST schedule.",
    url: "/trading-community",
    images: [
      {
        url: "/images/brand/markos-og.jpg",
        width: 1200,
        height: 630,
        alt: "MARKOS Forex Trading Community & Mentorship in India and Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Forex Trading Community & Groups in India (2026): Mentor vs Signals | MARKOS",
    description:
      "Transparent forex trading community across India, Kerala & GCC: zero signal selling, 0.5% risk math, named mentors & weekday IST Google Meet sessions.",
    images: ["/images/brand/markos-og.jpg"],
  },
};

const communityFaqs = [
  {
    q: "What is the best forex trading community in India for beginners and working professionals?",
    a: "A reliable forex trading community in India teaches repeatable risk math (0.25% to 0.50% per trade), discloses RBI FEMA and SEBI boundaries honestly, shows losing setups alongside winners, and never pushes offshore broker deposit links. MARKOS hosts weekday evening Google Meet sessions (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST) in English and Malayalam for traders across Kerala, Maharashtra, Karnataka, Tamil Nadu, Delhi NCR, Gujarat, Telangana, and all Indian states.",
  },
  {
    q: "Are forex trading signals legal or safe in India in 2026?",
    a: "No. Unregistered paid buy/sell forex signals targeting Indian residents violate SEBI Investment Adviser (2013) and Research Analyst (2014) norms, and retail spot forex trading via unauthorized offshore apps violates RBI's FEMA (1999). Most free Telegram signal rooms earn broker IB commissions when members overtrade. MARKOS does not sell forex signals; instead, mentors teach market structure, risk sizing, and trade-log discipline.",
  },
  {
    q: "How do I find a legitimate forex trading WhatsApp group in India without falling for scams?",
    a: "Avoid open public WhatsApp invite directories and anonymous Telegram rooms that promise guaranteed returns or 90% win rates. Verify five things before joining: named leadership, zero broker affiliate deposit requirements, transparent published fees, honest SEBI/RBI non-advisory disclosures, and live interactive Q&A. You can verify MARKOS directly 1-to-1 on WhatsApp (+91 91875 87488) before paying a rupee.",
  },
  {
    q: "What happens inside the MARKOS trading community every weekday?",
    a: "Members join our private weekday Google Meet study desk during the London-to-New-York overlap (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST) to review pre-session macro catalysts, XAUUSD, FX, and NASDAQ (MNQ) market structure, position-sizing math, prop-firm drawdown rules, and honest post-session trade journals.",
  },
  {
    q: "Is MARKOS a SEBI-registered advisory or account-passing service?",
    a: "No. MARKOS is strictly an educational trading community and peer-review desk. We are not registered with SEBI as an investment adviser or research analyst, never provide buy/sell calls, never manage client capital, never run prop-firm account-passing services, and never guarantee challenge passes or profits.",
  },
  {
    q: "How do traders from Kerala, Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, or the GCC join?",
    a: "Send one message on WhatsApp to +91 91875 87488 in English or Malayalam. Our desk team explains the weekday IST/GST schedule, risk syllabus, and transparent $100 Founding Pass (one-time access) with zero high-pressure sales tactics.",
  },
];

const mentors = [
  {
    id: "mentor-rahul",
    name: "Rahul Raja",
    slug: "rahul-raja",
    role: "COO & Lead Trading Mentor",
    languages: "English, Malayalam",
    focus:
      "10+ years analyzing FX market structure, XAUUSD volatility, NASDAQ (MNQ) liquidity, and post-session journal discipline across India, Kerala, and GCC cohorts.",
  },
  {
    id: "mentor-linu",
    name: "Linu Babu",
    slug: "linu-babu",
    role: "Co-Founder & Risk Operations Lead",
    languages: "English, Malayalam",
    focus:
      "Prop-firm rulebook audits (static vs trailing drawdown, consistency limits, payout rails), India FEMA/SEBI literacy disclosures, and member onboarding accountability.",
  },
  {
    id: "mentor-sahal",
    name: "Sahal",
    slug: "sahal",
    role: "Systems & Trading Tools Lead",
    languages: "English, Malayalam",
    focus:
      "TradingView, MT5, and Tradovate risk workflows, quantitative trade-log review systems, and read-only AI compliance checklists.",
  },
];

export default function TradingCommunityPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I am looking for a genuine forex trading community and mentor in India (zero signals). Please share your weekday IST schedule and details.",
  );
  const gccWhatsapp = getWhatsAppUrl(
    "Hi MARKOS, I am trading from the UAE/GCC. Please share your 5:00 PM GST community schedule and onboarding details.",
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: "MARKOS",
        alternateName: "MARKOS Forex Trading Community India",
        url: `${SITE_URL}/`,
        areaServed: [
          {
            "@type": "Country",
            name: "India",
            sameAs: "https://www.wikidata.org/wiki/Q668",
          },
          {
            "@type": "State",
            name: "Kerala",
            sameAs: "https://www.wikidata.org/wiki/Q1186",
          },
        ],
        knowsAbout: [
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
          {
            "@type": "Thing",
            name: "Financial literacy",
            sameAs: "https://www.wikidata.org/wiki/Q1416374",
          },
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/team/authors/rahul-raja#person`,
        name: "Rahul Raja",
        jobTitle: "COO & Lead Trading Mentor",
        url: absoluteUrl("/team/authors/rahul-raja"),
        worksFor: { "@id": `${SITE_URL}/#organization` },
        knowsLanguage: ["en", "ml"],
        knowsAbout: [
          "Risk management",
          "Foreign exchange market",
          "XAUUSD market structure",
          "Position sizing",
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/team/authors/linu-babu#person`,
        name: "Linu Babu",
        jobTitle: "Co-Founder & Risk Operations Lead",
        url: absoluteUrl("/team/authors/linu-babu"),
        worksFor: { "@id": `${SITE_URL}/#organization` },
        knowsLanguage: ["en", "ml"],
        knowsAbout: [
          "Prop-firm drawdown rules",
          "Trading risk discipline",
          "Indian trading regulatory literacy",
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/trading-community")}#webpage`,
        url: absoluteUrl("/trading-community"),
        name: "Forex Trading Community & Groups in India (2026): Mentor vs Signals | MARKOS",
        inLanguage: ["en-IN", "ml-IN"],
        dateModified: "2026-12-09",
        mainEntity: { "@id": `${SITE_URL}/#organization` },
        author: { "@id": `${SITE_URL}/team/authors/rahul-raja#person` },
        mentions: [
          {
            "@type": "GovernmentOrganization",
            name: "Securities and Exchange Board of India",
            sameAs: "https://www.wikidata.org/wiki/Q2560654",
          },
          {
            "@type": "GovernmentOrganization",
            name: "Reserve Bank of India",
            sameAs: "https://www.wikidata.org/wiki/Q208568",
          },
        ],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Service",
        "@id": `${absoluteUrl("/trading-community")}#community-service`,
        name: "MARKOS Risk-First Forex Trading Community & Weekday Google Meet Study Desk",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          {
            "@type": "Country",
            name: "India",
            sameAs: "https://www.wikidata.org/wiki/Q668",
          },
          {
            "@type": "State",
            name: "Kerala",
            sameAs: "https://www.wikidata.org/wiki/Q1186",
          },
          "United Arab Emirates",
          "GCC",
        ],
        offers: {
          "@type": "Offer",
          price: "100",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: absoluteUrl("/join"),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/trading-community")}#faq`,
        inLanguage: ["en-IN", "ml-IN"],
        mainEntity: communityFaqs.map((item) => ({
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
            name: "Forex Trading Community India",
            item: absoluteUrl("/trading-community"),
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
              MARKOS / FOREX TRADING COMMUNITY &amp; GROUPS · INDIA, KERALA &amp;
              GCC (2026)
            </p>
            <h1>
              FOREX TRADING COMMUNITY &amp; MENTOR DESK
              <br />
              <span>FOR INDIA, KERALA &amp; THE GCC.</span>
            </h1>
            <p className={styles.lede}>
              <strong>Direct answer:</strong> MARKOS is a Kerala-founded,
              pan-India trading education community serving learners across all
              28 Indian states and the GCC in English and Malayalam. Instead of
              selling illegal Telegram forex signals or pushing offshore broker
              deposit links, we run structured weekday evening Google Meet study
              sessions (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST)
              centered on 0.5% risk sizing, market structure, and honest
              trade-log accountability.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              {whatsapp ? (
                <WhatsAppLink
                  className={styles.action}
                  href={whatsapp}
                  placement="trading-community-hero"
                  target="_blank"
                  rel="noreferrer"
                  data-whatsapp-primary
                >
                  <WhatsAppIcon size={17} />
                  <span>VERIFY ON WHATSAPP FIRST (+91 91875 87488)</span>
                  <ArrowUpRight size={17} aria-hidden />
                </WhatsAppLink>
              ) : null}
              <Link className={styles.action} href="/join">
                VIEW $100 FOUNDING PASS <ArrowUpRight size={17} aria-hidden />
              </Link>
              <Link
                className={styles.action}
                href="/insights/forex-trading-community-groups-signals-mentor-india-2026"
              >
                READ 2026 INDIA LEGAL &amp; SCAM AUDIT{" "}
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section
          className={styles.section}
          aria-labelledby="community-vs-signals"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.label}>2026 INDIA COMMUNITY &amp; SIGNALS AUDIT</p>
            <h2 id="community-vs-signals">
              How Does MARKOS Compare to Forex Signal Groups &amp; WhatsApp Spam
              Rooms?
            </h2>
          </div>
          <p
            style={{
              maxWidth: "56rem",
              color: "rgba(241, 238, 231, 0.82)",
              lineHeight: 1.75,
              fontSize: "1.02rem",
            }}
          >
            Unregistered paid forex signals targeting Indian residents violate
            SEBI Investment Adviser (2013) and Research Analyst (2014) rules,
            and retail spot forex trading via unauthorized offshore apps
            violates RBI&apos;s FEMA (1999) (with 95 entities on the RBI Alert
            List). Traders searching for forex trading groups or signals in
            India actually want structured execution clarity without blowing
            drawdown limits. Compare the four models transparently below before
            paying anyone:
          </p>

          <div className={local.table}>
            <table>
              <caption>
                MARKOS Risk-First Mentorship Community vs. Telegram Signal
                Channels, Public WhatsApp Groups &amp; Recorded Courses (2026)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Evaluation Criteria</th>
                  <th scope="col">MARKOS Mentorship Community</th>
                  <th scope="col">Telegram Forex Signal Groups</th>
                  <th scope="col">Public WhatsApp Spam Groups</th>
                  <th scope="col">Pre-Recorded Courses</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Core Deliverable</strong>
                  </td>
                  <td>
                    0.25% to 0.50% risk math, session planning, market structure
                    education, and trade-log reviews
                  </td>
                  <td>
                    Blind buy/sell entry/SL/TP alerts with zero transferable
                    methodology
                  </td>
                  <td>
                    Bot-filled chats pushing fake &quot;Professor&quot; apps and
                    account-passing schemes
                  </td>
                  <td>
                    Outdated video playlists with zero real-time Q&amp;A or
                    journal feedback
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>India SEBI / RBI Compliance</strong>
                  </td>
                  <td>
                    Pure education &amp; peer community; explicit non-SEBI
                    disclosure; zero buy/sell tips
                  </td>
                  <td>
                    Unregistered advisory (SEBI IA/RA violation); often tied to
                    RBI Alert List apps
                  </td>
                  <td>
                    Triggers SEBI + WhatsApp Scam Alert; frequent cyber-cell
                    (1930) fraud reports
                  </td>
                  <td>
                    Usually ignores RBI FEMA, NSE ETCD limits, and prop-firm
                    compliance rules
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Broker IB Conflict</strong>
                  </td>
                  <td>
                    <strong>Zero</strong> offshore broker deposit links or
                    trading-volume kickbacks
                  </td>
                  <td>
                    High: &quot;Free VIP&quot; requires depositing under the
                    admin&apos;s offshore IB code
                  </td>
                  <td>
                    High: fake broker APKs and personal UPI/USDT deposit traps
                  </td>
                  <td>
                    Mixed: many upsell expensive mentorship tiers after basic
                    theory
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Schedule &amp; Accountability</strong>
                  </td>
                  <td>
                    Mon to Fri evening Google Meet (6:30 PM to 9:30 PM IST /
                    5:00 PM Dubai GST) + verified WhatsApp desk
                  </td>
                  <td>
                    Unscheduled alerts; losing calls frequently edited or
                    deleted
                  </td>
                  <td>
                    Anonymous numbers; instant blocking once fees are paid
                  </td>
                  <td>Self-paced alone with no peer or mentor review</td>
                </tr>
                <tr>
                  <td>
                    <strong>Named Mentors &amp; Fee</strong>
                  </td>
                  <td>
                    Named team (Rahul Raja, Linu Babu, Sahal); transparent $100
                    Founding Pass
                  </td>
                  <td>Pseudonymous handles with cropped demo screenshots</td>
                  <td>Impersonated identities and fake student testimonials</td>
                  <td>₹15,000 to ₹80,000 upfront with rigid refund clauses</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          className={styles.section}
          aria-labelledby="interactive-risk-tool"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.label}>INTERACTIVE RISK TOOL · FREE UTILITY</p>
            <h2 id="interactive-risk-tool">
              Calculate Your 0.5% Position Size Before Joining Any Group
            </h2>
          </div>
          <p
            style={{
              maxWidth: "52rem",
              color: "rgba(241, 238, 231, 0.78)",
              lineHeight: 1.7,
              marginBottom: "1.5rem",
            }}
          >
            Roughly 78% of mechanical prop-firm and beginner forex failures come
            from oversizing a single losing day rather than missing signals. Use
            our interactive calculator to check exact XAUUSD, EURUSD, and NASDAQ
            (MNQ) position sizes at 0.25% to 0.50% risk per trade:
          </p>
          <FundedRiskCalculator
            slug="trading-community"
            category="FOREX COMMUNITY"
            preset={{ account: 10000, instrument: "xauusd" }}
          />
        </section>

        <section
          className={styles.section}
          aria-labelledby="mentors-accountability"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.label}>NAMED MENTOR ACCOUNTABILITY</p>
            <h2 id="mentors-accountability">
              Who Leads the MARKOS Mentorship &amp; Education Desk?
            </h2>
          </div>
          <div className={local.countryGrid}>
            {mentors.map((mentor) => (
              <article
                key={mentor.id}
                id={mentor.id}
                className={local.countryCard}
                style={{ padding: "1.25rem", gap: "0.55rem" }}
              >
                <span className={styles.label}>{mentor.role}</span>
                <strong style={{ fontSize: "1.2rem" }}>{mentor.name}</strong>
                <span style={{ color: "rgba(241, 238, 231, 0.8)" }}>
                  {mentor.focus}
                </span>
                <span>Languages: {mentor.languages}</span>
                <Link
                  href={`/team/authors/${mentor.slug}`}
                  style={{
                    color: "#4ade80",
                    fontSize: "0.82rem",
                    textDecoration: "underline",
                    marginTop: "0.25rem",
                  }}
                >
                  Inspect verified profile &amp; published guides →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>ALL-INDIA, KERALA &amp; GCC PATHS</p>
            <h2>EXPLORE YOUR REGIONAL HUB &amp; MENTORSHIP PATH.</h2>
          </div>
          <div className={styles.paths}>
            <article className={styles.path}>
              <p className={styles.label}>ALL 28 INDIAN STATES &amp; 8 UTS</p>
              <h3>PAN-INDIA FOREX &amp; MENTOR HUB.</h3>
              <p>
                Explore our 6-region state coverage table across Maharashtra,
                Karnataka, Tamil Nadu, Telangana, Delhi NCR, Gujarat, West
                Bengal, Punjab, Rajasthan, UP, MP, and Kerala with uniform
                RBI/SEBI clarity.
              </p>
              <Link className={styles.action} href="/india">
                EXPLORE ALL-INDIA HUB <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>KERALA &amp; MALAYALAM DESK</p>
              <h3>VERIFIED MALAYALAM COMMUNITY.</h3>
              <p>
                Connect with disciplined traders across Kochi, Kozhikode
                (Calicut), Malappuram, Thrissur, Trivandrum, and Kannur with
                zero Telegram signal spam.
              </p>
              <Link className={styles.action} href="/kerala">
                KERALA COMMUNITY HUB <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>STRUCTURED GUIDANCE &amp; SYLLABUS</p>
              <h3>FOREX TRADING MENTORSHIP (EN / ML).</h3>
              <p>
                Review our 6-module risk syllabus, 7 questions to ask any forex
                mentor in India before paying, and weekday IST session workflow.
              </p>
              <Link className={styles.action} href="/trading-education">
                VIEW MENTORSHIP SYLLABUS <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>TRADING FROM DUBAI, UAE OR GCC?</p>
              <h3>AFTER-WORK GULF HOURS.</h3>
              <p>
                NRI and GCC traders join from UAE, Saudi Arabia, Qatar, Kuwait,
                Oman, and Bahrain during 5:00 PM GST / 4:00 PM AST evening study
                sessions.
              </p>
              <WhatsAppLink
                className={styles.action}
                href={gccWhatsapp}
                placement="trading-community-gcc"
                target="_blank"
                rel="noreferrer"
              >
                GCC WHATSAPP DESK <ArrowUpRight size={17} aria-hidden />
              </WhatsAppLink>
            </article>
          </div>

          <div
            className={styles.sectionHeader}
            style={{ marginTop: "3.5rem" }}
          >
            <p className={styles.label}>DIRECT ANSWERS (VISIBLE Q&amp;A)</p>
            <h2>
              FREQUENTLY ASKED QUESTIONS ABOUT FOREX COMMUNITIES &amp; SIGNALS
              IN INDIA.
            </h2>
          </div>
          <div style={{ display: "grid", gap: "1rem" }}>
            {communityFaqs.map((item) => (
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

          <p className={styles.legal}>
            Educational community and peer mentorship only: MARKOS is not
            registered with SEBI as an investment adviser or research analyst,
            does not sell buy/sell forex signals, does not manage client funds,
            and never guarantees challenge passes, payouts, or profits. Always
            verify RBI FEMA and SEBI rules before trading.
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

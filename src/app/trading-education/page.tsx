import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import local from "../gcc/gcc.module.css";
import styles from "../marketing.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "Learn Forex & Pass Funded Accounts (2026): 12 Free Modules",
  },
  description:
    "Beginner-to-funded forex course in India, Bangalore, Kerala & GCC: get 12 free starter modules, 60-day roadmap & weekday 6:30 PM IST live trading desk.",
  alternates: { canonical: "/trading-education" },
  openGraph: {
    title: "Learn Forex & Pass Funded Accounts (2026): 12 Free Modules",
    description:
      "Beginner-to-funded forex course in India, Bangalore, Kerala & GCC: get 12 free starter modules, 60-day roadmap & weekday 6:30 PM IST live trading desk.",
    url: "/trading-education",
    images: [
      {
        url: "/images/brand/markos-og.jpg",
        width: 1200,
        height: 630,
        alt: "MARKOS Best Forex Trading Course & Live Mentor Desk in India, Bangalore and Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Forex & Pass Funded Accounts (2026): 12 Free Modules",
    description:
      "Beginner-to-funded forex course in India, Bangalore, Kerala & GCC: get 12 free starter modules, 60-day roadmap & weekday 6:30 PM IST live trading desk.",
    images: ["/images/brand/markos-og.jpg"],
  },
};

const syllabusRows = [
  {
    module: "Module 01",
    topic: "Market Structure & Liquidity Sessions",
    skill:
      "Currency pairs, XAUUSD (Gold) & NASDAQ (MNQ) session behaviour across London and NY overlaps",
    rule: "Focus on 6:30 PM to 9:30 PM IST / 5:00 PM Dubai GST high-liquidity hours",
  },
  {
    module: "Module 02",
    topic: "Position Sizing & Drawdown Survival Math",
    skill:
      "Exact lot-size calculation (0.01 lot XAUUSD = $1/$1 move), stop-loss placement & daily circuit breakers",
    rule: "Hard 0.25% to 0.50% risk per trade; 1.0% to 1.5% personal daily loss cap",
  },
  {
    module: "Module 03",
    topic: "Prop-Firm Rulebook & Evaluation Audits",
    skill:
      "Static vs EOD vs intraday trailing drawdown, consistency ceilings (20%-40%), news locks & payout rails",
    rule: "Verify live firm ToS before checkout; never pay third-party passing services",
  },
  {
    module: "Module 04",
    topic: "Weekday Live Study Desk & Journaling",
    skill:
      "Pre-session planning, written invalidation, no-trade-day discipline & honest losing-trade post-mortems",
    rule: "Process scored independently from single-trade PnL outcomes",
  },
  {
    module: "Module 05",
    topic: "India & GCC Regulatory & Tax Literacy",
    skill:
      "SEBI domestic apps (NSE/MCX) vs 95-entity RBI Alert List, Riseworks e-FIRA trail & CA ITR-3 readiness",
    rule: "Educational compliance overview; consult a licensed CA for personal tax filings",
  },
  {
    module: "Module 06",
    topic: "30-Day Repeatable Independent Routine",
    skill:
      "Executing cleanly without Telegram signal dependency, overtrading, or emotional revenge spirals",
    rule: "Log 20+ rule-clean demo trades before risking evaluation capital",
  },
];

const mentorAuditChecklist = [
  "Are the mentors named publicly with verifiable multi-year trading & operational roles (not anonymous Telegram handles)?",
  "Do they explicitly refuse to sell buy/sell signals, guaranteed returns, or illegal account-passing services?",
  "Is there zero requirement to deposit capital through an offshore broker IB referral link?",
  "Do they teach fixed 0.25% to 0.50% per-trade risk math and show losing trades alongside winning setups?",
  "Are sessions conducted live during working-professional IST evening hours (6:30 PM to 9:30 PM IST) rather than only stale recorded videos?",
  "Do they publish transparent fees, clear scope, and honest SEBI/RBI non-advisory disclosures upfront?",
  "Can you verify the real team directly on WhatsApp (+91 91875 87488) before committing any fee?",
];

const courseFaqs = [
  {
    q: "How do I choose a genuine forex trading mentor in India or Kerala in 2026?",
    a: "Audit four hard facts before paying any academy or mentor: (1) named instructors who show live session reasoning rather than edited PnL screenshots, (2) hard 0.25% to 0.50% risk-sizing and drawdown survival math, (3) zero buy/sell signal selling or offshore broker IB deposit requirements, and (4) clear RBI FEMA and SEBI non-advisory disclosures. MARKOS meets all four standards across Kerala, all Indian states, and the GCC.",
  },
  {
    q: "Is MARKOS a recorded video playlist or live weekday mentorship classes?",
    a: "Unlike pre-recorded playlists that leave beginners alone when volatility spikes, MARKOS centers on weekday evening live Google Meet classes (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST), pre-session planning, and direct trade-journal feedback from Rahul Raja and our desk team in English and Malayalam.",
  },
  {
    q: "Can working professionals from Mumbai, Bengaluru, Delhi, Hyderabad, Chennai, or Kochi attend?",
    a: "Yes. Because active London-to-New-York liquidity occurs between 6:30 PM and 9:30 PM IST (5:00 PM to 8:00 PM Dubai GST), salaried engineers, finance professionals, and Gulf NRIs across all Indian states can join live after office hours without missing work.",
  },
  {
    q: "Does MARKOS teach in both English and Malayalam?",
    a: "Yes. Core frameworks, risk sheets, and pan-India Q&A run in clear Indian English, with full bilingual Malayalam support for Kerala traders (Kochi, Kozhikode, Thrissur, Malappuram, Trivandrum) and Malayali expats across the GCC.",
  },
  {
    q: "Can complete beginners start safely without buying an expensive funded account first?",
    a: "Yes. Complete beginners start on free demo platforms with written 0.5% risk limits and journaled execution practice before ever paying a prop-firm evaluation fee. Message +91 91875 87488 on WhatsApp first to check if the current schedule fits you.",
  },
];

export default function TradingEducationPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS Desk, [QUALIFIED REQUEST | FOREX COURSE + 12 FREE PRE-FUNDED MODULES] Confirmed: serious learner (no free accounts/signals). Share your 60-Day Forex Roadmap, Free 12-Module Pre-Funded Course & $100 Founding Pass live class schedule.",
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/trading-education")}#webpage`,
        url: absoluteUrl("/trading-education"),
        name: "Forex Trading Mentor & Live Course: India & Kerala (2026) | MARKOS",
        inLanguage: ["en-IN", "ml-IN"],
        dateModified: "2026-12-21",
        mainEntity: { "@id": `${absoluteUrl("/trading-education")}#curriculum-list` },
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
        "@type": "ItemList",
        "@id": `${absoluteUrl("/trading-education")}#curriculum-list`,
        name: "MARKOS Structured Trading Mentorship Curriculum (India & Kerala)",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "Course",
              "@id": `${absoluteUrl("/trading-education")}#risk-management`,
              url: `${absoluteUrl("/trading-education")}#risk-management`,
              name: "Position Sizing and Drawdown Risk Management",
              description:
                "Structured training on fixed 0.25% to 0.50% per-trade risk caps, daily loss limits, and capital preservation math for Indian and GCC traders.",
              educationalLevel: "Beginner to Intermediate",
              inLanguage: ["en-IN", "ml-IN"],
              provider: {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: "MARKOS",
                sameAs: SITE_URL,
              },
              offers: {
                "@type": "Offer",
                category: "Paid",
                price: "100",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: absoluteUrl("/join"),
              },
              hasCourseInstance: {
                "@type": "CourseInstance",
                courseMode: "online",
                courseWorkload: "PT15H",
                instructor: { "@id": `${SITE_URL}/team/authors/rahul-raja#person` },
                location: {
                  "@type": "VirtualLocation",
                  url: absoluteUrl("/join"),
                },
              },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "Course",
              "@id": `${absoluteUrl("/trading-education")}#session-structure`,
              url: `${absoluteUrl("/trading-education")}#session-structure`,
              name: "Market Structure and IST Session Planning Fundamentals",
              description:
                "Educational breakdown of London and New York overlap liquidity cycles (6:30 PM to 9:30 PM IST), macro catalysts, and post-session journaling.",
              educationalLevel: "Beginner to Intermediate",
              inLanguage: ["en-IN", "ml-IN"],
              provider: {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: "MARKOS",
                sameAs: SITE_URL,
              },
              offers: {
                "@type": "Offer",
                category: "Paid",
                price: "100",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: absoluteUrl("/join"),
              },
              hasCourseInstance: {
                "@type": "CourseInstance",
                courseMode: "online",
                courseWorkload: "PT15H",
                instructor: { "@id": `${SITE_URL}/team/authors/rahul-raja#person` },
              },
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "Course",
              "@id": `${absoluteUrl("/trading-education")}#regulatory-literacy`,
              url: `${absoluteUrl("/trading-education")}#regulatory-literacy`,
              name: "Indian FX Regulatory Literacy and Signal Scam Avoidance",
              description:
                "Overview of RBI FEMA 1999 boundaries, SEBI IA/RA rules, prop-firm rule audits, and vetting unauthorized Telegram/WhatsApp signal groups.",
              educationalLevel: "Beginner to Intermediate",
              inLanguage: ["en-IN", "ml-IN"],
              provider: {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: "MARKOS",
                sameAs: SITE_URL,
              },
              offers: {
                "@type": "Offer",
                category: "Paid",
                price: "100",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: absoluteUrl("/join"),
              },
              hasCourseInstance: {
                "@type": "CourseInstance",
                courseMode: "online",
                courseWorkload: "PT10H",
                instructor: { "@id": `${SITE_URL}/team/authors/linu-babu#person` },
              },
            },
          },
        ],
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
            name: "Forex Trading Mentor & Education",
            item: absoluteUrl("/trading-education"),
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/trading-education")}#faq`,
        inLanguage: ["en-IN", "ml-IN"],
        mainEntity: courseFaqs.map((item) => ({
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
              MARKOS / FOREX TRADING MENTOR &amp; GUIDANCE · INDIA, KERALA &amp;
              MALAYALAM
            </p>
            <h1>
              BEST FOREX TRADING COURSE &amp; LIVE MENTORSHIP{" "}
              <br />
              <span>INDIA, BANGALORE, KERALA &amp; GCC (EN / MALAYALAM).</span>
            </h1>
            <p className={styles.lede}>
              <strong>Direct answer:</strong> MARKOS provides process-first
              forex, XAUUSD (Gold), and drawdown risk mentorship through live
              weekday evening Google Meet classes (6:30 PM to 9:30 PM IST / 5:00
              PM Dubai GST) led by named mentors Rahul Raja and Linu Babu.
              Designed for beginners and working professionals across all Indian
              states and Kerala who want structured risk discipline instead of
              paid signal tips or recorded video playlists.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              {whatsapp ? (
                <WhatsAppLink
                  className={styles.action}
                  href={whatsapp}
                  placement="trading-education-landing"
                  target="_blank"
                  rel="noreferrer"
                  data-whatsapp-primary
                >
                  <WhatsAppIcon size={17} />
                  <span>ASK OUR MENTOR DESK ON WHATSAPP</span>
                  <ArrowUpRight size={17} aria-hidden />
                </WhatsAppLink>
              ) : null}
              <Link className={styles.action} href="/join">
                VIEW $100 FOUNDING PASS <ArrowUpRight size={17} aria-hidden />
              </Link>
              <Link
                className={styles.action}
                href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026"
              >
                60-DAY ROADMAP &amp; COURSE FEE AUDIT{" "}
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="prefunded-12-modules">
          <div className={styles.sectionHeader}>
            <p className={styles.label}>
              BEFORE YOU BUY A $10K-$100K FUNDED ACCOUNT · FREE 12-MODULE PREP
            </p>
            <h2 id="prefunded-12-modules">
              Free 12-Module Pre-Funded Course + 60-Day Bangalore &amp; Kerala Roadmap
            </h2>
          </div>
          <div className={styles.paths} style={{ marginTop: "1rem" }}>
            <article className={styles.path}>
              <p className={styles.label}>MODULES 01-06 · FREE PREP</p>
              <h3>MECHANICS, MT5/TV &amp; 1-SETUP STRUCTURE.</h3>
              <p>
                Master pips, spreads, London-NY IST killzones (6:30-9:30 PM IST),
                and clean 1-setup liquidity pullbacks before risking a single rupee
                on a funded account or ₹25K-₹80K course.
              </p>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>MODULES 07-12 · DRAWDOWN SHIELD</p>
              <h3>$10K-$100K RISK MATH, BROKERS &amp; e-FIRA PAYOUTS.</h3>
              <p>
                Lock 0.5% lot sizing, CPI/NFP news blackouts, static drawdown rules,
                and Riseworks e-FIRA / ITR-3 payout readiness for self-funded India,
                Bangalore, Kerala &amp; GCC buyers.
              </p>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>60-DAY LIVE DESK · $100 PASS</p>
              <h3>BANGALORE EVENING IST &amp; KERALA MALAYALAM TRACKS.</h3>
              <p>
                After finishing the 12 free modules, join weekday evening Google Meet
                live trade reviews with zero classroom commutes. Compare all fees in our{" "}
                <Link href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026">
                  2026 India &amp; Bangalore 60-Day Course Audit
                </Link>
                .
              </p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="syllabus-matrix">
          <div className={styles.sectionHeader}>
            <p className={styles.label}>6-MODULE STRUCTURED SYLLABUS</p>
            <h2 id="syllabus-matrix">
              What You Learn Inside MARKOS Weekday Mentorship Classes
            </h2>
          </div>
          <div className={local.table}>
            <table>
              <caption>
                MARKOS 6-Module Risk &amp; Execution Mentorship Curriculum (2026
                India &amp; GCC Cohorts)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Module</th>
                  <th scope="col">Focus Area</th>
                  <th scope="col">Core Skills Practised</th>
                  <th scope="col">Hard Risk / Compliance Standard</th>
                </tr>
              </thead>
              <tbody>
                {syllabusRows.map((row) => (
                  <tr key={row.module}>
                    <td>
                      <strong>{row.module}</strong>
                    </td>
                    <td>
                      <strong>{row.topic}</strong>
                    </td>
                    <td>{row.skill}</td>
                    <td>{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            lang="ml"
            style={{
              margin: "2rem 0 0",
              padding: "1.15rem 1.3rem",
              border: "1px solid rgb(74 222 128 / 28%)",
              borderRadius: "0.75rem",
              background: "#0b110e",
            }}
          >
            <p className={styles.label}>മലയാളം ക്ലാസുകൾ (MALAYALAM SUMMARY)</p>
            <p style={{ margin: "0.45rem 0 0", lineHeight: 1.7 }}>
              കേരളത്തിലെയും ഇന്ത്യയിലെ മറ്റ് സംസ്ഥാനങ്ങളിലെയും ഗൾഫിലെയും
              ട്രേഡർമാർക്കായി തിങ്കൾ മുതൽ വെള്ളി വരെ വൈകുന്നേരം 6:30 PM IST
              (5:00 PM Dubai GST) ലൈവ് Google Meet മെന്റർഷിപ്പ് ക്ലാസുകൾ.
              ഫോറെക്സ്, XAUUSD (ഗോൾഡ്), 0.5% റിസ്ക് മാനേജ്മെന്റ്, RBI/SEBI
              നിയമബോധവൽക്കരണം എന്നിവ മലയാളത്തിലും ഇംഗ്ലീഷിലും പഠിക്കാം (സിഗ്നൽ
              വിൽപ്പനയില്ല).
            </p>
          </div>
        </section>

        <section
          className={styles.section}
          aria-labelledby="mentor-audit-checklist"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.label}>BEFORE PAYING ANY MENTOR IN INDIA</p>
            <h2 id="mentor-audit-checklist">
              7 Questions to Ask Any Forex Trading Mentor Before Paying ₹1
            </h2>
          </div>
          <ol className={styles.benefits} style={{ listStyle: "decimal inside" }}>
            {mentorAuditChecklist.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>DIRECT ANSWERS (VISIBLE Q&amp;A)</p>
            <h2>
              FREQUENTLY ASKED QUESTIONS ON FOREX MENTORSHIP IN INDIA &amp;
              KERALA.
            </h2>
          </div>
          <div style={{ display: "grid", gap: "1rem", marginBottom: "1.75rem" }}>
            {courseFaqs.map((item) => (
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
            Educational mentorship and peer review only: MARKOS is not
            registered with SEBI as an investment adviser or research analyst,
            never provides buy/sell trading signals, and never guarantees
            challenge passes, payouts, or profits.
          </p>

          <div className={styles.paths}>
            <article className={styles.path}>
              <p className={styles.label}>INDIA LEGAL &amp; SCAM AUDIT</p>
              <h3>COMMUNITY, GROUPS, SIGNALS &amp; MENTOR GUIDE.</h3>
              <p>
                Read our complete 2026 audit comparing blind Telegram signals,
                WhatsApp groups, and structured mentorship across all 28 Indian
                states.
              </p>
              <Link
                className={styles.action}
                href="/insights/forex-trading-community-groups-signals-mentor-india-2026"
              >
                READ 2026 INDIA GUIDE <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>CAPITAL &amp; MENTOR ROI MATH</p>
              <h3>$500, $1K OR $5K IN FOREX? MENTOR &amp; YOUTUBE AUDIT.</h3>
              <p>
                Compare realistic monthly personal-capital returns vs. $100K
                funded accounts, 2026 India course fees, and the 7-point IB
                red-flag scorecard.
              </p>
              <Link
                className={styles.action}
                href="/insights/forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026"
              >
                READ CAPITAL &amp; MENTOR AUDIT{" "}
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>KERALA &amp; MALAYALAM HUB</p>
              <h3>CONNECT WITH KERALA &amp; GCC TRADERS.</h3>
              <p>
                See how traders in Ernakulam, Malappuram, Kozhikode, Trivandrum,
                and Dubai learn together without spam Telegram signals.
              </p>
              <Link className={styles.action} href="/kerala">
                KERALA TRADING COMMUNITY <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
          </div>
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

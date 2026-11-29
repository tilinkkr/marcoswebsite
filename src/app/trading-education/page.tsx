import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";

export const metadata: Metadata = {
  title: "Forex Trading Malayalam Course & Live Classes",
  description:
    "Structured forex, XAUUSD & funded-account Malayalam course and live weekday Google Meet classes for Kerala, India & GCC traders with 0.5% risk rules.",
  alternates: { canonical: "/trading-education" },
  openGraph: {
    title: "Forex Trading Malayalam Course & Live Classes | MARKOS",
    description:
      "Structured forex, XAUUSD & funded-account Malayalam course and live weekday Google Meet classes for Kerala, India & GCC traders with 0.5% risk rules.",
    url: "/trading-education", images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Funded Account & Trading Community" }]
  },
};

const modules = [
  "Module 01: Market structure, currency pairs, XAUUSD (Gold) & NASDAQ (MNQ) session behaviour in IST & GST",
  "Module 02: Fixed 0.25% to 0.50% risk sizing, lot-size calculation, and hard 1% daily drawdown stops",
  "Module 03: Prop-firm rulebook audits (static vs trailing drawdown, consistency caps, news windows & payouts)",
  "Module 04: Weekday live Google Meet observation, pre-market levels, journaling and honest mistake review",
  "Module 05: India & GCC compliance basics (SEBI/MCX vs offshore risks, Rise payouts & avoiding Telegram scams)",
  "Module 06: Building a repeatable 30-day execution routine in Malayalam and English without signal dependency",
];

const courseFaqs = [
  {
    q: "How is the MARKOS forex trading Malayalam course taught?",
    a: "Classes combine plain-language Malayalam and English explanations with weekday live Google Meet screen-share sessions (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST) so working professionals in Kerala, India and the GCC can learn live after office hours.",
  },
  {
    q: "Is this a recorded YouTube playlist or live Malayalam trading classes?",
    a: "Unlike pre-recorded playlists that never answer your trade-log mistakes, MARKOS centers on live weekday Google Meet classes, pre-session planning, and direct mentor critique from Rahul Raja and our desk team.",
  },
  {
    q: "Can complete beginners join the forex trading Malayalam class?",
    a: "Yes. Beginners start on demo accounts with written risk limits before ever paying a prop-firm evaluation fee. Message +91 91875 87488 on WhatsApp first to check whether the current batch fits your schedule.",
  },
];

export default function TradingEducationPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, please share details about your forex trading Malayalam course, live Google Meet classes, and fees.",
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${absoluteUrl("/trading-education")}#course`,
        name: "MARKOS Forex, XAUUSD & Funded-Account Trading Education (Malayalam & English)",
        description:
          "Risk-first weekday live Google Meet classes covering XAUUSD, forex structure, drawdown management and funded-account preparation for India, Kerala and GCC traders.",
        inLanguage: ["en", "ml"],
        provider: { "@id": `${SITE_URL}/#organization` },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: "PT15H",
        },
        offers: {
          "@type": "Offer",
          price: "100",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: absoluteUrl("/join"),
        },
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
            name: "Trading Education",
            item: absoluteUrl("/trading-education"),
          },
        ],
      },
      {
        "@type": "FAQPage",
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
              MARKOS / MALAYALAM &amp; ENGLISH LIVE CLASSES
            </p>
            <h1>
              FOREX TRADING MALAYALAM COURSE
              <br />
              <span>&amp; LIVE GOOGLE MEET CLASSES.</span>
            </h1>
            <p className={styles.lede}>
              Learn forex, XAUUSD (Gold) and funded-account risk management in
              Malayalam and English through live weekday evening classes (6:30
              PM IST / 5:00 PM Dubai GST). Built for traders across Kerala,
              India and the GCC who want real desk process over recorded hype.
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
                  <span>ASK ABOUT MARKOS EDUCATION ON WHATSAPP</span>
                  <ArrowUpRight size={17} aria-hidden />
                </WhatsAppLink>
              ) : null}
              <Link className={styles.action} href="/join">
                VIEW $100 FOUNDING PASS <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>SYLLABUS &amp; LEARNING AREAS</p>
            <h2>WHAT YOU STUDY INSIDE OUR LIVE CLASSES.</h2>
          </div>
          <ul className={styles.benefits}>
            {modules.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>

          <div
            lang="ml"
            style={{
              margin: "1.5rem 0",
              padding: "1.15rem 1.3rem",
              border: "1px solid rgb(74 222 128 / 28%)",
              borderRadius: "0.75rem",
              background: "#0b110e",
            }}
          >
            <p className={styles.label}>മലയാളം ക്ലാസുകൾ (MALAYALAM SUMMARY)</p>
            <p style={{ margin: "0.45rem 0 0", lineHeight: 1.65 }}>
              കേരളത്തിലെയും ഗൾഫിലെയും ട്രേഡർമാർക്കായി തിങ്കൾ മുതൽ വെള്ളി വരെ
              വൈകുന്നേരം 6:30 PM IST (5:00 PM Dubai GST) ലൈവ് Google Meet
              ക്ലാസുകൾ. ഫോറെക്സ്, XAUUSD (ഗോൾഡ്), 0.5% റിസ്ക് മാനേജ്മെന്റ്
              എന്നിവ മലയാളത്തിലും ഇംഗ്ലീഷിലും പഠിക്കാം.
            </p>
          </div>

          <div className={styles.sectionHeader} style={{ marginTop: "2rem" }}>
            <p className={styles.label}>COURSE QUESTIONS</p>
            <h2>FREQUENTLY ASKED QUESTIONS.</h2>
          </div>
          <div style={{ display: "grid", gap: "0.75rem", marginBottom: "1.5rem" }}>
            {courseFaqs.map((item) => (
              <details
                key={item.q}
                style={{
                  border: "1px solid rgb(243 241 236 / 14%)",
                  borderRadius: "0.65rem",
                  padding: "0.95rem 1.15rem",
                  background: "#0c0f0d",
                }}
              >
                <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                  {item.q}
                </summary>
                <p style={{ margin: "0.65rem 0 0", lineHeight: 1.65 }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
          <p className={styles.legal}>
            Educational classes and peer review only: MARKOS is not registered
            with SEBI as an investment adviser or research analyst, and never
            guarantees challenge passes, payouts, or profits.
          </p>

          <div className={styles.paths}>
            <article className={styles.path}>
              <p className={styles.label}>FUNDED ACCOUNT MALAYALAM GUIDE</p>
              <h3>READ BEFORE BUYING ANY CHALLENGE.</h3>
              <p>
                Understand funded accounts in Malayalam and English, compare
                verified prop-firm company names, and avoid passing-service
                traps.
              </p>
              <Link
                className={styles.action}
                href="/insights/funded-account-malayalam-guide-challenge-passing-kerala-2026"
              >
                FUNDED ACCOUNT MALAYALAM GUIDE{" "}
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>KERALA WHATSAPP COMMUNITY</p>
              <h3>CONNECT WITH KERALA &amp; GCC TRADERS.</h3>
              <p>
                See how traders in Ernakulam, Malappuram, Kozhikode, Trivandrum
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

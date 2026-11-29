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
    "Structured forex, XAUUSD & funded-account Malayalam course and live weekday Google Meet classes for Kerala, India & GCC traders. Transparent risk-first syllabus.",
  alternates: { canonical: "/trading-education" },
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

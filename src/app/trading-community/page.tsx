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
  title: "Best Trading Group & Forex Community in Kerala & India",
  description:
    "Join MARKOS, Kerala & India's verified forex and funded-account trading group with weekday Google Meet streams, 0.5% risk rules & Malayalam/English mentors.",
  alternates: { canonical: "/trading-community" },
  openGraph: {
    title: "Best Trading Group & Forex Community in Kerala & India | MARKOS",
    description:
      "Join MARKOS, Kerala & India's verified forex and funded-account trading group with weekday Google Meet streams, 0.5% risk rules & Malayalam/English mentors.",
    url: "/trading-community",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Best Trading Group & Forex Community in Kerala" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Trading Group & Forex Community in Kerala & India | MARKOS",
    description:
      "Kerala & India's verified forex and funded-account trading group with daily Google Meet streams and 0.5% risk discipline.",
    images: ["/images/brand/markos-og.jpg"],
  },
};

const communityFaqs = [
  {
    q: "What happens inside the MARKOS trading community every weekday?",
    a: "Members join our private Google Meet live desk during the London-to-New-York overlap (6:30 PM to 9:30 PM IST / 5:00 PM to 8:00 PM Dubai GST) to review pre-market XAUUSD, forex and NASDAQ (MNQ) levels, enforce 0.5% fixed risk, and critique real trade logs.",
  },
  {
    q: "Why do traders choose MARKOS as one of the best trading groups in Kerala and India?",
    a: "Instead of anonymous Telegram signal rooms or fake profit screenshots, MARKOS pairs live weekday screen-share walkthroughs with written drawdown math, named mentors in English and Malayalam, and direct WhatsApp accountability (+91 91875 87488).",
  },
  {
    q: "Is MARKOS a signal group or SEBI-registered advisory?",
    a: "No. MARKOS is strictly an educational trading community and peer desk. We are not registered with SEBI as an investment adviser or research analyst, never sell buy/sell calls, and never promise challenge passes or profits.",
  },
  {
    q: "How do I join from India, Kerala, Dubai, or abroad?",
    a: "Send one WhatsApp message to +91 91875 87488 in English or Malayalam. Our team walks you through our daily session schedule and $100 Founding Pass before you decide.",
  },
];

export default function TradingCommunityPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I am comparing trading communities. Could you explain your weekday Google Meet format and fees?",
  );
  const gccWhatsapp = getWhatsAppUrl(
    "Hi MARKOS, I'm trading from the UAE/GCC. Can I join the community and live sessions?",
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/trading-community")}#webpage`,
        url: absoluteUrl("/trading-community"),
        name: "Best Trading Group & Forex Community in Kerala & India | MARKOS",
        inLanguage: ["en-IN", "ml-IN"],
        mainEntity: { "@id": `${SITE_URL}/#organization` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "main section:first-of-type p"],
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Service",
        "@id": `${absoluteUrl("/trading-community")}#community-service`,
        name: "MARKOS Daily Live Google Meet Trading Group & Forex Community",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["Kerala", "India", "United Arab Emirates", "GCC"],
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
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: "Trading Community",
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
              MARKOS / BEST TRADING GROUP &amp; FOREX COMMUNITY · KERALA, INDIA &amp; GCC
            </p>
            <h1>
              BEST TRADING GROUP &amp; FOREX COMMUNITY
              <br />
              <span>FOR KERALA, INDIA &amp; THE GCC.</span>
            </h1>
            <p className={styles.lede}>
              MARKOS is a transparent trading community running weekday live
              Google Meet sessions (6:30 PM IST / 5:00 PM Dubai GST) focused on
              XAUUSD, forex, NASDAQ (MNQ), funded-account drawdown math, and
              honest post-trade reviews in English and Malayalam.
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
                  <span>ASK ON WHATSAPP FIRST</span>
                  <ArrowUpRight size={17} aria-hidden />
                </WhatsAppLink>
              ) : null}
              <Link className={styles.action} href="/join">
                VIEW $100 MEMBERSHIP <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>INSIDE THE COMMUNITY</p>
            <h2>HOW TRADERS LEARN TOGETHER AT MARKOS.</h2>
          </div>
          <div className={styles.paths}>
            <article className={styles.path}>
              <p className={styles.label}>WHAT MEMBERS EXPLORE</p>
              <h3>OBSERVE. DISCUSS. REVIEW.</h3>
              <p>
                Follow live session reasoning during London and New York hours,
                compare prop-firm rules honestly, and separate execution
                discipline from single-trade outcomes.
              </p>
              <Link className={styles.action} href="/join">
                SEE MEMBERSHIP DETAILS <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>KERALA &amp; MALAYALAM DESK</p>
              <h3>VERIFIED WHATSAPP ACCESS.</h3>
              <p>
                Skip spam public Telegram channels. Connect directly with real
                mentors across Ernakulam, Malappuram, Kozhikode, Bangalore and
                Mumbai.
              </p>
              <Link className={styles.action} href="/kerala">
                KERALA COMMUNITY HUB <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>COMPARE BEFORE YOU BUY</p>
              <h3>TOP 10 FOREX PROP FIRMS (2026).</h3>
              <p>
                Compare FundingPips, FTMO, BrightFunded, Funded Firm 3.0, Shark
                Funded, and $1/$10 or free challenges before risking your fee.
              </p>
              <Link
                className={styles.action}
                href="/insights/top-10-prop-firms-funded-accounts-compared"
              >
                COMPARE TOP 10 PROP FIRMS <ArrowUpRight size={17} aria-hidden />
              </Link>
            </article>
            <article className={styles.path}>
              <p className={styles.label}>TRADING FROM DUBAI, UAE OR GCC?</p>
              <h3>AFTER-WORK GULF HOURS.</h3>
              <p>
                Members join from UAE, Saudi Arabia, Qatar, Kuwait, Oman and
                Bahrain during 5:00 PM GST / 4:00 PM AST evening sessions.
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

          <div className={styles.sectionHeader} style={{ marginTop: "2rem" }}>
            <p className={styles.label}>COMMUNITY FAQS</p>
            <h2>FREQUENTLY ASKED QUESTIONS.</h2>
          </div>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {communityFaqs.map((item) => (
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
            Educational community only: MARKOS is not registered with SEBI as an
            investment adviser or research analyst, does not provide signals,
            and never guarantees challenge passes, payouts, or profits.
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

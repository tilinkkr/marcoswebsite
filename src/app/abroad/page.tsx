import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ABROAD_COUNTRIES } from "@/config/gcc";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";
import local from "../gcc/gcc.module.css";

const title = "Forex & Funded Accounts: UK, USA, CA & AU";
const description =
  "Indian & Malayali traders in UK, USA, Canada & Australia: compare FCA, CFTC, CIRO & ASIC rules, XAUUSD & MNQ session hours & MARKOS live desk.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/abroad" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/abroad",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Global Trading Community" }],
  },
};

const abroadFaqs = [
  {
    q: "Which funded account model works best for USA traders?",
    a: "Because CFTC and NFA regulations restrict most offshore CFD forex prop firms from onboarding US residents, traders in the USA primarily choose US-compliant CME futures prop firms (trading MNQ, ES, and MGC on Tradovate or TradingView).",
  },
  {
    q: "Can UK, Canada, and Australia residents join MARKOS live sessions?",
    a: "Yes. Weekday Google Meet sessions align with the London-to-New-York overlap (1:00 PM to 4:00 PM GMT in the UK, 8:00 AM to 11:00 AM EST in Toronto/New York, and late evening in Australia) with English and Malayalam mentor support.",
  },
  {
    q: "How do local regulators differ across UK, USA, Canada, and Australia?",
    a: "Verify domestic brokers directly on the FCA register (UK), CFTC/NFA BASIC (USA), CIRO (Canada), or ASIC (Australia). Prop-firm evaluations are private contractual programmes rather than domestic retail brokerages.",
  },
];

export default function AbroadHubPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I'm trading from the UK, USA, Canada, or Australia and want to ask about your live Google Meet desk.",
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/abroad")}#webpage`,
        url: absoluteUrl("/abroad"),
        name: title,
        inLanguage: ["en", "ml"],
        publisher: { "@id": `${SITE_URL}/#organization` },
        hasPart: ABROAD_COUNTRIES.map((country) => ({
          "@type": "WebPage",
          name: `Forex & funded account trading in ${country.name}`,
          url: absoluteUrl(`/abroad/${country.slug}`),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: abroadFaqs.map((item) => ({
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
            name: "Global Diaspora Hubs",
            item: absoluteUrl("/abroad"),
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
              MARKOS / UK, USA, CANADA &amp; AUSTRALIA
            </p>
            <h1>Forex &amp; funded account community for traders abroad</h1>
            <p className={styles.lede}>
              Living in London, New York, Texas, Toronto, Calgary, Melbourne,
              Sydney or Perth? Learn XAUUSD, Forex, NASDAQ (MNQ) and funded
              account risk rules in English and Malayalam with MARKOS, an active
              global community anchored in Kerala, India and the GCC.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement="abroad-hub-hero"
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                <WhatsAppIcon size={17} />
                <span>Ask on WhatsApp (Free)</span>
              </WhatsAppLink>
              <Link className={styles.action} href="/join">
                EXPLORE $100 MEMBERSHIP →
              </Link>
              <Link className={styles.action} href="/gcc">
                MALAYALIS IN THE GCC →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>REGIONAL HUBS &amp; GOLD WINDOWS</p>
            <h2>Pick your country for regulator checks &amp; session times</h2>
          </div>
          <div className={local.countryGrid}>
            {ABROAD_COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                className={local.countryCard}
                href={`/abroad/${country.slug}`}
              >
                <strong>{country.name}</strong>
                <span>{country.cities.slice(0, 3).join(" · ")}</span>
                <span>Gold prime time: {country.goldPrime}</span>
              </Link>
            ))}
            <Link className={local.countryCard} href="/kerala">
              <strong>Kerala &amp; India</strong>
              <span>Ernakulam · Malappuram · Kozhikode</span>
              <span>Malayalam WhatsApp Community</span>
            </Link>
          </div>

          <div className={local.faq} style={{ marginTop: "2rem" }}>
            {abroadFaqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>

          <p className={styles.legal}>
            Education and community only, not financial, legal or tax advice.
            Verify FCA, CFTC/NFA, CIRO or ASIC registrations directly before
            depositing funds. Trading carries substantial risk of loss; no pass,
            payout or profit is promised.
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

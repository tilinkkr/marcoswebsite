import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { LocationGeoBar } from "@/components/regions/LocationGeoBar";
import { ABROAD_COUNTRIES } from "@/config/gcc";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";
import local from "../gcc/gcc.module.css";

const title = "Forex Funded Accounts: UK, DE, CA, AU, SG & IE";
const description =
  "Indian, South Indian & Malayali traders in UK, Germany, Ireland, Canada, Australia, Singapore, NZ & USA: FCA, BaFin, CIRO, ASIC & MAS rules + payouts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/abroad" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/abroad",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Global Indian & Malayali Funded Trading Community" }],
  },
};

const abroadFaqs = [
  {
    q: "Which funded account model works best for USA and Canada traders?",
    a: "In the USA (CFTC/NFA), traders primarily use US-compliant CME futures prop firms (MNQ, MES, MGC on Tradovate or TradingView). In Canada (CIRO/OSC/AMF), always verify provincial eligibility (especially Ontario and Quebec) and use Riseworks CAD EFT or Wise CAD for payouts.",
  },
  {
    q: "How do Germany, Ireland, UK, Australia, and Singapore tax prop firm payouts?",
    a: "Each country has a crucial tax distinction: HMRC (UK) does NOT treat prop splits as tax-free spread betting; Finanzamt (Germany) generally classifies systematic payouts as commercial income (§ 15 EStG) rather than 25% Abgeltungsteuer; ATO (Australia) taxes splits as ordinary income without the 50% CGT discount; Revenue Ireland (Form 11) and IRAS (Singapore) apply Badges of Trade tests.",
  },
  {
    q: "Can Indian NRIs abroad trade global forex prop firms without violating RBI FEMA rules?",
    a: "RBI FEMA/LRS restrictions apply to persons resident in India. Verified NRIs living in the UK, Germany, Ireland, Canada, Australia, Singapore, New Zealand, or the GCC follow their resident country's rules and should keep all challenge fees, KYC, and Riseworks/Wise/SEPA payouts in foreign resident bank accounts rather than Indian NRO accounts.",
  },
  {
    q: "How do local session hours work for Australia, Canada, UK, Germany, Ireland & Singapore?",
    a: "Weekday MARKOS Google Meet sessions align with peak London-to-New-York liquidity: 13:00–16:00 GMT in the UK & Ireland, 14:00–17:00 CET in Germany, 08:00–11:00 ET in Toronto/New York, 21:00–00:00 SGT in Singapore/Perth, and Asian/London opens for Sydney, Melbourne, and Auckland.",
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
              MARKOS / UK · GERMANY · IRELAND · CANADA · AUSTRALIA · SINGAPORE · NZ · USA
            </p>
            <h1>
              Forex &amp; funded accounts for Indian &amp; South Indian traders
              abroad
            </h1>
            <p className={styles.lede}>
              Living in London, Birmingham, Berlin, Munich, Frankfurt, Dublin,
              Toronto, Brampton, Vancouver, Melbourne, Sydney, Perth, Singapore,
              Auckland, or New York? Learn XAUUSD, Forex, NASDAQ (MNQ) and
              funded-account risk rules with local regulator, payout-rail, and
              tax clarity in English and Malayalam.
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
          <LocationGeoBar />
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

          <div className={styles.sectionHeader} style={{ marginTop: "2.25rem" }}>
            <p className={styles.label}>HIGH-TICKET NORTH AMERICA &amp; GLOBAL GUIDES (2027)</p>
            <h2>Essential US, Canada &amp; Global Trading Playbooks</h2>
          </div>
          <ul className={local.links}>
            <li>
              <Link href="/insights/forex-gold-futures-funded-trading-usa-canada-states-provinces-2027">
                USA &amp; Canada Futures, Forex &amp; Prop Guide (2027): CME Sec 1256
                60/40 vs 1099-NEC, State Tax (TX/FL/CA/NY/IL) &amp; CIRO/Quebec AMF
              </Link>
            </li>
            <li>
              <Link href="/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027">
                I Only Trade XAUUSD (2027): Gold Cheat Sheet, 5 Strategies &amp; ICT
                Killzones
              </Link>
            </li>
            <li>
              <Link href="/insights/one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy">
                This One Candle Starts the Real Move: 4H-1H-5M Timeframe &amp;
                Liquidity Trap Playbook
              </Link>
            </li>
            <li>
              <Link href="/insights/forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027">
                Forex Basics &amp; Fundamentals Explained Like You Are 12 &amp; 15:
                4 Major News Catalysts &amp; 3 Uncorrelated Pairs
              </Link>
            </li>
            <li>
              <Link href="/insights/10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan">
                Trading Rules at 28 vs 18: 10 Skills for 2027, 5 Anti-Tilt Systems
                &amp; 60-Day Plan
              </Link>
            </li>
          </ul>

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
            Verify FCA, BaFin, Central Bank of Ireland, CFTC/NFA, CIRO, ASIC,
            MAS, or FMA registrations directly before depositing funds. Trading
            carries substantial risk of loss; no pass, payout or profit is
            promised.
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

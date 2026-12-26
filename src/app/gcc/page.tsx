import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { LocationGeoBar } from "@/components/regions/LocationGeoBar";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import { GCC_COUNTRIES } from "@/config/gcc";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";
import local from "./gcc.module.css";

const title = "Funded Trading Mentorship Dubai & GCC (Malayali & Expats)";
const description =
  "After-work funded trading mentorship, futures (MNQ/Gold) & order flow classes for Malayalis & Indian expats in Dubai/UAE, Saudi, Qatar, Kuwait, Oman & Bahrain.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gcc" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/gcc",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS GCC Funded Trading Mentorship & Malayali Community" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | MARKOS`,
    description,
    images: ["/images/brand/markos-og.jpg"],
  },
};

const faqs = [
  {
    q: "Is there a Malayali forex and futures trading community in the Gulf?",
    a: "Yes. MARKOS is a Kerala-rooted forex, gold (XAUUSD), and US micro futures (MNQ/MES/MGC) trading community with Malayali and Indian expat members across Dubai, Abu Dhabi, Riyadh, Doha, Kuwait, Muscat, and Bahrain. Questions can be asked in Malayalam or English on WhatsApp (+91 91875 87488).",
  },
  {
    q: "Can I join after-work funded trading classes in Dubai, Riyadh, Doha, Kuwait, Oman, or Bahrain?",
    a: "Yes. MARKOS evening live sessions align with the London-to-New-York overlap (17:00 to 20:00 GST in UAE/Oman and 16:00 to 19:00 AST in Saudi Arabia, Qatar, Kuwait, and Bahrain), letting working professionals study Order Flow, Volume Profile, and 0.5% risk sizing cleanly after office hours.",
  },
  {
    q: "Can I get a funded futures or forex account while working in the GCC?",
    a: "Many forex and CME futures prop firms accept GCC residents, though eligibility, trailing vs static drawdown rules, and payout rails differ by country. Always check the firm's live country list before paying, or message MARKOS on WhatsApp for a free rule comparison.",
  },
  {
    q: "Does MARKOS teach Order Flow, Volume Profile, and Footprint charts for UAE and GCC traders?",
    a: "Yes. Beyond basic price action, MARKOS covers institutional Order Flow basics, Volume Profile value areas (POC, VAH, VAL), absorption, 15-minute Opening Range Breakouts (ORB), and micro futures (MNQ/MES/MGC) risk math tailored to prop-firm drawdown limits.",
  },
  {
    q: "When can I trade gold and US futures after work in the GCC?",
    a: "Peak XAUUSD gold and NASDAQ (MNQ) liquidity falls around 16:00 to 19:00 AST in Saudi Arabia, Qatar, Kuwait, and Bahrain, and 17:00 to 20:00 GST in Dubai, Abu Dhabi, and Muscat during winter (one hour earlier in northern summer).",
  },
];

export default function GccHubPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I'm a Malayali trader in the GCC. I'd like to join the community.",
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/gcc")}#webpage`,
        url: absoluteUrl("/gcc"),
        name: title,
        inLanguage: ["en", "ml", "ar"],
        publisher: { "@id": `${SITE_URL}/#organization` },
        hasPart: GCC_COUNTRIES.map((country) => ({
          "@type": "WebPage",
          name: `Forex & funded account trading in ${country.name}`,
          url: absoluteUrl(`/gcc/${country.slug}`),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "GCC Community", item: absoluteUrl("/gcc") },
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
            <p className={styles.eyebrow}>MARKOS / GCC</p>
            <h1>
              Forex &amp; funded account community for Malayalis in the GCC
            </h1>
            <p className={styles.lede}>
              Working in Dubai, Riyadh, Doha, Kuwait, Muscat or Manama and
              learning to trade? MARKOS is a Kerala-based community for Malayali
              traders: forex and gold (XAUUSD) education, weekday live sessions
              in your evening hours, and help preparing for funded account
              challenges.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement="gcc-hub-hero"
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                Join GCC Malayali Desk on WhatsApp
              </WhatsAppLink>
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
              <Link className={styles.action} href="/get-funded">
                BEST FUNDED ACCOUNT BROKERS →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <LocationGeoBar />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>CHOOSE YOUR COUNTRY</p>
            <h2>Rules, regulators and trading hours by country</h2>
          </div>
          <div className={local.countryGrid}>
            {GCC_COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                className={local.countryCard}
                href={`/gcc/${country.slug}`}
              >
                <strong>{country.name}</strong>
                <span>
                  {country.cities.slice(0, 3).join(" · ")} · {country.utcOffset}
                </span>
                <span>Gold prime time: {country.goldPrime}</span>
              </Link>
            ))}
          </div>

          <div className={local.malayalam} lang="ml">
            <span className={styles.label}>മലയാളത്തിൽ (പ്രവാസി & ഗൾഫ്)</span>
            <p>
              ഗൾഫിൽ നിന്ന് ട്രേഡിംഗ് എങ്ങനെ തുടങ്ങാം എന്ന് അന്വേഷിക്കുന്ന
              മലയാളികൾക്കായി MARKOS ഒരുക്കുന്ന ഫ്യൂച്ചേഴ്സ് ട്രേഡിംഗ് മലയാളം,
              ഫോറെക്സ്, ഗോൾഡ്, ഫണ്ടഡ് അക്കൗണ്ട് കമ്മ്യൂണിറ്റി. ദുബായ്, അബുദാബി,
              റിയാദ്, ദോഹ, കുവൈറ്റ്, മസ്കറ്റ്, ബഹ്റൈൻ എന്നിവിടങ്ങളിലെ പ്രവാസികൾക്ക്
              ജോലി കഴിഞ്ഞ് വൈകുന്നേരം ഓർഡർ ഫ്ലോ, വോളിയം പ്രൊഫൈൽ ലൈവ് സെഷനുകളിൽ
              പങ്കെടുക്കാം.
            </p>
          </div>

          <div className={local.malayalam} lang="ar" dir="rtl">
            <span className={styles.label}>بالعربية (الإمارات والخليج)</span>
            <p>
              إرشاد حساب تداول ممول في الإمارات والسعودية وقطر والكويت وعُمان
              والبحرين. تعلم تداول العقود الآجلة (MNQ وMES والذهب) مع دورة تدفق
              الأوامر ودورة الفوليوم بروفايل خلال جلسة نيويورك المسائية بتوقيت دبي
              والرياض.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>STAY SAFE</p>
            <h2>How Malayali traders get scammed, and how to avoid it</h2>
          </div>
          <ul className={styles.benefits}>
            <li>
              A &quot;broker&quot; contacts you on WhatsApp or Telegram and asks
              you to deposit through a link: always find the provider yourself
              and check its licence.
            </li>
            <li>
              A group promises a guaranteed monthly return or offers to
              &quot;manage&quot; your account, that is a red flag, not a
              strategy.
            </li>
            <li>
              Someone offers to pass your funded account for a fee: this
              usually breaks the firm&apos;s rules and can cancel your payout.
            </li>
            <li>
              You are asked for an extra &quot;release fee&quot; to withdraw , 
              stop and verify through the official website.
            </li>
          </ul>
          <div className={local.faq}>
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p>
            Read our{" "}
            <Link href="/insights/forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027">
              GCC Forex &amp; XAUUSD Funded Guide 2027 (Arabic &amp; English: UAE CMA,
              Dubai DFSA, Saudi CMA, 0% Tax &amp; Sharia Swap-Free Check)
            </Link>
            ,{" "}
            <Link href="/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027">
              I Only Trade XAUUSD (2027 Gold Cheat Sheet &amp; 5 Strategies)
            </Link>
            ,{" "}
            <Link href="/insights/one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy">
              One Candle Real Move &amp; 4H-1H-5M Liquidity Trap Playbook
            </Link>
            ,{" "}
            <Link href="/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026">
              Wall Street 23/5 Nasdaq &amp; NYSE Arca FAQ + NVDA/QQQ hub
            </Link>
            ,{" "}
            <Link href="/insights/us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026">
              23-hour US market 5 tips &amp; Nasdaq prop firm GCC rules
            </Link>
            ,{" "}
            <Link href="/insights/nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026">
              Nasdaq futures live today (NQ/MNQ chart &amp; live stream)
            </Link>
            ,{" "}
            <Link href="/insights/nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide">
              Nasdaq 23/5 trading hours guide for UAE, Saudi, Qatar, Oman,
              Kuwait &amp; Bahrain
            </Link>
            ,{" "}
            <Link href="/insights/nasdaq-mnq-futures-funded-account-india-gcc-usa-2026">
              NASDAQ (MNQ) &amp; Order Flow futures playbook
            </Link>{" "}
            and{" "}
            <Link href="/insights/best-forex-funded-account-india-uk-usa-kerala-reddit-2026">
              2026 funded account company list
            </Link>
            . Live in Kerala or elsewhere in India? See{" "}
            <Link href="/kerala">forex trading in Kerala</Link>.
          </p>
          <p className={styles.legal}>
            Education and community only, not financial, legal or tax advice.
            Trading carries a real risk of loss; no pass, payout or profit is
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

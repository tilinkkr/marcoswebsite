import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import type { GccCountry } from "@/config/gcc";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "@/app/marketing.module.css";
import local from "@/app/gcc/gcc.module.css";

export type RegionHub = { path: string; label: string };

export function countryMetadata(country: GccCountry, hub: RegionHub): Metadata {
  const path = `${hub.path}/${country.slug}`;
  const title = `Best Forex Funded Accounts in ${country.shortName} (2026)`;
  const description = `Forex, XAUUSD & funded accounts in ${country.cities.slice(0, 3).join(", ")} (${country.shortName}): local regulators, payout rails, tax rules, ${country.goldPrime} gold hours & live desk.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | MARKOS`,
      description,
      url: path,
      images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: `MARKOS ${country.shortName} Forex & Funded Account Community` }],
    },
  };
}

function faqs(country: GccCountry) {
  return [
    {
      q: `Is forex trading legal in ${country.shortName}?`,
      a: `Trading through a provider that is licensed to serve ${country.shortName} residents is the safe route. ${country.regulators.map((r) => r.name).join(", ")} ${country.regulators.length > 1 ? "are" : "is"} the place to verify a licence. MARKOS does not give legal advice; rules can change, so check the regulator directly.`,
    },
    {
      q: `Can I take a funded account (prop firm challenge) from ${country.shortName}?`,
      a: `Most prop firms are overseas companies and many accept ${country.demonym} residents, but eligibility differs by firm and product. Check the firm's country list, payout methods and rules before paying, and compare firms in our best funded accounts guide.`,
    },
    {
      q: `What is the best time to trade gold (XAUUSD) in ${country.shortName}?`,
      a: `Gold is usually most active during the London–New York overlap, roughly ${country.goldPrime} ${country.timeZone.match(/\(([^)]+)\)/)?.[1] ?? "local time"} in local time. London opens around ${country.londonOpen} local time.`,
    },
    {
      q: `Is there an Indian, South Indian & Malayalam forex trading community in ${country.shortName}?`,
      a: `Yes. MARKOS is a Kerala-founded funded-account trading community with Indian, South Indian, and Malayali members across the GCC, UK, Germany, Ireland, Canada, Australia, Singapore, New Zealand, USA, and India. Ask questions in English or Malayalam on WhatsApp and join weekday live sessions.`,
    },
    ...(country.extraFaqs ?? []),
  ];
}

export function CountryLanding({
  country,
  hub,
}: {
  country: GccCountry;
  hub: RegionHub;
}) {
  const path = `${hub.path}/${country.slug}`;
  const whatsapp = getWhatsAppUrl(
    `Hi MARKOS, I am trading forex and funded accounts from ${country.shortName}. Please share your weekday live Google Meet schedule and community details.`,
  );
  const items = faqs(country);
  const tzAbbr = country.timeZone.match(/\(([^)]+)\)/)?.[1] ?? "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: `Best Forex Funded Accounts, Brokers & Trading Community in ${country.name} (2026)`,
        inLanguage: "en",
        about: [
          { "@type": "Country", name: country.name },
          ...country.cities.map((city) => ({ "@type": "City", name: city })),
          { "@type": "Thing", name: "Forex trading" },
          { "@type": "Thing", name: "Funded trading account" },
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
            name: hub.label,
            item: absoluteUrl(hub.path),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: country.name,
            item: absoluteUrl(path),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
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
              MARKOS / {hub.label.toUpperCase()} /{" "}
              {country.shortName.toUpperCase()}
            </p>
            <h1>
              Best forex funded accounts &amp; trading community in{" "}
              {country.name} (2026)
            </h1>
            <p className={styles.lede}>
              Trading major forex pairs (EURUSD, GBPUSD, USDJPY), gold (XAUUSD),
              or NASDAQ futures from {country.cities.slice(0, 4).join(", ")}?
              MARKOS is a global process-first trading community serving traders
              in {country.shortName} (including English &amp; Malayalam-speaking
              expats): weekday London-NY live Google Meet sessions, local
              regulator &amp; payout checks, and 0.5% risk discipline.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement={`${hub.path.slice(1)}-${country.slug}-hero`}
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                Join from {country.shortName} on WhatsApp
              </WhatsAppLink>
              <Link className={styles.action} href="/get-funded">
                GET A FUNDED ACCOUNT →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>
              WHEN TO TRADE FROM {country.shortName.toUpperCase()}
            </p>
            <h2>
              Market sessions in {tzAbbr} ({country.utcOffset})
            </h2>
          </div>
          <div className={local.table}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Session</th>
                  <th scope="col">{country.shortName} time (winter)</th>
                  <th scope="col">Why it matters</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>London open</td>
                  <td>{country.londonOpen}</td>
                  <td>Volatility and volume pick up in EUR, GBP and gold.</td>
                </tr>
                <tr>
                  <td>London–New York overlap</td>
                  <td>{country.goldPrime}</td>
                  <td>
                    Usually the most active window for XAUUSD: fits an
                    after-work routine.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            {country.seasonNote ??
              `In northern summer (roughly late March to late October) both sessions start one hour earlier in ${country.shortName} time.`}{" "}
            Currency: {country.currency}. {country.currencyNote}
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>WHO REGULATES WHAT</p>
            <h2>Check a licence before you deposit</h2>
          </div>
          <ul className={styles.benefits}>
            {country.regulators.map((regulator) => (
              <li key={regulator.name}>
                {regulator.url ? (
                  <a
                    href={regulator.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {regulator.name}
                  </a>
                ) : (
                  regulator.name
                )}{" "}
               : {regulator.role}.
              </li>
            ))}
          </ul>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>BEFORE YOU PAY ANY FEE</p>
            <h2>Four checks for traders in {country.shortName}</h2>
          </div>
          <ul className={styles.benefits}>
            {country.checks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
          {country.payoutRails || country.taxNote || country.swapFreeNote ? (
            <>
              <div className={styles.sectionHeader}>
                <p className={styles.label}>PAYOUTS, TAX &amp; ACCOUNT TERMS</p>
                <h2>
                  Payout rails &amp; tax reality in {country.shortName}
                </h2>
              </div>
              <ul className={styles.benefits}>
                {country.payoutRails ? (
                  <li>
                    <strong>Payout &amp; banking rails:</strong>{" "}
                    {country.payoutRails}
                  </li>
                ) : null}
                {country.taxNote ? (
                  <li>
                    <strong>Tax reporting check:</strong> {country.taxNote}
                  </li>
                ) : null}
                {country.swapFreeNote ? (
                  <li>
                    <strong>Islamic / swap-free accounts:</strong>{" "}
                    {country.swapFreeNote}
                  </li>
                ) : null}
              </ul>
            </>
          ) : null}
          <p>
            <strong>Indian NRI living in {country.shortName}?</strong>{" "}
            India&apos;s resident forex rules (RBI FEMA and LRS) apply to
            persons resident in India. Verified NRIs (&lt;182 days in India)
            follow {country.shortName} local laws and should keep all challenge
            fees, KYC, and prop payouts inside a {country.shortName} local bank
            or Wise/Riseworks account rather than mixing Indian NRO accounts.
          </p>

          <div className={local.malayalam} lang="ml">
            <span className={styles.label}>മലയാളത്തിൽ</span>
            <p>
              {country.mlLocative} താമസിക്കുന്ന മലയാളി ട്രേഡർമാർക്ക് ഫോറെക്സ്,
              ഗോൾഡ് (XAUUSD), ഫണ്ടഡ് അക്കൗണ്ട് എന്നിവയെക്കുറിച്ച് മലയാളത്തിൽ
              സംശയങ്ങൾ ചോദിക്കാം. ഫീസ് അടയ്ക്കുന്നതിന് മുമ്പ് ബ്രോക്കറുടെ
              ലൈസൻസും പ്രോപ്പ് ഫേമിന്റെ നിയമങ്ങളും പരിശോധിക്കുക. ഒരു WhatsApp
              മെസേജ് മതി: ഞങ്ങളുടെ കമ്മ്യൂണിറ്റിയിൽ ചേരാം.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>START HERE</p>
            <h2>Guides for {country.shortName} traders</h2>
          </div>
          <ul className={local.links}>
            {hub.path === "/gcc" ? (
              <li>
                <Link href="/insights/forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027">
                  GCC Forex &amp; XAUUSD Funded Guide 2027 (Arabic &amp; English: UAE CMA,
                  Dubai DFSA, Saudi CMA, 0% Tax &amp; Halal Swap-Free Check)
                </Link>
              </li>
            ) : null}
            {country.slug === "usa" || country.slug === "canada" ? (
              <li>
                <Link href="/insights/forex-gold-futures-funded-trading-usa-canada-states-provinces-2027">
                  USA &amp; Canada Futures, Forex &amp; Prop Guide 2027: CME Sec 1256
                  60/40 vs 1099-NEC, State Taxes &amp; CIRO / Quebec AMF
                </Link>
              </li>
            ) : null}
            <li>
              <Link href="/insights/i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027">
                I Only Trade XAUUSD (2027): Gold Cheat Sheet, 5 Strategies, ICT
                Killzones &amp; 4 Scalping Rules
              </Link>
            </li>
            <li>
              <Link href="/insights/one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy">
                This One Candle Starts the Real Move: 4H-1H-5M Timeframe, Daily Bias
                &amp; Liquidity Trap Playbook
              </Link>
            </li>
            <li>
              <Link href="/insights/best-forex-funded-account-india-uk-usa-kerala-reddit-2026">
                Best forex funded accounts &amp; company list for GCC, UK, AU, CA, DE &amp; India (2026)
              </Link>
            </li>
            <li>
              <Link href="/insights/top-10-prop-firms-funded-accounts-compared">
                Top 10 funded prop firms compared side by side
              </Link>
            </li>
            <li>
              <Link href="/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026">
                Global regulator, NRI compliance &amp; safest payout audit
              </Link>
            </li>
            <li>
              <Link href="/insights/nasdaq-mnq-futures-funded-account-india-gcc-usa-2026">
                NASDAQ (MNQ) &amp; Order Flow futures funded account playbook
              </Link>
            </li>
            <li>
              <Link href="/insights/us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026">
                US Stock Market 23/5 (Dec 6): 5 tips &amp; Nasdaq prop-firm rules
              </Link>
            </li>
            <li>
              <Link href="/insights/nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide">
                Nasdaq 23/5 trading hours: IST, GCC &amp; global session clock
              </Link>
            </li>
            <li>
              <Link href="/insights/daily-google-meet-live-trading-stream-funded-account-community">
                Daily Google Meet live trading desk (global session clock)
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>FAQ</p>
            <h2>Questions from traders in {country.shortName}</h2>
          </div>
          <div className={local.faq}>
            {items.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <div className={local.ctaBand}>
            <WhatsAppLink
              className={local.whatsapp}
              href={whatsapp}
              placement={`${hub.path.slice(1)}-${country.slug}-faq`}
              target="_blank"
              rel="noreferrer"
            >
              Message MARKOS from {country.shortName}
            </WhatsAppLink>
            <Link className={styles.action} href={hub.path}>
              {hub.label.toUpperCase()} →
            </Link>
          </div>
          <p className={styles.legal}>
            Education and community only, not financial, legal or tax advice.
            Trading and prop-firm challenges carry a real risk of loss; no pass,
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

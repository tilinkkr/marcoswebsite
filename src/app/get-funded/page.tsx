import type { Metadata } from "next";
import Link from "next/link";

import { BuyerBudgetTool } from "@/components/insights/BuyerBudgetTool";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { FUNDED_PARTNERS } from "@/config/funded-partners";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";
import local from "../gcc/gcc.module.css";

const title = "Get a Funded Trading Account: India, Kerala & GCC";
const description =
  "Choose the right funded account in India, Kerala & GCC: compare prop-firm rules, avoid passing scams, and prepare with MARKOS on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: `${title} | MARKOS` },
  description,
  alternates: { canonical: "/get-funded" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/get-funded",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Get Funded Guide" }],
  },
};

const steps = [
  {
    title: "Message us on WhatsApp",
    body: "Tell us your experience, budget and whether you trade forex, gold or futures. Free to ask.",
  },
  {
    title: "Pick the right challenge",
    body: "We help you compare rules, drawdown, minimum days and payout terms for your country: India, UAE, Saudi, Qatar, Kuwait, Oman or Bahrain.",
  },
  {
    title: "Prepare with the community",
    body: "Practise with a written risk plan, weekday live sessions and trade reviews before you pay the fee.",
  },
  {
    title: "Take the challenge yourself",
    body: "You trade your own account. No passing services, no account sharing, so your payout isn't put at risk.",
  },
];

export default function GetFundedPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I want to get a funded account. Can you help me choose the right prop firm and prepare?",
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/get-funded")}#webpage`,
        url: absoluteUrl("/get-funded"),
        name: title,
        description,
        dateModified: "2026-12-10T08:00:00.000Z",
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
            name: "Get Funded",
            item: absoluteUrl("/get-funded"),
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
            <p className={styles.eyebrow}>MARKOS / GET FUNDED</p>
            <h1>Get a funded trading account: the right way</h1>
            <p className={styles.lede}>
              Many traders buy a prop-firm challenge and lose the fee within
              days. MARKOS helps you choose the right funded account for your
              country and prepare properly first, for traders in Kerala, across
              India and in the GCC.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement="get-funded-hero"
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                Get funded: message us on WhatsApp
              </WhatsAppLink>
              <Link
                className={styles.action}
                href="/insights/top-10-prop-firms-funded-accounts-compared"
              >
                COMPARE 10 PROP FIRMS →
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <BuyerBudgetTool slug="get-funded" />

          <div className={styles.sectionHeader}>
            <p className={styles.label}>HOW IT WORKS</p>
            <h2>Four steps to your funded account</h2>
          </div>
          <ol className={styles.benefits}>
            {steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}.</strong> {step.body}
              </li>
            ))}
          </ol>

          {FUNDED_PARTNERS.length > 0 && (
            <>
              <div className={styles.sectionHeader}>
                <p className={styles.label}>PARTNER LINKS</p>
                <h2>Start a challenge through our links</h2>
              </div>
              <div className={local.countryGrid}>
                {FUNDED_PARTNERS.map((partner) => (
                  <a
                    key={partner.name}
                    className={local.countryCard}
                    href={partner.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                  >
                    <strong>{partner.name}</strong>
                    {partner.note && <span>{partner.note}</span>}
                    {partner.code && <span>Code: {partner.code}</span>}
                  </a>
                ))}
              </div>
              <p className={styles.legal}>
                Disclosure: these are partner links. MARKOS may earn a
                commission if you buy a challenge through them, at no extra cost
                to you. We are not the prop firm and cannot guarantee a pass or
                payout: read the firm&apos;s current terms first.
              </p>
            </>
          )}

          <div className={styles.sectionHeader}>
            <p className={styles.label}>READ BEFORE YOU BUY</p>
            <h2>Free guides</h2>
          </div>
          <ul className={local.links}>
            <li>
              <Link href="/insights/which-funded-account-to-buy-forex-crypto-passing-service-guide-2026">
                Which funded account to buy in 2026? Funded vs forex vs crypto &amp; passing service audit
              </Link>
            </li>
            <li>
              <Link href="/insights/top-10-prop-firms-funded-accounts-compared">
                Best funded accounts: top 10 forex prop firms compared (2026)
              </Link>
            </li>
            <li>
              <Link href="/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist">
                FundingPips Master Account rules PDF &amp; weekly payout checklist
              </Link>
            </li>
            <li>
              <Link href="/insights/funded-firm-3-0-review-shark-funded-strike-60-second-payout-india-2026">
                Funded Firm 3.0 &amp; Shark Funded legal / payout audit for India
              </Link>
            </li>
            <li>
              <Link href="/insights/free-funded-accounts-india">
                Free funded accounts &amp; $1/$10 challenge truth check in India
              </Link>
            </li>
            <li>
              <Link href="/insights/funded-account-in-india-meaning-price-free-challenge-2026">
                Funded account price (INR), rules &amp; beginner checklist
              </Link>
            </li>
            <li>
              <Link href="/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026">
                Is FTMO legal in India? Safest prop firms &amp; Riseworks payouts
              </Link>
            </li>
            <li>
              <Link href="/trading-community">
                Join the MARKOS funded forex trading community (India &amp; GCC)
              </Link>
            </li>
            <li>
              <Link href="/gcc">
                Funded accounts from the GCC, country by country
              </Link>
            </li>
          </ul>
          <p className={styles.legal}>
            Prop-firm challenges are paid evaluations and most traders do not
            pass. Funded stages are often simulated and rewards depend on each
            firm&apos;s terms. Education only, not financial, legal or tax
            advice.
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

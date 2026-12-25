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

const title = "How to Get a Funded Account (2026): Real Cost, Rules & Steps";
const description =
  "Ready to get a funded trading account without blowing Day-1 rules? Compare $29-$540 real costs, 4-step pass roadmap, top firms & 12 free starter modules.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/get-funded" },
  openGraph: {
    title,
    description,
    url: "/get-funded",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "How to Get a Funded Account in 2026: Real Cost, Rules and Steps" }],
  },
};

const getFundedFaqs = [
  {
    q: "What is a funded trading account and how much does it actually cost in 2026?",
    a: "A funded trading account lets you pay a capped evaluation fee ($29 to $95 for a $5K-$10K starter account, or $399 to $599 for a $100K 2-step static account) to prove risk discipline on a simulated account and earn 80% to 90% profit-split rewards once funded.",
  },
  {
    q: "Can a complete beginner get a funded account without blowing Day-1 rules?",
    a: "Yes, if you treat the first 30 days as structured preparation instead of rushing checkout. Practice 20 to 30 rule-clean demo trades risking 0.5% per trade, finish MARKOS's 12 Free Pre-Funded Starter Modules, and start with a $5K or $10K static 2-step account rather than a tight trailing instant plan.",
  },
  {
    q: "Which funded account is easiest and safest to start with from India or GCC?",
    a: "Most beginners start cleanest with a static 2-step account (5% daily / 10% max static drawdown, zero activation fee) from FundingPips (not on the RBI Alert List), BrightFunded (disclosed partner), The5ers, or FundedNext, withdrawing cleanly via Riseworks direct bank wire instead of P2P crypto.",
  },
  {
    q: "How much personal money should I have before buying a funded account or trading forex?",
    a: "Keep 60% to 80% of your trading budget in cash reserve and spend only a small fraction on your first $29 to $95 evaluation so one failed attempt never causes emotional tilt. Never borrow money or pay $150-$300 to illegal passing services that trigger payout bans.",
  },
  {
    q: "Why do over 85% of funded account buyers fail before reaching Payout #1?",
    a: "Nearly 78% of breaches happen from violating the daily loss limit (oversizing XAUUSD lots or holding across +/-2 minute CPI/NFP news windows), followed by tripping 15% to 40% consistency caps or falling for third-party passing scams.",
  },
] as const;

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
        dateModified: "2026-12-25T18:00:00.000Z",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/get-funded")}#faq`,
        mainEntity: getFundedFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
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
          <div className={styles.sectionHeader}>
            <p className={styles.label}>NEWBIE &amp; BUYER QUICK ANSWERS</p>
            <h2>Frequently asked questions before you get funded</h2>
          </div>
          <ol className={styles.benefits}>
            {getFundedFaqs.map((item) => (
              <li key={item.q}>
                <strong>{item.q}</strong> {item.a}
              </li>
            ))}
          </ol>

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

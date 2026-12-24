import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import styles from "@/components/services/services.module.css";
import {
  MARCOS_SERVICES,
  SERVICE_GEO_REGIONS,
  SERVICE_MINI_BLOGS,
  SERVICES_HUB_FAQS,
} from "@/data/services";
import { absoluteUrl, safeJsonLd, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Trading Services: Forex Brokers, Claude/Codex Bots & Funded Scaling",
  description:
    "MARKOS global trading services across USA, UAE/GCC, UK, Australia, Canada, Singapore & India: Claude/Codex broker API bots ($100 10-day trial), ECN audits, $100K-$200K funded scaling & fundamentals desk.",
  alternates: { canonical: absoluteUrl("/services") },
  openGraph: {
    title:
      "MARKOS Trading Services | Claude & Codex Bots, ECN Brokers & Funded Scaling",
    description:
      "Searchable directory of regulated forex broker audits, Claude/Codex AI trading bots ($100 10-day trial), $100K-$200K funded scaling coaching, forex fundamentals & global live mentors.",
    url: absoluteUrl("/services"),
    type: "website",
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: absoluteUrl("/services"),
        },
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": `${absoluteUrl("/services")}#webpage`,
      url: absoluteUrl("/services"),
      name: "MARKOS Global Trading, AI Bot Development, ECN Broker & Funded Scaling Services",
      description:
        "Directory of compliant funded-account coaching, white-box Claude/Codex AI trading bot engineering, regulated ECN forex broker audits, forex fundamentals training, and global trading communities serving USA, UAE/GCC, UK, Australia, Canada, Singapore, and India.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ItemList",
      name: "MARKOS Services Catalog",
      itemListElement: MARCOS_SERVICES.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        url: absoluteUrl(`/services/${service.slug}`),
      })),
    },
    {
      "@type": "OfferCatalog",
      name: "MARKOS Trading & Algorithmic Engineering Services",
      provider: { "@id": `${SITE_URL}/#organization` },
      itemListElement: MARCOS_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          serviceType: service.categoryLabel,
          description: service.directAnswer,
          url: absoluteUrl(`/services/${service.slug}`),
          areaServed: SERVICE_GEO_REGIONS.map((geo) => ({
            "@type": "Country",
            name: geo.countryName,
            sameAs: geo.wikidata,
          })),
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: SERVICES_HUB_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(servicesJsonLd) }}
      />
      <SiteHeader />
      <main className={styles.page}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">&gt;</span>
            <span>Services</span>
          </nav>

          <header className={styles.hero}>
            <div>
              <p className={styles.heroEyebrow}>
                MARKOS / GLOBAL TRADING, BROKER API &amp; ALGO ENGINEERING DESK
              </p>
              <h1 className={styles.heroTitle}>
                Trading, Broker &amp; AI Bot Services at <em>{SITE_NAME}</em>
              </h1>
              <p className={styles.heroCopy}>
                Claude Code &amp; OpenAI Codex broker API bots ($100 10-day
                starter trial vs $11,000 full custom desk), regulated ECN forex
                broker audits, $100K-$200K funded-account scaling coaching,
                institutional forex fundamentals (&ldquo;fundas&rdquo;), and
                live weekday mentorship across the USA, UAE/GCC, UK, Australia,
                Canada, Singapore &amp; India.
              </p>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.heroStatCard}>
                <span>SERVICES &amp; LABS</span>
                <strong>{MARCOS_SERVICES.length} Dedicated Tracks</strong>
              </div>
              <div className={styles.heroStatCard}>
                <span>ACTIVE GEO HUBS</span>
                <strong>{SERVICE_GEO_REGIONS.length} Core Regions</strong>
              </div>
              <div className={styles.heroStatCard}>
                <span>SOURCE CODE IP</span>
                <strong>100% Client Owned</strong>
              </div>
              <div className={styles.heroStatCard}>
                <span>BOT TRIAL OFFER</span>
                <strong>$100 / 10 Days</strong>
              </div>
            </div>
          </header>

          {/* Left Searchable Directory + Right Detail Panel with Interactive JS Calculator, Mini-Blogs & FAQs */}
          <ServicesDirectory />

          {/* Compact SSR-Crawlable Mini-Blog Playbooks (Native <details> keeps viewport clean & Googlebot/AI-bot indexed) */}
          <section
            className={styles.sectionBlock}
            aria-labelledby="mini-blogs-title"
          >
            <p className={styles.eyebrow}>
              QUICK TRADING &amp; AI BOT MINI-BLOGS (EXPAND ANY BRIEF)
            </p>
            <h2 id="mini-blogs-title" className={styles.sectionTitle}>
              Compact Decision Briefs for Depositors, Funded Buyers &amp; Bot
              Deployers
            </h2>
            <div className={styles.ssrAccordionGrid}>
              {SERVICE_MINI_BLOGS.map((mini, idx) => (
                <details
                  key={mini.id}
                  className={styles.accordionCard}
                  open={idx < 2}
                >
                  <summary className={styles.accordionSummary}>
                    <span>{mini.title}</span>
                  </summary>
                  <p className={styles.accordionBody}>{mini.summary}</p>
                  <Link
                    href={`/insights/${mini.fullGuideSlug}`}
                    className={styles.accordionLink}
                  >
                    {mini.fullGuideLabel} &rarr;
                  </Link>
                </details>
              ))}
            </div>
          </section>

          {/* Compact SSR-Crawlable FAQs matching FAQPage JSON-LD 1:1 */}
          <section
            className={styles.sectionBlock}
            aria-labelledby="services-faq-title"
          >
            <p className={styles.eyebrow}>
              HIGH-INTENT BUYER FAQS · BROKERS, BOTS &amp; FUNDED SCALING
            </p>
            <h2 id="services-faq-title" className={styles.sectionTitle}>
              Frequently Asked Questions Before Funding a Broker, Prop Account
              or Bot
            </h2>
            <div className={styles.ssrAccordionGrid}>
              {SERVICES_HUB_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  className={styles.accordionCard}
                  open={idx < 2}
                >
                  <summary className={styles.accordionSummary}>
                    <span>{faq.question}</span>
                  </summary>
                  <p className={styles.accordionBody}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Crawlable SSR 7-Country Multi-Currency GEO & Regulatory Matrix */}
          <section
            className={styles.sectionBlock}
            aria-labelledby="geo-matrix-title"
          >
            <p className={styles.eyebrow}>
              MULTI-COUNTRY GEO PRICING &amp; REGULATORY MATRIX (2026-2027)
            </p>
            <h2 id="geo-matrix-title" className={styles.sectionTitle}>
              USA, UAE/GCC, UK, Australia, Canada, Singapore &amp; India
              Delivery
            </h2>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Region / Country</th>
                    <th>Live Session Window</th>
                    <th>Custom Bot Benchmark</th>
                    <th>Mentorship Benchmark</th>
                    <th>Regulatory &amp; Compliance Boundary</th>
                  </tr>
                </thead>
                <tbody>
                  {SERVICE_GEO_REGIONS.map((geo) => (
                    <tr key={geo.key}>
                      <td>
                        <strong>{geo.label}</strong>
                      </td>
                      <td>{geo.sessionWindow}</td>
                      <td>
                        {geo.botStarterRange} (Starter)
                        <br />
                        {geo.botCustomRange} (Full)
                      </td>
                      <td>
                        {geo.mentorGroupRange} (Desk)
                        <br />
                        {geo.mentorEliteRange} (1-on-1)
                      </td>
                      <td>
                        <strong>{geo.regulatorBadge}:</strong>{" "}
                        {geo.complianceNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Full Crawlable SSR Service Directory Grid linking to Standalone Deep-Dive Pages */}
          <section
            className={styles.sectionBlock}
            aria-labelledby="all-services-title"
          >
            <p className={styles.eyebrow}>COMPLETE STANDALONE SERVICE GUIDES</p>
            <h2 id="all-services-title" className={styles.sectionTitle}>
              Explore Every MARKOS Service Blueprint
            </h2>
            <div className={styles.allCardsGrid}>
              {MARCOS_SERVICES.map((service) => (
                <article key={service.slug} className={styles.indexCard}>
                  <div>
                    <span className={styles.eyebrow}>
                      {service.categoryLabel}
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.directAnswer}</p>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.indexCardLink}
                  >
                    Read Full Guide &amp; Pricing &rarr;
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

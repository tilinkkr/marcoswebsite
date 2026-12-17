import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import styles from "@/components/services/services.module.css";
import {
  MARCOS_SERVICES,
  SERVICE_GEO_REGIONS,
} from "@/data/services";
import { absoluteUrl, safeJsonLd, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trading Services: Funded Passing, AI Bots, Mentors & Community",
  description:
    "MARKOS global trading services across India, UAE/GCC, UK, Australia, Canada & Singapore: funded account passing coaching, AI trading bot development (MT5, NSE, Crypto, DEX) & live mentorship.",
  alternates: { canonical: absoluteUrl("/services") },
  openGraph: {
    title: "MARKOS Trading Services | Funded Passing, AI Bots & Global Mentors",
    description:
      "Searchable directory of compliant funded-account coaching, white-box AI/MT5/Indian-market/DEX trading bot development, live mentors & zero-signal communities.",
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
      name: "MARKOS Global Trading, AI Bot Development & Funded Passing Services",
      description:
        "Directory of compliant funded-account coaching, white-box AI trading bot engineering, live mentorship, and trading communities serving India, UAE/GCC, UK, Australia, Canada, and Singapore.",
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
                MARKOS / GLOBAL TRADING &amp; ALGO ENGINEERING DESK
              </p>
              <h1 className={styles.heroTitle}>
                Trading &amp; AI Bot Services at <em>{SITE_NAME}</em>
              </h1>
              <p className={styles.heroCopy}>
                Compliant funded-account passing coaching, white-box AI &amp;
                MT5/Indian-market/Crypto/DEX trading bot development, weekday
                live trading mentorship, and zero-signal trader communities
                serving India (Bangalore, Kerala, Mumbai, Delhi), UAE/GCC, UK,
                Australia, Canada &amp; Singapore.
              </p>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.heroStatCard}>
                <span>SERVICES &amp; LABS</span>
                <strong>{MARCOS_SERVICES.length} Dedicated Tracks</strong>
              </div>
              <div className={styles.heroStatCard}>
                <span>ACTIVE GEO HUBS</span>
                <strong>6 Core Regions</strong>
              </div>
              <div className={styles.heroStatCard}>
                <span>SOURCE CODE IP</span>
                <strong>100% Client Owned</strong>
              </div>
              <div className={styles.heroStatCard}>
                <span>PROP COMPLIANCE</span>
                <strong>Personal-Device Only</strong>
              </div>
            </div>
          </header>

          {/* Left Searchable Directory + Right Detail Panel with Interactive JS per Service */}
          <ServicesDirectory />

          {/* Crawlable SSR 6-Country Multi-Currency GEO & Regulatory Matrix */}
          <section className={styles.sectionBlock} aria-labelledby="geo-matrix-title">
            <p className={styles.eyebrow}>
              MULTI-COUNTRY GEO PRICING &amp; REGULATORY MATRIX (2026-2027)
            </p>
            <h2 id="geo-matrix-title" className={styles.sectionTitle}>
              India, UAE/GCC, UK, Australia, Canada &amp; Singapore Delivery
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
          <section className={styles.sectionBlock} aria-labelledby="all-services-title">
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

import { CheckCircle2, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServiceInteractiveWidget } from "@/components/services/ServiceInteractiveWidget";
import styles from "@/components/services/services.module.css";
import {
  getServiceBySlug,
  MARCOS_SERVICES,
  SERVICE_GEO_REGIONS,
} from "@/data/services";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return MARCOS_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: absoluteUrl(`/services/${service.slug}`) },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: absoluteUrl(`/services/${service.slug}`),
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const canonical = absoluteUrl(`/services/${service.slug}`);
  const peerServices = MARCOS_SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    4,
  );

  const jsonLd = {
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
          {
            "@type": "ListItem",
            position: 3,
            name: service.shortTitle,
            item: canonical,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: service.title,
        serviceType: service.categoryLabel,
        description: service.directAnswer,
        url: canonical,
        provider: { "@id": `${SITE_URL}/#organization` },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: canonical,
          availableLanguage: ["English", "Malayalam", "Tamil", "Telugu", "Kannada", "Hindi"],
        },
        areaServed: SERVICE_GEO_REGIONS.map((geo) => ({
          "@type": "Country",
          name: geo.countryName,
          sameAs: geo.wikidata,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <SiteHeader />
      <main className={styles.page}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">&gt;</span>
            <Link href="/services">Services</Link>
            <span aria-hidden="true">&gt;</span>
            <span>{service.shortTitle}</span>
          </nav>

          <article className={styles.detailCard} style={{ marginBottom: "2.5rem" }}>
            <div className={styles.detailTop}>
              <span className={styles.eyebrow}>{service.categoryLabel}</span>
              <span className={styles.complianceChip}>
                {service.complianceTag}
              </span>
            </div>

            <h1 className={styles.detailTitle}>{service.title}</h1>
            <p className={styles.detailLead}>{service.directAnswer}</p>

            <p className={styles.alsoCalled}>
              <strong>Also searched as:</strong>{" "}
              {service.alsoSearchedAs.join(", ")}
            </p>

            <div className={styles.metaStrip}>
              <div>
                <span>STARTING BENCHMARK</span>
                <strong>{service.startingPriceUsd}</strong>
              </div>
              <div>
                <span>TYPICAL DELIVERY</span>
                <strong>{service.deliveryTimeline}</strong>
              </div>
            </div>

            <ServiceInteractiveWidget service={service} />

            <div className={styles.detailColumns}>
              <div>
                <h2 className={styles.subHeading}>Key Outcomes &amp; Edge</h2>
                <ul className={styles.checkList}>
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className={styles.subHeading}>Exact Deliverables</h2>
                <ul className={styles.checkList}>
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.realityBanner}>
              <ShieldAlert size={16} aria-hidden="true" />
              <p>{service.realityCheck}</p>
            </div>
          </article>

          {/* Regional Pricing & Compliance Table */}
          <section className={styles.sectionBlock}>
            <p className={styles.eyebrow}>REGIONAL DELIVERY &amp; COMPLIANCE</p>
            <h2 className={styles.sectionTitle}>
              {service.shortTitle}: India, GCC, UK, Australia, Canada &amp;
              Singapore
            </h2>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Region</th>
                    <th>Session Overlap</th>
                    <th>Local Currency Benchmark</th>
                    <th>Regulatory Scope</th>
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
                        {service.widgetKind === "bot-estimator"
                          ? `${geo.botStarterRange} / ${geo.botCustomRange}`
                          : `${geo.mentorGroupRange} / ${geo.mentorEliteRange}`}
                      </td>
                      <td>{geo.complianceNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Service FAQs */}
          <section className={styles.sectionBlock}>
            <p className={styles.eyebrow}>FREQUENTLY ASKED QUESTIONS</p>
            <h2 className={styles.sectionTitle}>
              Key Questions on {service.shortTitle}
            </h2>
            <div className={styles.faqList}>
              {service.faqs.map((faq) => (
                <article key={faq.question} className={styles.faqItem}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Related Guides & Peer Services */}
          <section className={styles.sectionBlock}>
            <p className={styles.eyebrow}>RELATED GUIDES &amp; SERVICES</p>
            <div className={styles.allCardsGrid}>
              {service.relatedBlogSlugs.map((rel) => (
                <article key={rel.slug} className={styles.indexCard}>
                  <div>
                    <span className={styles.eyebrow}>DEEP-DIVE RESEARCH</span>
                    <h3>{rel.label}</h3>
                  </div>
                  <Link
                    href={`/insights/${rel.slug}`}
                    className={styles.indexCardLink}
                  >
                    Read Full Guide &rarr;
                  </Link>
                </article>
              ))}
              {peerServices.map((peer) => (
                <article key={peer.slug} className={styles.indexCard}>
                  <div>
                    <span className={styles.eyebrow}>{peer.categoryLabel}</span>
                    <h3>{peer.shortTitle}</h3>
                  </div>
                  <Link
                    href={`/services/${peer.slug}`}
                    className={styles.indexCardLink}
                  >
                    View Service Blueprint &rarr;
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

"use client";

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import {
  getMiniBlogsForService,
  MARCOS_SERVICES,
  SERVICE_CATEGORIES,
  type MarcosService,
} from "@/data/services";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import { ServiceInteractiveWidget } from "./ServiceInteractiveWidget";
import styles from "./services.module.css";

type DetailTab = "overview" | "mini-blogs" | "faqs";

export function ServicesDirectory() {
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string>(MARCOS_SERVICES[0].slug);
  const [detailTab, setDetailTab] = useState<DetailTab>("overview");
  const [activeMiniBlogIdx, setActiveMiniBlogIdx] = useState(0);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    if (!normalizedQuery) return MARCOS_SERVICES;
    return MARCOS_SERVICES.filter((item) => {
      const haystack = [
        item.title,
        item.shortTitle,
        item.categoryLabel,
        item.directAnswer,
        ...item.alsoSearchedAs,
      ]
        .join(" ")
        .toLowerCase();
      return normalizedQuery
        .split(/\s+/)
        .filter(Boolean)
        .every((token) => haystack.includes(token));
    });
  }, [normalizedQuery]);

  const activeService: MarcosService =
    filteredServices.find((item) => item.slug === activeSlug) ??
    filteredServices[0] ??
    MARCOS_SERVICES[0];

  const serviceMiniBlogs = useMemo(
    () => getMiniBlogsForService(activeService.categoryId),
    [activeService.categoryId],
  );
  const activeMiniBlog =
    serviceMiniBlogs[activeMiniBlogIdx] ?? serviceMiniBlogs[0];

  const selectService = (slug: string) => {
    setActiveSlug(slug);
    setDetailTab("overview");
    setActiveMiniBlogIdx(0);
  };

  return (
    <div className={styles.directorySplit}>
      {/* LEFT PANEL: Searchable Sticky Service Index with real crawlable <Link> elements */}
      <aside className={styles.leftRail} aria-label="Find a MARKOS service">
        <div className={styles.leftCard}>
          <div className={styles.leftHead}>
            <h2 className={styles.leftTitle}>
              Find our <em>service</em>
            </h2>
            <div className={styles.searchWrap}>
              <Search size={15} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Claude, Codex, Broker, Funded, Fundas..."
                aria-label="Search MARKOS services"
                className={styles.searchInput}
              />
            </div>
          </div>

          <nav className={styles.categoryList} aria-label="Services directory">
            {SERVICE_CATEGORIES.map((category) => {
              const items = filteredServices.filter(
                (s) => s.categoryId === category.id,
              );
              if (items.length === 0) return null;
              return (
                <div key={category.id} className={styles.catGroup}>
                  <span className={styles.catLabel}>{category.label}</span>
                  <ul>
                    {items.map((service) => {
                      const isActive = activeService.slug === service.slug;
                      return (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            onClick={(event) => {
                              if (
                                !event.metaKey &&
                                !event.ctrlKey &&
                                !event.shiftKey &&
                                !event.altKey
                              ) {
                                event.preventDefault();
                                selectService(service.slug);
                              }
                            }}
                            className={
                              isActive ? styles.navItemActive : styles.navItem
                            }
                            aria-current={isActive ? "true" : undefined}
                          >
                            <span>{service.shortTitle}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}

            {filteredServices.length === 0 && (
              <p className={styles.emptyState}>
                No services matched &ldquo;{query}&rdquo;. Clear search to view
                all {MARCOS_SERVICES.length} trading, broker, bot &amp;
                mentorship services.
              </p>
            )}
          </nav>
        </div>
      </aside>

      {/* RIGHT PANEL: Active Service Preview + Compact 3-Tab JS Switcher (Overview / Mini-Blogs / FAQs) */}
      <div className={styles.rightPane} aria-live="polite">
        <article className={styles.detailCard}>
          <div className={styles.detailTop}>
            <span className={styles.eyebrow}>{activeService.categoryLabel}</span>
            <span className={styles.complianceChip}>
              {activeService.complianceTag}
            </span>
          </div>

          <h2 className={styles.detailTitle}>{activeService.title}</h2>
          <p className={styles.detailLead}>{activeService.directAnswer}</p>

          <p className={styles.alsoCalled}>
            <strong>Also searched as:</strong>{" "}
            {activeService.alsoSearchedAs.join(", ")}
          </p>

          <div className={styles.metaStrip}>
            <div>
              <span>STARTING BENCHMARK</span>
              <strong>{activeService.startingPriceUsd}</strong>
            </div>
            <div>
              <span>TYPICAL DELIVERY</span>
              <strong>{activeService.deliveryTimeline}</strong>
            </div>
          </div>

          {/* Compact 3-Tab Switcher: Zero vertical character bloat while maximizing clicks & engagement */}
          <div
            className={styles.detailTabBar}
            role="tablist"
            aria-label="Service explorer tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={detailTab === "overview"}
              onClick={() => setDetailTab("overview")}
              className={
                detailTab === "overview"
                  ? styles.detailTabActive
                  : styles.detailTabBtn
              }
            >
              <SlidersHorizontal size={13} aria-hidden="true" />
              <span>Calculator &amp; Scope</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={detailTab === "mini-blogs"}
              onClick={() => setDetailTab("mini-blogs")}
              className={
                detailTab === "mini-blogs"
                  ? styles.detailTabActive
                  : styles.detailTabBtn
              }
            >
              <BookOpen size={13} aria-hidden="true" />
              <span>Mini-Blogs ({serviceMiniBlogs.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={detailTab === "faqs"}
              onClick={() => setDetailTab("faqs")}
              className={
                detailTab === "faqs"
                  ? styles.detailTabActive
                  : styles.detailTabBtn
              }
            >
              <HelpCircle size={13} aria-hidden="true" />
              <span>Quick FAQs ({activeService.faqs.length})</span>
            </button>
          </div>

          {detailTab === "overview" ? (
            <>
              <ServiceInteractiveWidget
                key={activeService.slug}
                service={activeService}
                compact
              />

              <div className={styles.detailColumns}>
                <div>
                  <h3 className={styles.subHeading}>Key Outcomes &amp; Edge</h3>
                  <ul className={styles.checkList}>
                    {activeService.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className={styles.subHeading}>What You Receive</h3>
                  <ul className={styles.checkList}>
                    {activeService.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          ) : null}

          {detailTab === "mini-blogs" && activeMiniBlog ? (
            <div className={styles.miniBlogStage}>
              <div
                className={styles.miniBlogPills}
                role="tablist"
                aria-label="Select mini-blog brief"
              >
                {serviceMiniBlogs.map((mini, idx) => (
                  <button
                    key={mini.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeMiniBlogIdx}
                    onClick={() => setActiveMiniBlogIdx(idx)}
                    className={
                      idx === activeMiniBlogIdx
                        ? styles.miniPillActive
                        : styles.miniPill
                    }
                  >
                    <span>{mini.badge.replace("MINI-BLOG · ", "")}</span>
                  </button>
                ))}
              </div>

              <div className={styles.miniBlogCard}>
                <div className={styles.miniBlogMeta}>
                  <span>{activeMiniBlog.badge}</span>
                  <span>{activeMiniBlog.readTime}</span>
                </div>
                <h3 className={styles.miniBlogTitle}>{activeMiniBlog.title}</h3>
                <p className={styles.miniBlogSummary}>
                  {activeMiniBlog.summary}
                </p>
                <ul className={styles.checkList}>
                  {activeMiniBlog.keyTakeaways.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className={styles.miniBlogActions}>
                  <Link
                    href={`/insights/${activeMiniBlog.fullGuideSlug}`}
                    className={styles.miniReadLink}
                  >
                    <span>{activeMiniBlog.fullGuideLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <WhatsAppLink
                    href={getWhatsAppUrl(activeService.whatsappPrompt)}
                    placement={`services-miniblog:${activeMiniBlog.id}`}
                    intentTag={`miniblog-${activeService.categoryId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.miniWaBtn}
                  >
                    <WhatsAppIcon size={15} aria-hidden />
                    <span>Ask Engineering / Desk on WhatsApp</span>
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          ) : null}

          {detailTab === "faqs" ? (
            <div className={styles.inlineFaqStack}>
              {activeService.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className={styles.accordionCard}
                  open={idx === 0}
                >
                  <summary className={styles.accordionSummary}>
                    <span>{faq.question}</span>
                  </summary>
                  <p className={styles.accordionBody}>{faq.answer}</p>
                </details>
              ))}
              <WhatsAppLink
                href={getWhatsAppUrl(activeService.whatsappPrompt)}
                placement={`services-faq:${activeService.slug}`}
                intentTag={`faq-${activeService.categoryId}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.miniWaBtn}
              >
                <WhatsAppIcon size={15} aria-hidden />
                <span>Ask Your Exact Question on WhatsApp</span>
              </WhatsAppLink>
            </div>
          ) : null}

          <div className={styles.realityBanner}>
            <ShieldAlert size={16} aria-hidden="true" />
            <p>{activeService.realityCheck}</p>
          </div>

          <div className={styles.detailFooter}>
            <Link
              href={`/services/${activeService.slug}`}
              className={styles.fullPageLink}
            >
              <span>Open Full Service Blueprint, FAQs &amp; Country Table</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <div className={styles.relatedMini}>
              {activeService.relatedBlogSlugs.map((rel) => (
                <Link key={rel.slug} href={`/insights/${rel.slug}`}>
                  {rel.label}
                </Link>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

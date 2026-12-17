"use client";

import { ArrowRight, CheckCircle2, Search, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import {
  MARCOS_SERVICES,
  SERVICE_CATEGORIES,
  type MarcosService,
} from "@/data/services";

import { ServiceInteractiveWidget } from "./ServiceInteractiveWidget";
import styles from "./services.module.css";

export function ServicesDirectory() {
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string>(MARCOS_SERVICES[0].slug);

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

  return (
    <div className={styles.directorySplit}>
      {/* LEFT PANEL: Searchable Sticky Service Index (MyStree-inspired UX with real <Link> crawlability) */}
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
                placeholder="Search a service, e.g. MT5 Bot, Passing, Mentor..."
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
                              // Keep middle-click / Cmd+click opening full page; regular click previews right panel smoothly.
                              if (
                                !event.metaKey &&
                                !event.ctrlKey &&
                                !event.shiftKey &&
                                !event.altKey
                              ) {
                                event.preventDefault();
                                setActiveSlug(service.slug);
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
                all {MARCOS_SERVICES.length} trading, bot &amp; mentorship
                services.
              </p>
            )}
          </nav>
        </div>
      </aside>

      {/* RIGHT PANEL: Active Service Preview, Semantic Aliases, Interactive GEO/JS Tool & Full Page Link */}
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

          <ServiceInteractiveWidget service={activeService} compact />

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

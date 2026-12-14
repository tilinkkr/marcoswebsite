"use client";

import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type ReactNode,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import {
  BLOG_TOPICS,
  countPostsByTopic,
  filterAndSortBlogs,
  POPULAR_BLOG_QUERIES,
  splitHighlightSegments,
  type BlogSortMode,
  type BlogTopicId,
  type SearchableBlogItem,
} from "@/lib/blog-search";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./insights-explorer.module.css";

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const segments = splitHighlightSegments(text, query);
  return (
    <>
      {segments.map((segment, index) =>
        segment.highlighted ? (
          <mark className={styles.mark} key={index}>
            {segment.text}
          </mark>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}

const VALID_TOPIC_IDS = new Set<string>(BLOG_TOPICS.map((t) => t.id));

export function InsightsExplorer({
  posts,
  featuredSlug,
  featuredSlot,
  partnerSlot,
}: {
  posts: readonly SearchableBlogItem[];
  featuredSlug: string | null;
  featuredSlot?: ReactNode;
  partnerSlot?: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<BlogTopicId>("all");
  const [sort, setSort] = useState<BlogSortMode>("recommended");
  const inputRef = useRef<HTMLInputElement>(null);

  const deferredQuery = useDeferredValue(query);

  // Hydrate initial ?q= / ?topic= URL params and focus when navigated via #blog-search.
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const qParam = params.get("q")?.trim() ?? "";
      const topicParam = params.get("topic")?.trim() ?? "";
      if (qParam) setQuery(qParam.slice(0, 120));
      if (VALID_TOPIC_IDS.has(topicParam)) {
        setTopic(topicParam as BlogTopicId);
      }
      if (window.location.hash === "#blog-search") {
        inputRef.current?.focus({ preventScroll: false });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Keep URL query params cleanly shareable without triggering route reloads.
  useEffect(() => {
    const url = new URL(window.location.href);
    const trimmed = deferredQuery.trim();
    if (trimmed) {
      url.searchParams.set("q", trimmed);
    } else {
      url.searchParams.delete("q");
    }
    if (topic !== "all") {
      url.searchParams.set("topic", topic);
    } else {
      url.searchParams.delete("topic");
    }
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(window.history.state, "", nextUrl);
    }
  }, [deferredQuery, topic]);

  // Press "/" anywhere on /insights to jump straight into search.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const topicCounts = useMemo(() => countPostsByTopic(posts), [posts]);

  const isFiltering =
    deferredQuery.trim().length > 0 ||
    topic !== "all" ||
    sort !== "recommended";

  const filteredPosts = useMemo(() => {
    const list = filterAndSortBlogs(posts, {
      query: deferredQuery,
      topic,
      sort,
    });
    // In default browse mode, Featured sits in the hero banner above the grid.
    if (!isFiltering && featuredSlug) {
      return list.filter((post) => post.slug !== featuredSlug);
    }
    return list;
  }, [posts, deferredQuery, topic, sort, isFiltering, featuredSlug]);

  const handleReset = useCallback(() => {
    setQuery("");
    setTopic("all");
    setSort("recommended");
    inputRef.current?.focus();
  }, []);

  const activeTopicLabel =
    BLOG_TOPICS.find((item) => item.id === topic)?.label ?? "All Guides";

  const emptyWhatsappHref = getWhatsAppUrl(
    `Hi MARKOS desk, I searched your Insights library for "${query.trim()}" and want help finding the right rulebook or answer. [Ref: SEARCH-EMPTY]`,
  );

  return (
    <div id="blog-search" className={styles.explorer}>
      <div className={styles.searchDock} role="search" aria-label="Search MARKOS research guides">
        <div className={styles.searchTopRow}>
          <label className={styles.inputShell} htmlFor="insights-search-input">
            <Search
              size={18}
              className={styles.searchIcon}
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="insights-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  if (query) {
                    setQuery("");
                  } else {
                    inputRef.current?.blur();
                  }
                }
              }}
              placeholder="Search funded accounts, FundingPips, XAUUSD, India tax, Kerala, Nasdaq 23/5..."
              autoComplete="off"
              spellCheck={false}
              className={styles.input}
              aria-describedby="insights-search-status"
            />
            {query ? (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
              >
                <X size={15} aria-hidden="true" />
              </button>
            ) : (
              <kbd className={styles.shortcutKey} aria-hidden="true">
                /
              </kbd>
            )}
          </label>

          <div className={styles.sortWrap}>
            <SlidersHorizontal
              size={14}
              className={styles.sortIcon}
              aria-hidden="true"
            />
            <label htmlFor="insights-sort-select" className={styles.srOnly}>
              Sort articles
            </label>
            <select
              id="insights-sort-select"
              value={sort}
              onChange={(event) => setSort(event.target.value as BlogSortMode)}
              className={styles.sortSelect}
              disabled={deferredQuery.trim().length > 0}
              title={
                deferredQuery.trim().length > 0
                  ? "Sorted by search relevance"
                  : "Sort guides"
              }
            >
              <option value="recommended">
                {deferredQuery.trim().length > 0
                  ? "Sort: Relevance"
                  : "Sort: Most Popular"}
              </option>
              <option value="newest">Sort: Latest Updated</option>
              <option value="quick">Sort: Quickest Read</option>
            </select>
          </div>
        </div>

        <div
          className={styles.topicRail}
          role="tablist"
          aria-label="Filter guides by topic"
        >
          {BLOG_TOPICS.map((item) => {
            const count = topicCounts[item.id];
            if (item.id !== "all" && count === 0) return null;
            const active = topic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.topicChip} ${active ? styles.topicChipActive : ""}`}
                onClick={() => setTopic(item.id)}
              >
                <span>{item.label}</span>
                <span className={styles.topicCount}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.subBar}>
          {!isFiltering ? (
            <div className={styles.quickRow} aria-label="Popular searches">
              <span className={styles.quickLabel}>POPULAR:</span>
              {POPULAR_BLOG_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  className={styles.quickPill}
                  onClick={() => {
                    setQuery(term);
                    setTopic("all");
                    inputRef.current?.focus();
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          ) : (
            <div
              id="insights-search-status"
              className={styles.statusRow}
              role="status"
              aria-live="polite"
            >
              <span className={styles.statusText}>
                <strong>{filteredPosts.length}</strong>{" "}
                {filteredPosts.length === 1 ? "guide" : "guides"} found
                {deferredQuery.trim() ? (
                  <>
                    {" "}
                    for <em>&ldquo;{deferredQuery.trim()}&rdquo;</em>
                  </>
                ) : null}
                {topic !== "all" ? ` in ${activeTopicLabel}` : ""}
              </span>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={handleReset}
              >
                Reset filters
              </button>
            </div>
          )}
          {!isFiltering ? (
            <span
              id="insights-search-status"
              className={styles.totalCount}
              aria-live="polite"
            >
              {posts.length} VERIFIED GUIDES
            </span>
          ) : null}
        </div>
      </div>

      {!isFiltering ? (
        <>
          {featuredSlot}
          {partnerSlot}
        </>
      ) : null}

      {filteredPosts.length > 0 ? (
        <div className={styles.grid}>
          {filteredPosts.map((post, idx) => (
            <Link
              className={styles.card}
              href={`/insights/${post.slug}`}
              key={post.id}
            >
              {post.heroImage ? (
                <div className={styles.cardMedia}>
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 767px) 100vw, 33vw"
                  />
                </div>
              ) : (
                <div className={styles.cardTypoHeader} aria-hidden="true">
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  <strong>{post.category}</strong>
                </div>
              )}
              <div className={styles.cardBody}>
                {post.heroImage ? (
                  <span className={styles.cardTag}>{post.category}</span>
                ) : null}
                <h3>
                  <HighlightText text={post.title} query={deferredQuery} />
                </h3>
                <p>
                  <HighlightText text={post.excerpt} query={deferredQuery} />
                </p>
                <div className={styles.cardFooter}>
                  <small>
                    {post.authorName.toUpperCase()} · {post.readingTime} MIN
                  </small>
                  <span className={styles.cardArrow} aria-hidden="true">
                    READ ↗
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <span className={styles.emptyKicker}>NO EXACT GUIDE MATCH</span>
          <h2>
            We couldn&apos;t find a guide matching &ldquo;{query.trim()}&rdquo;
          </h2>
          <p>
            Try a shorter keyword like a firm name, market pair, or tax topic
            below, or ask our desk directly on WhatsApp and we&apos;ll send you
            the exact rule check.
          </p>
          <div className={styles.emptyPills}>
            {POPULAR_BLOG_QUERIES.slice(0, 6).map((term) => (
              <button
                key={term}
                type="button"
                className={styles.quickPill}
                onClick={() => {
                  setQuery(term);
                  setTopic("all");
                }}
              >
                {term}
              </button>
            ))}
          </div>
          <div className={styles.emptyActions}>
            <WhatsAppLink
              className={styles.emptyWhatsapp}
              href={emptyWhatsappHref}
              placement="insights-search-empty"
              intentTag="search-miss"
              captionVariant="search-empty"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={16} />
              <span>Ask Desk About &ldquo;{query.trim().slice(0, 28)}&rdquo;</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </WhatsAppLink>
            <button
              type="button"
              className={styles.emptyReset}
              onClick={handleReset}
            >
              Show All {posts.length} Guides
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

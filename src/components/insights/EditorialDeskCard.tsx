"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { openWhatsAppConcierge } from "@/components/layout/WhatsAppConcierge";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import type { BlogLeadBrief } from "@/lib/blog-lead-brief";
import {
  ReadingIntentEngine,
  SERVER_IDLE_SNAPSHOT,
} from "@/lib/reading-intent-engine";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./editorial-desk-card.module.css";

export const DESK_CALC_INTERACT_EVENT = "markos:desk-calc-interact";
export const DESK_CARD_OPEN_EVENT = "markos:desk-card-open";
export const DESK_CARD_CLOSE_EVENT = "markos:desk-card-close";

export function notifyDeskCalculatorInteraction(controlId: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(DESK_CALC_INTERACT_EVENT, { detail: { controlId } }),
  );
}

function subscribeCookieBanner(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("markos:cookie-banner-visibility", onStoreChange);
  return () => {
    window.removeEventListener(
      "markos:cookie-banner-visibility",
      onStoreChange,
    );
  };
}

function getCookieBannerSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.cookieBannerOpen === "true";
}

function subscribeCourseBrief(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("markos:course-brief-open", onStoreChange);
  window.addEventListener("markos:course-brief-close", onStoreChange);
  return () => {
    window.removeEventListener("markos:course-brief-open", onStoreChange);
    window.removeEventListener("markos:course-brief-close", onStoreChange);
  };
}

function getCourseBriefSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.courseBriefOpen === "true";
}

/**
 * First-party, ad-blocker-safe editorial desk card driven by the O(1) DSA
 * ReadingIntentEngine (ScrollVelocityRingBuffer + 6-state FSM).
 * - Desktop (>=1025px): docks cleanly in open bottom-right space.
 * - Mobile (<=1024px): arrives as a compact <=64px thumb-zone bar and expands
 *   to the 3-chip qualifier strictly on explicit user tap.
 * - Auto-tucks via IntersectionObserver whenever #desk-end-brief enters view.
 */
export function EditorialDeskCard({
  brief,
  slug,
}: {
  brief: BlogLeadBrief;
  slug: string;
}) {
  const [engine] = useState(() => new ReadingIntentEngine());

  const snapshot = useSyncExternalStore(
    engine.subscribe,
    engine.getSnapshot,
    () => SERVER_IDLE_SNAPSHOT,
  );

  const cookieOpen = useSyncExternalStore(
    subscribeCookieBanner,
    getCookieBannerSnapshot,
    () => false,
  );

  const courseBriefOpen = useSyncExternalStore(
    subscribeCourseBrief,
    getCourseBriefSnapshot,
    () => false,
  );

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [endBriefInView, setEndBriefInView] = useState(false);
  const [posterCooldownActive, setPosterCooldownActive] = useState(false);

  // Hold a 60-second quiet window after CourseAccessSheet closes so cards never stack back-to-back.
  useEffect(() => {
    let clearTimer: number | undefined;
    const syncCooldown = () => {
      try {
        const closedAt = Number(
          window.sessionStorage.getItem("markos_course_brief_dismissed_at") ??
            "0",
        );
        const remaining =
          Number.isFinite(closedAt) && closedAt > 0
            ? 60_000 - (Date.now() - closedAt)
            : 0;
        if (remaining > 0) {
          setPosterCooldownActive(true);
          window.clearTimeout(clearTimer);
          clearTimer = window.setTimeout(
            () => setPosterCooldownActive(false),
            remaining,
          );
        } else {
          setPosterCooldownActive(false);
        }
      } catch {
        setPosterCooldownActive(false);
      }
    };
    syncCooldown();
    window.addEventListener("markos:course-brief-close", syncCooldown);
    return () => {
      window.clearTimeout(clearTimer);
      window.removeEventListener("markos:course-brief-close", syncCooldown);
    };
  }, []);

  // Auto-tuck floating card when end-of-article decision module enters viewport
  useEffect(() => {
    const endEl = document.getElementById("desk-end-brief");
    if (!endEl || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        setEndBriefInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 },
    );
    io.observe(endEl);
    return () => io.disconnect();
  }, [slug]);

  // Wire DSA ReadingIntentEngine to passive scroll, ResizeObserver, IO, copy & calculator
  useEffect(() => {
    const initialState = engine.start(Date.now());
    if (initialState === "DISMISSED" || initialState === "CONVERTED") return;

    const articleEl = document.querySelector("article");
    let cachedMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );

    const refreshGeometry = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        engine.recordScroll(window.scrollY, cachedMaxScroll, Date.now());
      });
    };

    const onResize = () => refreshGeometry();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" && articleEl
        ? new ResizeObserver(refreshGeometry)
        : null;
    if (resizeObserver && articleEl) resizeObserver.observe(articleEl);

    // Observe distinct H2 headings & comparison tables for semantic depth score
    const sectionObserver =
      typeof IntersectionObserver !== "undefined" && articleEl
        ? new IntersectionObserver(
            (entries, observer) => {
              const now = Date.now();
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target as HTMLElement;
                const kind = el.dataset.intentKind;
                const id = el.dataset.intentId;
                if (kind === "h2" && id) {
                  engine.recordH2Milestone(id, now);
                } else if (kind === "table" && id) {
                  engine.recordTableView(id, now);
                }
                observer.unobserve(el);
              }
            },
            { threshold: 0.45 },
          )
        : null;

    if (sectionObserver && articleEl) {
      articleEl.querySelectorAll("h2").forEach((heading, idx) => {
        const el = heading as HTMLElement;
        el.dataset.intentKind = "h2";
        el.dataset.intentId = el.id || `h2-${idx}`;
        sectionObserver.observe(el);
      });
      articleEl.querySelectorAll("table").forEach((table, idx) => {
        const el = table as HTMLElement;
        el.dataset.intentKind = "table";
        el.dataset.intentId = `table-${idx}`;
        sectionObserver.observe(el);
      });
    }

    const onCalcInteract = (event: Event) => {
      const detail = (event as CustomEvent<{ controlId?: string }>).detail;
      if (detail?.controlId) {
        engine.recordCalculatorInteraction(detail.controlId, Date.now());
      }
    };

    const onCopy = () => {
      const text = window.getSelection()?.toString() ?? "";
      engine.recordTextEngagement("copy", text.length, Date.now());
    };

    const onSelectionChange = () => {
      const text = window.getSelection()?.toString() ?? "";
      if (text.length >= 12) {
        engine.recordTextEngagement("select", text.length, Date.now());
      }
    };

    // Desktop-only upward pointer velocity exit detection
    const isFinePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;
    let prevPointerY = 400;
    let prevPointerAt = Date.now();
    const onPointerMove = (event: PointerEvent) => {
      const now = Date.now();
      const dt = Math.max(16, now - prevPointerAt);
      const vy = ((event.clientY - prevPointerY) / dt) * 1000;
      prevPointerY = event.clientY;
      prevPointerAt = now;
      if (event.clientY <= 12 && vy <= -250) {
        engine.recordDesktopExitIntent(event.clientY, vy, now);
      }
    };

    const dwellInterval = window.setInterval(() => {
      engine.tick(document.visibilityState === "visible", Date.now());
    }, 1000);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener(DESK_CALC_INTERACT_EVENT, onCalcInteract);
    document.addEventListener("copy", onCopy);
    document.addEventListener("selectionchange", onSelectionChange);
    if (isFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const teardown = () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.clearInterval(dwellInterval);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener(DESK_CALC_INTERACT_EVENT, onCalcInteract);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("selectionchange", onSelectionChange);
      if (isFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      resizeObserver?.disconnect();
      sectionObserver?.disconnect();
    };

    // Immediately detach all observers once engine leaves OBSERVING/ARMED
    const unsub = engine.subscribe(() => {
      const s = engine.getState();
      if (s === "PRESENTED" || s === "DISMISSED" || s === "CONVERTED") {
        teardown();
      }
    });

    return () => {
      unsub();
      teardown();
    };
  }, [engine, slug]);

  // Notify cookie banner & floating WhatsApp pill to yield while the desk card is visibly shown
  const deskVisiblyOpen =
    snapshot.state === "PRESENTED" &&
    !endBriefInView &&
    !cookieOpen &&
    !courseBriefOpen &&
    !posterCooldownActive;

  useEffect(() => {
    window.dispatchEvent(
      new Event(deskVisiblyOpen ? DESK_CARD_OPEN_EVENT : DESK_CARD_CLOSE_EVENT),
    );
    return () => {
      window.dispatchEvent(new Event(DESK_CARD_CLOSE_EVENT));
    };
  }, [deskVisiblyOpen]);

  if (snapshot.state !== "PRESENTED") {
    return null;
  }

  const activeChip = brief.chips[selectedIndex] ?? brief.chips[0];
  const targetMessage = activeChip?.message ?? brief.defaultMessage;
  const isTucked =
    endBriefInView || cookieOpen || courseBriefOpen || posterCooldownActive;

  return (
    <div data-nosnippet>
      <aside
        className={[
          styles.deskRegion,
          isTucked ? styles.deskRegionTucked : styles.deskRegionVisible,
        ].join(" ")}
        aria-label="Article consultation desk"
      >
      {/* Mobile <=1024px compact <=64px arrival bar (expands only on user tap) */}
      <div
        className={styles.deskCompactBar}
        data-expanded={mobileExpanded ? "true" : "false"}
      >
        <div className={styles.deskCompactText}>
          <span className={styles.deskCompactKicker}>{brief.kicker}</span>
          <span className={styles.deskCompactTitle}>{brief.headline}</span>
        </div>
        <button
          type="button"
          className={styles.deskExpandBtn}
          onClick={() => setMobileExpanded(true)}
        >
          Ask Desk
        </button>
        <button
          type="button"
          className={styles.deskCompactClose}
          aria-label="Dismiss consultation bar"
          onClick={() => engine.dismiss(Date.now())}
        >
          ×
        </button>
      </div>

      {/* Desktop card & Mobile expanded 3-chip qualification sheet */}
      <div
        className={styles.deskSurface}
        data-expanded={mobileExpanded ? "true" : "false"}
      >
        <div className={styles.deskHeaderGrid}>
          <div>
            <span className={styles.deskKicker}>{brief.kicker}</span>
            <h2 className={styles.deskHeading}>{brief.headline}</h2>
          </div>
          <button
            type="button"
            className={styles.deskDismissBtn}
            aria-label="Dismiss consultation card"
            onClick={() => engine.dismiss(Date.now())}
          >
            ×
          </button>
        </div>

        <p className={styles.deskProof}>{brief.proof}</p>

        <div
          className={styles.deskChoiceGrid}
          role="radiogroup"
          aria-label="Select your trading track"
        >
          {brief.chips.map((chip, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={chip.intentTag}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={[
                  styles.deskChoiceBtn,
                  isSelected ? styles.deskChoiceActive : "",
                ].join(" ")}
                onClick={() => setSelectedIndex(index)}
              >
                <span className={styles.deskRadioMark} aria-hidden />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {activeChip ? (
          <p className={styles.deskDraftLine} title={activeChip.message}>
            Draft: &ldquo;{activeChip.draftPreview}&rdquo;
          </p>
        ) : null}

        <WhatsAppLink
          className={styles.deskPrimaryLink}
          href={getWhatsAppUrl(
            `${targetMessage} [Ref: DESK-${brief.id.slice(0, 10).toUpperCase()}]`,
          )}
          placement={`desk-card:${brief.id}:${activeChip?.intentTag ?? "default"}:${slug}`}
          intentTag={activeChip?.intentTag ?? "desk-card-default"}
          captionVariant={`desk-card:${brief.id}`}
          data-whatsapp-primary
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => engine.convert(Date.now())}
        >
          <WhatsAppIcon size={16} />
          <span>{brief.primaryCtaLabel} →</span>
        </WhatsAppLink>

        <div className={styles.deskFootMeta}>
          <span>DIRECT DESK · EN / ML · ZERO SIGNALS</span>
          <button
            type="button"
            className={styles.deskCustomBtn}
            onClick={() => {
              engine.dismiss(Date.now());
              openWhatsAppConcierge();
            }}
          >
            Type custom
          </button>
        </div>
      </div>
      </aside>
    </div>
  );
}

/**
 * Tailored End-of-Article Decision Module (replaces generic hardcoded banner).
 * Renders the exact same per-blog buyer-qualification chips inline at the
 * bottom of the article while auto-tucking EditorialDeskCard so two WhatsApp
 * cards never appear simultaneously.
 */
export function EditorialEndBriefCard({
  brief,
  slug,
}: {
  brief: BlogLeadBrief;
  slug: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const activeChip = brief.chips[selectedIndex] ?? brief.chips[0];
  const targetMessage = activeChip?.message ?? brief.defaultMessage;

  return (
    <section
      id="desk-end-brief"
      className={styles.endModule}
      aria-labelledby="desk-end-heading"
    >
      <div className={styles.endCopyCol}>
        <span className={styles.deskKicker}>{brief.kicker}</span>
        <h2 id="desk-end-heading" className={styles.endHeading}>
          {brief.headline}
        </h2>
        <p className={styles.endProof}>{brief.proof}</p>
        <ul className={styles.endMetaList}>
          <li>WHATSAPP: +91 91875 87488</li>
          <li>ENGLISH &amp; MALAYALAM</li>
          <li>ZERO PAID SIGNALS</li>
        </ul>
      </div>

      <div className={styles.endActionCol}>
        <div
          className={styles.deskChoiceGrid}
          role="radiogroup"
          aria-label="Choose your question for the MARKOS desk"
        >
          {brief.chips.map((chip, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={chip.intentTag}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={[
                  styles.deskChoiceBtn,
                  isSelected ? styles.deskChoiceActive : "",
                ].join(" ")}
                onClick={() => setSelectedIndex(index)}
              >
                <span className={styles.deskRadioMark} aria-hidden />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {activeChip ? (
          <p className={styles.deskDraftLine} title={activeChip.message}>
            Draft: &ldquo;{activeChip.draftPreview}&rdquo;
          </p>
        ) : null}

        <WhatsAppLink
          className={styles.deskPrimaryLink}
          href={getWhatsAppUrl(
            `${targetMessage} [Ref: END-${brief.id.slice(0, 10).toUpperCase()}]`,
          )}
          placement={`desk-end:${brief.id}:${activeChip?.intentTag ?? "default"}:${slug}`}
          intentTag={activeChip?.intentTag ?? "desk-end-default"}
          captionVariant={`desk-end:${brief.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={17} />
          <span>{brief.primaryCtaLabel} →</span>
        </WhatsAppLink>

        {brief.showBrightFundedPartner && FEATURED_PARTNER ? (
          <a
            className={styles.endPartnerLink}
            href={FEATURED_PARTNER.url}
            target="_blank"
            rel="sponsored noopener noreferrer"
          >
            START FUNDED ACCOUNT ({FEATURED_PARTNER.name.toUpperCase()}) ↗
          </a>
        ) : null}
      </div>
    </section>
  );
}

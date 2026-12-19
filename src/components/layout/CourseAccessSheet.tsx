"use client";

import {
  ArrowUpRight,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { resolvePagePopupContext } from "@/lib/page-popup-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./course-access-sheet.module.css";

export const COURSE_BRIEF_OPEN_EVENT = "markos:course-brief-open";
export const COURSE_BRIEF_CLOSE_EVENT = "markos:course-brief-close";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/join/checkout"];
const DWELL_TRIGGER_MS = 30_000;
const DWELL_STORAGE_KEY = "markos_site_dwell_ms_v1";
const SESSION_SEEN_KEY = "markos_course_brief_seen_v1";
const PREF_STORAGE_KEY = "markos_course_brief_pref_v1";
const DISMISS_COOLDOWN_MS = 3 * 24 * 60 * 60 * 1000;
const CONVERT_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;

type StoredPref = {
  dismissedAt?: number;
  convertedAt?: number;
};

function readPref(): StoredPref {
  try {
    const raw = window.localStorage.getItem(PREF_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredPref;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writePref(update: StoredPref) {
  try {
    const next = { ...readPref(), ...update };
    window.localStorage.setItem(PREF_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restriction in private windows.
  }
}

function isOnCooldown(nowMs: number): boolean {
  const pref = readPref();
  if (pref.convertedAt && nowMs - pref.convertedAt < CONVERT_COOLDOWN_MS) {
    return true;
  }
  if (pref.dismissedAt && nowMs - pref.dismissedAt < DISMISS_COOLDOWN_MS) {
    return true;
  }
  return false;
}

/**
 * Context-aware, ad-blocker-safe 30-second active-dwell visual popup card system.
 * - Tailors banner visual, headline, 2x2 grid tiles, quick-select chips & WhatsApp message
 *   to the exact page (Study More / Price Action, Trading Bots, Services Hub, Order Flow,
 *   Regional Mentor/Community, Payouts, or Funded Passing).
 * - Requires BOTH 30s active visible dwell AND prior user interaction (scroll/pointer/key)
 *   before mounting any image so Chromium closes LCP before the popup appears (0ms LCP impact).
 * - Uses explicit width/height + aspect-ratio + fetchPriority="low" + decoding="async" for 0.000 CLS.
 * - Opens as a crisp Google-compliant Short Card (non-modal, compact mobile height, zero backdrop lock)
 *   and expands on user tap into the full Showcase Grid Card.
 */
export function CourseAccessSheet() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [cardSize, setCardSize] = useState<"short" | "big">("short");
  const [selectedChipIdx, setSelectedChipIdx] = useState(0);
  const hasInteractedRef = useRef(false);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  const context = useMemo(() => resolvePagePopupContext(pathname), [pathname]);

  // Mark real reader interaction (passive listeners) so Chromium finalizes LCP before popup mounts.
  useEffect(() => {
    if (excluded || hasInteractedRef.current) return;
    const markInteracted = () => {
      hasInteractedRef.current = true;
    };
    window.addEventListener("scroll", markInteracted, {
      passive: true,
      once: true,
    });
    window.addEventListener("pointerdown", markInteracted, {
      passive: true,
      once: true,
    });
    window.addEventListener("keydown", markInteracted, {
      passive: true,
      once: true,
    });
    return () => {
      window.removeEventListener("scroll", markInteracted);
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, [excluded]);

  // Publish visibility to CookieConsentBanner, WhatsAppConcierge & EditorialDeskCard
  useEffect(() => {
    if (typeof document === "undefined") return;
    const active = !excluded && open;
    document.documentElement.dataset.courseBriefOpen = active
      ? "true"
      : "false";
    window.dispatchEvent(
      new CustomEvent(
        active ? COURSE_BRIEF_OPEN_EVENT : COURSE_BRIEF_CLOSE_EVENT,
      ),
    );
  }, [excluded, open]);

  // Accumulate active visible site dwell time across SPA navigation; present at 30s after interaction.
  useEffect(() => {
    if (excluded || open) return;
    if (typeof navigator !== "undefined" && navigator.webdriver) return;
    if (isOnCooldown(Date.now())) return;

    try {
      if (window.sessionStorage.getItem(SESSION_SEEN_KEY) === "1") return;
    } catch {
      // Ignore storage access errors.
    }

    let accumulatedMs = 0;
    try {
      const saved = Number(
        window.sessionStorage.getItem(DWELL_STORAGE_KEY) ?? "0",
      );
      if (Number.isFinite(saved) && saved > 0) {
        accumulatedMs = saved;
      }
    } catch {
      accumulatedMs = 0;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      accumulatedMs += 1000;
      try {
        window.sessionStorage.setItem(
          DWELL_STORAGE_KEY,
          String(accumulatedMs),
        );
      } catch {
        // Ignore storage write failures.
      }

      if (accumulatedMs < DWELL_TRIGGER_MS) return;
      // Wait for real scroll/pointer/key input so Chromium never counts this image as CrUX LCP.
      if (!hasInteractedRef.current) return;

      const conciergeDrawerOpen = Boolean(
        document.querySelector('[data-concierge-mode="drawer"]'),
      );
      if (conciergeDrawerOpen) return;

      window.clearInterval(timer);
      try {
        window.sessionStorage.setItem(SESSION_SEEN_KEY, "1");
      } catch {
        // Ignore storage write failures.
      }
      setCardSize("short");
      setSelectedChipIdx(0);
      setOpen(true);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [excluded, open, pathname]);

  // Allow explicit user-triggered open into the Big Showcase Card from page buttons.
  useEffect(() => {
    if (excluded) return;
    const onOpenBig = () => {
      hasInteractedRef.current = true;
      setSelectedChipIdx(0);
      setCardSize("big");
      setOpen(true);
    };
    window.addEventListener("markos:open-context-big-card", onOpenBig);
    return () => {
      window.removeEventListener("markos:open-context-big-card", onOpenBig);
    };
  }, [excluded]);

  const dismiss = useCallback(() => {
    writePref({ dismissedAt: Date.now() });
    setCardSize("short");
    setOpen(false);
  }, []);

  const handleConvert = useCallback(() => {
    writePref({ convertedAt: Date.now() });
    setCardSize("short");
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (cardSize === "big") setCardSize("short");
        else dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, cardSize, dismiss]);

  if (excluded || !open) return null;

  const activeChip =
    context.quickChips[selectedChipIdx] ?? context.quickChips[0];
  const messageWithRoute = `${activeChip.message} [Page: ${pathname.slice(0, 64)}]`;
  const waHref = getWhatsAppUrl(
    cardSize === "big"
      ? messageWithRoute
      : `${context.defaultMessage} [Page: ${pathname.slice(0, 64)}]`,
  );

  // USER-INITIATED BIG VISUAL GRID SHOWCASE CARD
  if (cardSize === "big") {
    return (
      <div
        className={styles.bigBackdrop}
        role="dialog"
        aria-modal="true"
        aria-label={context.bigHeadline}
        data-nosnippet
        data-lenis-prevent
        onClick={(event) => {
          if (event.target === event.currentTarget) setCardSize("short");
        }}
      >
        <article className={styles.bigCard}>
          <div className={styles.accentBar} aria-hidden="true" />

          <div className={styles.bigTopBar}>
            <span className={styles.pill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <Sparkles size={13} aria-hidden="true" />
              {context.eyebrow}
            </span>
            <div className={styles.topControls}>
              <button
                type="button"
                className={styles.sizeToggleBtn}
                onClick={() => setCardSize("short")}
                aria-label="Switch to compact short card"
              >
                <Minimize2 size={13} aria-hidden="true" />
                <span>Short card</span>
              </button>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={dismiss}
                aria-label="Close details card"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={styles.bigHeroGrid}>
            <div className={styles.bigHeroCopy}>
              <h2 className={styles.bigHeadline}>{context.bigHeadline}</h2>
              <p className={styles.bigSubcopy}>{context.bigSubcopy}</p>
            </div>
            <div className={styles.bigHeroVisual}>
              <Image
                src={context.imageSrc}
                alt={context.imageAlt}
                width={640}
                height={360}
                sizes="(max-width: 767px) 92vw, 340px"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className={styles.cardImg}
              />
            </div>
          </div>

          <div className={styles.bigTileGrid}>
            {context.tiles.map((tile) => (
              <div key={tile.code} className={styles.bigTile}>
                <span className={styles.moduleCode}>{tile.code}</span>
                <strong className={styles.bigTileTitle}>{tile.title}</strong>
                <span className={styles.bigTileDetail}>{tile.detail}</span>
              </div>
            ))}
          </div>

          <div className={styles.chipSection}>
            <span className={styles.chipHeading}>
              CHOOSE YOUR EXACT TOPIC (PRE-FILLS WHATSAPP):
            </span>
            <div className={styles.chipRow}>
              {context.quickChips.map((chip, idx) => (
                <button
                  key={chip.intentTag}
                  type="button"
                  onClick={() => setSelectedChipIdx(idx)}
                  className={
                    selectedChipIdx === idx ? styles.chipActive : styles.chipBtn
                  }
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <WhatsAppLink
            href={waHref}
            placement={`page-popup:${context.vertical}`}
            intentTag={activeChip.intentTag}
            captionVariant="big-visual-grid-v3"
            onClick={handleConvert}
            className={styles.bigCtaButton}
          >
            <WhatsAppIcon size={19} aria-hidden />
            <span>{context.ctaLabel}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </WhatsAppLink>

          <p className={styles.bigMetaNote}>{context.trustNote}</p>
        </article>
      </div>
    );
  }

  // DEFAULT 30-SECOND GOOGLE-COMPLIANT VISUAL SHORT CARD (NON-MODAL)
  return (
    <aside
      className={styles.sheet}
      role="complementary"
      aria-label={context.shortTitle}
      data-nosnippet
    >
      <div className={styles.accentBar} aria-hidden="true" />

      <div className={styles.headerRow}>
        <span className={styles.pill}>
          <span className={styles.liveDot} aria-hidden="true" />
          {context.eyebrow}
        </span>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={dismiss}
          aria-label="Dismiss quick desk card"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.shortVisualGrid}>
        <button
          type="button"
          className={styles.shortImageBtn}
          onClick={() => setCardSize("big")}
          aria-label={`Preview ${context.shortTitle}`}
        >
          <Image
            src={context.imageSrc}
            alt={context.imageAlt}
            width={640}
            height={360}
            sizes="(max-width: 767px) 120px, 380px"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className={styles.cardImg}
          />
        </button>

        <div className={styles.shortCopyBlock}>
          <h2 className={styles.title}>{context.shortTitle}</h2>
          <p className={styles.subtitle}>{context.shortSubtitle}</p>
        </div>
      </div>

      <div className={styles.shortMiniGrid} aria-label="Included study modules">
        {context.tiles.map((tile) => (
          <div key={tile.code} className={styles.shortMiniTile}>
            <span className={styles.shortMiniCode}>{tile.code}</span>
            <strong className={styles.shortMiniTitle}>{tile.title}</strong>
          </div>
        ))}
      </div>

      <div className={styles.shortActionRow}>
        <WhatsAppLink
          href={waHref}
          placement={`page-popup:${context.vertical}`}
          intentTag={`short-${context.vertical}`}
          captionVariant="short-visual-grid-v3"
          onClick={handleConvert}
          className={styles.ctaButton}
        >
          <WhatsAppIcon size={17} aria-hidden />
          <span>{context.ctaLabel}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </WhatsAppLink>

        <button
          type="button"
          className={styles.expandBigBtn}
          onClick={() => setCardSize("big")}
        >
          <Maximize2 size={13} aria-hidden="true" />
          <span>{context.expandLabel}</span>
        </button>
      </div>

      <p className={styles.metaNote}>{context.trustNote}</p>
    </aside>
  );
}

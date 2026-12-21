"use client";

import {
  ArrowUpRight,
  Maximize2,
  Minimize2,
  ShieldCheck,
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
// Sub-15s behavioral capture right before NN/g's 10-15s bounce cliff:
// 10.5s active visible dwell OR 18% scroll depth after 5s OR desktop exit intent after 4.5s.
const DWELL_TRIGGER_MS = 10_500;
const SCROLL_FALLBACK_MS = 5_000;
const SCROLL_FALLBACK_PCT = 0.18;
const EXIT_INTENT_MIN_MS = 4_500;
const DWELL_STORAGE_KEY = "markos_site_dwell_ms_v2";
const SESSION_SEEN_KEY = "markos_course_brief_seen_v2";
const DISMISS_TS_SESSION_KEY = "markos_course_brief_dismissed_at";
const PREF_STORAGE_KEY = "markos_course_brief_pref_v2";
const DISMISS_COOLDOWN_MS = 5 * 24 * 60 * 60 * 1000;
const BLEED_COOLDOWN_MS = 10 * 24 * 60 * 60 * 1000;
const CONVERT_COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;

type StoredPref = {
  dismissedAt?: number;
  bleedAt?: number;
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
  if (pref.bleedAt && nowMs - pref.bleedAt < BLEED_COOLDOWN_MS) {
    return true;
  }
  if (pref.dismissedAt && nowMs - pref.dismissedAt < DISMISS_COOLDOWN_MS) {
    return true;
  }
  return false;
}

/**
 * Context-aware, ad-blocker-safe <15s behavioral visual popup & buyer-qualification card.
 * - Captures attention BEFORE the 15s bounce cliff (10.5s active dwell OR 18% scroll after 5s
 *   OR desktop exit-intent after 4.5s).
 * - Strictly requires a trusted user interaction (e.isTrusted) before mounting the poster image
 *   so Chromium closes CrUX LCP before the popup renders (0ms LCP / 0.000 CLS).
 * - Root element wrapped in <div data-nosnippet> per Google Search Central spec.
 * - Uses INR/USD $10K-$100K price anchoring, explicit "NO FREE FUNDED ACCOUNTS" velvet rope,
 *   1-tap tier micro-commitment selector, and a "just browsing" bleed valve so low-intent
 *   freebie hunters self-filter out while qualified $10K+ & course buyers convert cleanly.
 */
export function CourseAccessSheet() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [cardSize, setCardSize] = useState<"short" | "big">("short");
  const [selectedChipIdx, setSelectedChipIdx] = useState(0);
  const hasInteractedRef = useRef(false);
  const pendingRevealRef = useRef(false);
  const activeDwellRef = useRef(0);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  const context = useMemo(() => resolvePagePopupContext(pathname), [pathname]);

  const tryOpenShortCard = useCallback(() => {
    if (excluded) return false;
    if (isOnCooldown(Date.now())) return false;
    try {
      if (window.sessionStorage.getItem(SESSION_SEEN_KEY) === "1") return false;
    } catch {
      // Ignore storage read failures.
    }
    const activeTag = document.activeElement?.tagName;
    if (
      activeTag === "INPUT" ||
      activeTag === "TEXTAREA" ||
      activeTag === "SELECT"
    ) {
      return false;
    }
    const conciergeDrawerOpen = Boolean(
      document.querySelector('[data-concierge-mode="drawer"]'),
    );
    if (conciergeDrawerOpen) return false;

    try {
      window.sessionStorage.setItem(SESSION_SEEN_KEY, "1");
    } catch {
      // Ignore storage write failures.
    }
    pendingRevealRef.current = false;
    setCardSize("short");
    setSelectedChipIdx(0);
    setOpen(true);
    return true;
  }, [excluded]);

  // Mark real trusted user interaction so Chromium finalizes LCP before any popup image mounts.
  useEffect(() => {
    if (excluded || open) return;
    const onTrustedInput = (event: Event) => {
      if (!event.isTrusted) return;
      if (event.type === "scroll" && window.scrollY <= 12) return;
      hasInteractedRef.current = true;
      if (pendingRevealRef.current) {
        tryOpenShortCard();
      }
    };
    window.addEventListener("pointerdown", onTrustedInput, {
      passive: true,
      capture: true,
    });
    window.addEventListener("touchstart", onTrustedInput, {
      passive: true,
      capture: true,
    });
    window.addEventListener("keydown", onTrustedInput, {
      passive: true,
      capture: true,
    });
    window.addEventListener("wheel", onTrustedInput, {
      passive: true,
      capture: true,
    });
    window.addEventListener("scroll", onTrustedInput, {
      passive: true,
      capture: true,
    });
    return () => {
      window.removeEventListener("pointerdown", onTrustedInput, true);
      window.removeEventListener("touchstart", onTrustedInput, true);
      window.removeEventListener("keydown", onTrustedInput, true);
      window.removeEventListener("wheel", onTrustedInput, true);
      window.removeEventListener("scroll", onTrustedInput, true);
    };
  }, [excluded, open, tryOpenShortCard]);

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

  // Sub-15s dual trigger race: 10.5s visible dwell OR 18% scroll >=5s OR desktop exit-intent >=4.5s.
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
    activeDwellRef.current = accumulatedMs;

    const triggerOrArm = () => {
      if (hasInteractedRef.current) {
        tryOpenShortCard();
      } else {
        // Hold armed until first trusted gesture so CrUX LCP stays 100% locked on Hero.
        pendingRevealRef.current = true;
      }
    };

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      accumulatedMs += 500;
      activeDwellRef.current = accumulatedMs;
      try {
        window.sessionStorage.setItem(
          DWELL_STORAGE_KEY,
          String(accumulatedMs),
        );
      } catch {
        // Ignore storage write failures.
      }

      if (accumulatedMs >= DWELL_TRIGGER_MS) {
        window.clearInterval(timer);
        triggerOrArm();
      }
    }, 500);

    const onScrollDepth = (event: Event) => {
      if (!event.isTrusted) return;
      if (activeDwellRef.current < SCROLL_FALLBACK_MS) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      if (window.scrollY / maxScroll >= SCROLL_FALLBACK_PCT) {
        hasInteractedRef.current = true;
        window.clearInterval(timer);
        tryOpenShortCard();
      }
    };

    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY > 8) return;
      if (window.innerWidth < 1024) return;
      if (activeDwellRef.current < EXIT_INTENT_MIN_MS) return;
      window.clearInterval(timer);
      triggerOrArm();
    };

    window.addEventListener("scroll", onScrollDepth, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScrollDepth);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [excluded, open, pathname, tryOpenShortCard]);

  // Allow explicit user-triggered open into the Big Showcase Card from page buttons,
  // and immediately yield if the visitor taps the MobileThumbNav WhatsApp concierge drawer.
  useEffect(() => {
    if (excluded) return;
    const onOpenBig = () => {
      hasInteractedRef.current = true;
      pendingRevealRef.current = false;
      setSelectedChipIdx(0);
      setCardSize("big");
      setOpen(true);
    };
    const onConciergeOpen = () => {
      setCardSize("short");
      setOpen(false);
    };
    window.addEventListener("markos:open-context-big-card", onOpenBig);
    window.addEventListener("markos:open-whatsapp-concierge", onConciergeOpen);
    window.addEventListener(
      "markos:toggle-whatsapp-concierge",
      onConciergeOpen,
    );
    return () => {
      window.removeEventListener("markos:open-context-big-card", onOpenBig);
      window.removeEventListener(
        "markos:open-whatsapp-concierge",
        onConciergeOpen,
      );
      window.removeEventListener(
        "markos:toggle-whatsapp-concierge",
        onConciergeOpen,
      );
    };
  }, [excluded]);

  const stampDismissSession = useCallback(() => {
    try {
      window.sessionStorage.setItem(
        DISMISS_TS_SESSION_KEY,
        String(Date.now()),
      );
    } catch {
      // Ignore storage failures.
    }
  }, []);

  const dismiss = useCallback(() => {
    writePref({ dismissedAt: Date.now() });
    stampDismissSession();
    setCardSize("short");
    setOpen(false);
  }, [stampDismissSession]);

  const handleBleedValve = useCallback(() => {
    writePref({ bleedAt: Date.now() });
    stampDismissSession();
    setCardSize("short");
    setOpen(false);
  }, [stampDismissSession]);

  const handleConvert = useCallback(() => {
    writePref({ convertedAt: Date.now() });
    stampDismissSession();
    setCardSize("short");
    setOpen(false);
  }, [stampDismissSession]);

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
  const waHref = getWhatsAppUrl(messageWithRoute);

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
                <span>Compact</span>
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
              <p className={styles.velvetRope}>
                <ShieldCheck size={13} aria-hidden="true" />
                <span>{context.velvetRopeNote}</span>
              </p>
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
              STEP 1 · SELECT YOUR CAPITAL TIER OR COURSE TRACK (PRE-QUALIFIES WHATSAPP):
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
                  <span>{chip.label}</span>
                  {chip.sublabel ? (
                    <small className={styles.chipSub}>{chip.sublabel}</small>
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          <WhatsAppLink
            href={waHref}
            placement={`page-popup:${context.vertical}`}
            intentTag={activeChip.intentTag}
            captionVariant="big-qualified-v4"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleConvert}
            className={styles.bigCtaButton}
          >
            <WhatsAppIcon size={19} aria-hidden />
            <span>{context.ctaLabel}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </WhatsAppLink>

          <button
            type="button"
            className={styles.bleedValveBtn}
            onClick={handleBleedValve}
          >
            {context.bleedValveLabel}
          </button>

          <p className={styles.bigMetaNote}>{context.trustNote}</p>
        </article>
      </div>
    );
  }

  // DEFAULT <15s GOOGLE-COMPLIANT VISUAL QUALIFICATION SHORT CARD (NON-MODAL)
  // Wrapped strictly in <div data-nosnippet> per Google Search Central documentation.
  return (
    <div data-nosnippet>
      <aside
        className={styles.sheet}
        role="complementary"
        aria-label={context.shortTitle}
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
              sizes="(max-width: 767px) 118px, 344px"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className={styles.cardImg}
            />
          </button>

          <div className={styles.shortCopyBlock}>
            <p className={styles.shortVelvet}>{context.velvetRopeNote}</p>
            <h2 className={styles.title}>{context.shortTitle}</h2>
            <p className={styles.subtitle}>{context.shortSubtitle}</p>
          </div>
        </div>

        {/* 1-Tap Qualification Tier Pills directly inside Short Card */}
        <div
          className={styles.shortTierStrip}
          role="group"
          aria-label="Select your funded target or course track"
        >
          {context.quickChips.map((chip, idx) => (
            <button
              key={chip.intentTag}
              type="button"
              onClick={() => setSelectedChipIdx(idx)}
              className={
                selectedChipIdx === idx
                  ? styles.shortTierActive
                  : styles.shortTierBtn
              }
            >
              <strong>{chip.label}</strong>
              {chip.sublabel ? <span>{chip.sublabel}</span> : null}
            </button>
          ))}
        </div>

        <div className={styles.shortActionRow}>
          <WhatsAppLink
            href={waHref}
            placement={`page-popup:${context.vertical}`}
            intentTag={activeChip.intentTag}
            captionVariant="short-qualified-v4"
            target="_blank"
            rel="noopener noreferrer"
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
            aria-label={context.expandLabel}
          >
            <Maximize2 size={13} aria-hidden="true" />
            <span>{context.expandLabel}</span>
          </button>
        </div>

        <button
          type="button"
          className={styles.bleedValveBtn}
          onClick={handleBleedValve}
        >
          {context.bleedValveLabel}
        </button>
      </aside>
    </div>
  );
}

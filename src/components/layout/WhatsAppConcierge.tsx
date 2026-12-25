"use client";

import { ArrowUpRight, MessageSquare, Send, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { initializePostHog } from "@/lib/analytics/posthog";
import {
  COOKIE_KEYS,
  getCookie,
  inferTopicFromPath,
  recordVisitorSession,
  setCookie,
  topicToSyntheticPath,
} from "@/lib/cookies";
import {
  getDeskCaptionBucket,
  recordDeskHandoff,
  type DeskCaptionBucket,
} from "@/lib/desk-handoff";
import { resolveFloatingCaption } from "@/lib/whatsapp-captions";
import { getConciergeContext } from "@/lib/whatsapp-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import {
  COOKIE_BANNER_VISIBILITY_EVENT,
  COOKIE_CONSENT_EVENT,
} from "./CookieConsentBanner";
import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./whatsapp-concierge.module.css";

export const OPEN_CONCIERGE_EVENT = "markos:open-whatsapp-concierge";
export const TOGGLE_CONCIERGE_EVENT = "markos:toggle-whatsapp-concierge";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/join/checkout"];
// Deferred well past CourseAccessSheet's 10.5s visual poster window so two popups never race.
const POP_DELAY_MS = 60000;
const POP_SCROLL_DEPTH = 0.65;

function trackConcierge(event: string, props: Record<string, unknown> = {}) {
  if (
    !process.env.NEXT_PUBLIC_POSTHOG_KEY ||
    !process.env.NEXT_PUBLIC_POSTHOG_HOST
  ) {
    return;
  }
  try {
    initializePostHog().capture(event, {
      page_path: window.location.pathname,
      ...props,
    });
  } catch {
    // Analytics must never interrupt the WhatsApp journey.
  }
}

export function openWhatsAppConcierge() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_CONCIERGE_EVENT));
  }
}

export function toggleWhatsAppConcierge() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOGGLE_CONCIERGE_EVENT));
  }
}

export function WhatsAppConcierge() {
  const pathname = usePathname() ?? "/";
  const [mode, setMode] = useState<"closed" | "pop" | "drawer">("closed");
  const [heading, setHeading] = useState("");
  const [customText, setCustomText] = useState("");
  const [visits, setVisits] = useState(1);
  const [savedTopic, setSavedTopic] = useState<string | null>(null);
  const [cookieBannerOpen, setCookieBannerOpen] = useState(false);
  const [courseBriefOpen, setCourseBriefOpen] = useState(false);
  const [deskCardOpen, setDeskCardOpen] = useState(false);
  const [captionBucket, setCaptionBucket] = useState<DeskCaptionBucket>("A");
  const [hintReady, setHintReady] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setCaptionBucket(getDeskCaptionBucket("wa-caption-v1"));
      try {
        if (window.sessionStorage.getItem("markos_wa_hint_closed") === "1") {
          setHintDismissed(true);
        }
      } catch {
        // Ignore storage failures in private browsers.
      }
    });
    const timer = window.setTimeout(() => {
      let alreadyClosed = false;
      try {
        alreadyClosed =
          window.sessionStorage.getItem("markos_wa_hint_closed") === "1";
      } catch {
        // Ignore storage failures in private browsers.
      }
      if (!alreadyClosed) {
        setHintReady(true);
      }
    }, 4500);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, []);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );
  // Article routes are owned by our DSA-triggered EditorialDeskCard to prevent duplicate popups.
  const isArticleRoute =
    pathname.startsWith("/insights/") && pathname.length > "/insights/".length;

  useEffect(() => {
    const syncBanner = () =>
      setCookieBannerOpen(
        document.documentElement.dataset.cookieBannerOpen === "true",
      );
    syncBanner();
    const onBannerVisibility = (event: Event) => {
      const detail = (event as CustomEvent<{ visible?: boolean }>).detail;
      setCookieBannerOpen(Boolean(detail?.visible));
    };
    window.addEventListener(COOKIE_BANNER_VISIBILITY_EVENT, onBannerVisibility);
    return () => {
      window.removeEventListener(
        COOKIE_BANNER_VISIBILITY_EVENT,
        onBannerVisibility,
      );
    };
  }, []);

  // Sync cookie state and record session/topic context cleanly.
  useEffect(() => {
    if (excluded) return;
    const syncCookies = () => {
      const session = recordVisitorSession(pathname);
      setVisits(session.visits);
      setSavedTopic(session.lastTopic);
    };
    syncCookies();
    const raf = window.requestAnimationFrame(() => {
      const h1 = (
        document.querySelector<HTMLElement>("main h1")?.innerText ?? ""
      )
        .replace(/\s+/g, " ")
        .trim();
      setHeading(h1);
    });
    window.addEventListener(COOKIE_CONSENT_EVENT, syncCookies);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener(COOKIE_CONSENT_EVENT, syncCookies);
    };
  }, [pathname, excluded]);

  // Listen for open/toggle triggers from MobileThumbNav or inline custom-question button.
  useEffect(() => {
    const handleOpen = () => {
      setMode("drawer");
      trackConcierge("whatsapp_concierge_opened", { trigger: "external" });
    };
    const handleToggle = () => {
      setMode((prev) => {
        const next = prev === "drawer" ? "closed" : "drawer";
        if (next === "drawer") {
          trackConcierge("whatsapp_concierge_opened", { trigger: "toggle" });
        }
        return next;
      });
    };
    const handleCourseBriefOpen = () => {
      setCourseBriefOpen(true);
      setMode((prev) => (prev === "pop" ? "closed" : prev));
    };
    const handleCourseBriefClose = () => {
      setCourseBriefOpen(false);
    };
    const handleDeskCardOpen = () => {
      setDeskCardOpen(true);
    };
    const handleDeskCardClose = () => {
      setDeskCardOpen(false);
    };
    window.addEventListener(OPEN_CONCIERGE_EVENT, handleOpen);
    window.addEventListener(TOGGLE_CONCIERGE_EVENT, handleToggle);
    window.addEventListener("markos:course-brief-open", handleCourseBriefOpen);
    window.addEventListener(
      "markos:course-brief-close",
      handleCourseBriefClose,
    );
    window.addEventListener("markos:desk-card-open", handleDeskCardOpen);
    window.addEventListener("markos:desk-card-close", handleDeskCardClose);
    return () => {
      window.removeEventListener(OPEN_CONCIERGE_EVENT, handleOpen);
      window.removeEventListener(TOGGLE_CONCIERGE_EVENT, handleToggle);
      window.removeEventListener(
        "markos:course-brief-open",
        handleCourseBriefOpen,
      );
      window.removeEventListener(
        "markos:course-brief-close",
        handleCourseBriefClose,
      );
      window.removeEventListener("markos:desk-card-open", handleDeskCardOpen);
      window.removeEventListener("markos:desk-card-close", handleDeskCardClose);
    };
  }, []);

  // Reset desk-card yield flag when switching routes
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setDeskCardOpen(false));
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  // Gentle, cookie-capped pop on non-article landing pages only (article pages use DSA EditorialDeskCard).
  useEffect(() => {
    if (excluded || isArticleRoute || mode !== "closed" || cookieBannerOpen) {
      return;
    }
    if (typeof navigator !== "undefined" && navigator.webdriver) return;
    if (
      getCookie(COOKIE_KEYS.waDismissed) ||
      getCookie(COOKIE_KEYS.waConverted)
    ) {
      return;
    }

    let fired = false;
    const triggerPop = (source: string) => {
      if (fired) return;
      if (document.documentElement.dataset.courseBriefOpen === "true") return;
      if (
        getCookie(COOKIE_KEYS.waDismissed) ||
        getCookie(COOKIE_KEYS.waConverted)
      ) {
        return;
      }
      fired = true;
      cleanup();
      setMode("pop");
      trackConcierge("whatsapp_pop_shown", { source, visits });
    };

    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      if (window.scrollY > 420 && window.scrollY / max >= POP_SCROLL_DEPTH) {
        triggerPop("scroll");
      }
    };

    const timer = window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        triggerPop("engaged_time");
      }
    }, POP_DELAY_MS);

    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [excluded, isArticleRoute, mode, pathname, cookieBannerOpen, visits]);

  const dismissPop = useCallback(() => {
    setCookie(COOKIE_KEYS.waDismissed, "1", 3);
    setMode("closed");
    trackConcierge("whatsapp_pop_dismissed");
  }, []);

  const markConverted = useCallback(() => {
    setCookie(COOKIE_KEYS.waConverted, "1", 30);
    setMode("closed");
  }, []);

  // Close drawer smoothly on Escape or outside click without blocking scroll.
  useEffect(() => {
    if (mode === "closed") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mode === "pop") dismissPop();
        else setMode("closed");
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        mode === "drawer" &&
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setMode("closed");
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [mode, dismissPop]);

  // Never override an active article's topic with a stale cookie from a prior visit.
  const effectivePath = useMemo(() => {
    if (isArticleRoute) return pathname;
    if (inferTopicFromPath(pathname)) return pathname;
    if (savedTopic) return topicToSyntheticPath(savedTopic);
    return pathname;
  }, [isArticleRoute, pathname, savedTopic]);

  const context = useMemo(
    () => getConciergeContext(effectivePath, heading),
    [effectivePath, heading],
  );

  const floatingCaption = useMemo(
    () => resolveFloatingCaption(pathname, captionBucket),
    [pathname, captionBucket],
  );

  const dismissHint = () => {
    setHintDismissed(true);
    try {
      window.sessionStorage.setItem("markos_wa_hint_closed", "1");
    } catch {
      // Ignore storage errors.
    }
  };

  const handleCustomSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = customText.trim();
    const pageTag =
      heading && pathname !== "/" ? ` (Page: "${heading.slice(0, 72)}")` : "";
    const message = cleaned
      ? `Hi MARKOS, ${cleaned}${pageTag} [Ref: CUSTOM-${floatingCaption.cluster.toUpperCase()}]`
      : `${context.defaultMessage} [Ref: ${floatingCaption.refCode}]`;
    const url = getWhatsAppUrl(message);
    recordDeskHandoff({
      placement: `concierge-custom:${pathname}`,
      intentTag: cleaned ? "custom-question" : "default-send",
      captionVariant: floatingCaption.refCode,
    });
    trackConcierge("whatsapp_concierge_custom_send", {
      has_custom_text: Boolean(cleaned),
    });
    markConverted();
    window.open(url, "_blank", "noopener,noreferrer");
    setCustomText("");
  };

  if (excluded) return null;

  const isReturning = visits >= 2;
  const popHeadline = isReturning
    ? "Welcome back to MARKOS"
    : context.whisper;

  return (
    <div
      ref={panelRef}
      className={styles.root}
      data-nosnippet
      data-open={mode !== "closed" || undefined}
      data-concierge-mode={mode}
      data-article-route={isArticleRoute || undefined}
      data-yield-launcher={
        (courseBriefOpen || (isArticleRoute && deskCardOpen)) || undefined
      }
    >
      {mode === "pop" ? (
        <section
          className={styles.popCard}
          role="dialog"
          aria-modal="false"
          aria-labelledby="markos-wa-pop-title"
          data-lenis-prevent
        >
          <span className={styles.sheetHandle} aria-hidden />
          <div className={styles.popHeader}>
            <span className={styles.eyebrow}>
              <span className={styles.liveDotPulse} aria-hidden />
              MARKOS DESK · ONLINE NOW
            </span>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={dismissPop}
              aria-label="Close WhatsApp invitation"
            >
              <X size={15} strokeWidth={2.2} aria-hidden />
            </button>
          </div>

          <h2 id="markos-wa-pop-title" className={styles.popTitle}>
            {popHeadline}
          </h2>
          <p className={styles.popSub}>
            {context.subcopy ??
              "$10K-$100K broker/rule check & paid live course desk (no free accounts or signals)."}
          </p>

          <div className={styles.popChips}>
            {context.questions.slice(0, 2).map((item, idx) => (
              <WhatsAppLink
                key={item.label}
                className={styles.questionChip}
                href={getWhatsAppUrl(`${item.message} [Ref: POP-${idx + 1}-${floatingCaption.bucket}]`)}
                placement={`wa-pop-chip-${idx + 1}:${pathname}`}
                intentTag={floatingCaption.cluster}
                captionVariant={`POP-${floatingCaption.cluster}-${floatingCaption.bucket}`}
                target="_blank"
                rel="noreferrer"
                onClick={markConverted}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} className={styles.chipArrow} aria-hidden />
              </WhatsAppLink>
            ))}
          </div>

          <div className={styles.popActions}>
            <WhatsAppLink
              className={styles.popPrimaryBtn}
              href={getWhatsAppUrl(`${context.defaultMessage} [Ref: POP-MAIN-${floatingCaption.bucket}]`)}
              placement={`wa-pop-primary:${pathname}`}
              intentTag={floatingCaption.cluster}
              captionVariant={`POP-MAIN-${floatingCaption.bucket}`}
              target="_blank"
              rel="noreferrer"
              onClick={markConverted}
            >
              <WhatsAppIcon size={17} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={15} aria-hidden />
            </WhatsAppLink>
            <button
              type="button"
              className={styles.popMoreBtn}
              onClick={() => setMode("drawer")}
            >
              <MessageSquare size={13} aria-hidden />
              <span>Type your own question</span>
            </button>
          </div>
        </section>
      ) : null}

      {mode === "drawer" ? (
        <section
          className={styles.drawer}
          role="dialog"
          aria-modal="false"
          aria-labelledby="markos-concierge-title"
          data-lenis-prevent
        >
          <span className={styles.sheetHandle} aria-hidden />
          <header className={styles.drawerHeader}>
            <div className={styles.drawerTitleGroup}>
              <span className={styles.eyebrow}>
                <span className={styles.liveDotPulse} aria-hidden />
                RAHUL &amp; LINU · MARKOS DESK · REPLIES ~5 MIN
              </span>
              <h2 id="markos-concierge-title" className={styles.drawerTitle}>
                Get your 60s rule check or 12 Free Modules
              </h2>
              <p className={styles.drawerSub}>
                Tap a ready message below or type your own. Opens WhatsApp
                directly with a real mentor (no bots, no sales calls).
              </p>
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setMode("closed")}
              aria-label="Close WhatsApp quick questions"
            >
              <X size={16} strokeWidth={2.2} aria-hidden />
            </button>
          </header>

          <div className={styles.questionList}>
            {context.questions.map((item, idx) => (
              <WhatsAppLink
                key={item.label}
                className={styles.questionChip}
                href={getWhatsAppUrl(item.message)}
                placement={`concierge-chip-${idx + 1}:${pathname}`}
                target="_blank"
                rel="noreferrer"
                onClick={markConverted}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} className={styles.chipArrow} aria-hidden />
              </WhatsAppLink>
            ))}
          </div>

          <form className={styles.inputRow} onSubmit={handleCustomSubmit}>
            <label className={styles.srOnly} htmlFor="markos-wa-input">
              Type your trading question for WhatsApp
            </label>
            <input
              id="markos-wa-input"
              type="text"
              className={styles.input}
              placeholder={context.placeholder}
              value={customText}
              onChange={(event) => setCustomText(event.target.value)}
              maxLength={240}
              autoComplete="off"
            />
            <button
              type="submit"
              className={styles.sendBtn}
              aria-label="Send question on WhatsApp"
            >
              <Send size={14} strokeWidth={2.2} aria-hidden />
              <span>Chat</span>
            </button>
          </form>

          <p className={styles.trustFoot}>
            Real mentors · English &amp; Malayalam · Zero paid signals · +91 91875 87488
          </p>
        </section>
      ) : null}

      <div className={styles.launcherRow}>
        {mode === "closed" &&
        !cookieBannerOpen &&
        !courseBriefOpen &&
        hintReady &&
        !hintDismissed &&
        floatingCaption.pillText ? (
          <div className={styles.launcherHint}>
            <WhatsAppLink
              className={styles.launcherHintLink}
              href={getWhatsAppUrl(floatingCaption.prefillMessage)}
              placement={`floating-caption-pill:${pathname}`}
              intentTag={floatingCaption.cluster}
              captionVariant={floatingCaption.refCode}
              target="_blank"
              rel="noreferrer"
              onClick={markConverted}
            >
              <span>{floatingCaption.pillText}</span>
              <ArrowUpRight size={13} aria-hidden />
            </WhatsAppLink>
            <button
              type="button"
              className={styles.launcherHintClose}
              onClick={dismissHint}
              aria-label="Dismiss caption"
            >
              <X size={12} strokeWidth={2.3} aria-hidden />
            </button>
          </div>
        ) : null}

        <button
          type="button"
          className={styles.pill}
          aria-expanded={mode !== "closed"}
          aria-label={
            mode !== "closed"
              ? "Close MARKOS WhatsApp assistant"
              : "Ask MARKOS trading desk on WhatsApp"
          }
          onClick={() => {
            setMode((prev) => {
              const next = prev === "drawer" ? "closed" : "drawer";
              if (next === "drawer") {
                trackConcierge("whatsapp_concierge_opened", {
                  trigger: "pill",
                });
              }
              return next;
            });
          }}
        >
          <span className={styles.pillDot} aria-hidden />
          <WhatsAppIcon size={18} />
          <span className={styles.pillLabel}>
            {mode === "drawer" ? "Close" : "WhatsApp Desk (~5m)"}
          </span>
        </button>
      </div>
    </div>
  );
}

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
import { getConciergeContext } from "@/lib/whatsapp-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import { COOKIE_CONSENT_EVENT } from "./CookieConsentBanner";
import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./whatsapp-concierge.module.css";

export const OPEN_CONCIERGE_EVENT = "markos:open-whatsapp-concierge";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/join/checkout"];
const POP_DELAY_MS = 9000;
const POP_SCROLL_DEPTH = 0.28;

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

export function WhatsAppConcierge() {
  const pathname = usePathname() ?? "/";
  const [mode, setMode] = useState<"closed" | "pop" | "drawer">("closed");
  const [heading, setHeading] = useState("");
  const [customText, setCustomText] = useState("");
  const [visits, setVisits] = useState(1);
  const [savedTopic, setSavedTopic] = useState<string | null>(null);
  const [consentSet, setConsentSet] = useState(true);
  const panelRef = useRef<HTMLDivElement>(null);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  // Sync cookie state and record session/topic context cleanly.
  useEffect(() => {
    if (excluded) return;
    const syncCookies = () => {
      const hasConsent = Boolean(getCookie(COOKIE_KEYS.consent));
      setConsentSet(hasConsent);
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

  // Listen for open triggers from MobileThumbNav or inline article triggers.
  useEffect(() => {
    const handleOpen = () => {
      setMode("drawer");
      trackConcierge("whatsapp_concierge_opened", { trigger: "external" });
    };
    window.addEventListener(OPEN_CONCIERGE_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONCIERGE_EVENT, handleOpen);
  }, []);

  // Gentle, cookie-capped WhatsApp Pop Card after genuine engagement.
  // Waits cleanly on mobile if cookie banner is visible so the two never overlap.
  useEffect(() => {
    if (excluded || mode !== "closed") return;
    if (typeof navigator !== "undefined" && navigator.webdriver) return;
    if (
      getCookie(COOKIE_KEYS.waDismissed) ||
      getCookie(COOKIE_KEYS.waConverted)
    ) {
      return;
    }

    // Never hard-block first-time mobile readers behind cookie consent.
    // On mobile engagement (scroll/time), let the gentle WhatsApp prompt surface.
    void consentSet;

    let fired = false;
    const triggerPop = (source: string) => {
      if (fired) return;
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
  }, [excluded, mode, pathname, consentSet, visits]);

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

  // If visitor is on homepage/join, honor their cookie-remembered trading topic!
  const effectivePath = useMemo(() => {
    if (inferTopicFromPath(pathname)) return pathname;
    if (savedTopic) return topicToSyntheticPath(savedTopic);
    return pathname;
  }, [pathname, savedTopic]);

  const context = useMemo(
    () => getConciergeContext(effectivePath, heading),
    [effectivePath, heading],
  );

  const handleCustomSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = customText.trim();
    const pageTag =
      heading && pathname !== "/" ? ` (Page: "${heading.slice(0, 72)}")` : "";
    const message = cleaned
      ? `Hi MARKOS, ${cleaned}${pageTag}`
      : context.defaultMessage;
    const url = getWhatsAppUrl(message);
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
      data-open={mode !== "closed" || undefined}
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
            Free rule check or live desk timing in English or Malayalam.
          </p>

          <div className={styles.popChips}>
            {context.questions.slice(0, 2).map((item, idx) => (
              <WhatsAppLink
                key={item.label}
                className={styles.questionChip}
                href={getWhatsAppUrl(item.message)}
                placement={`wa-pop-chip-${idx + 1}:${pathname}`}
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
              href={getWhatsAppUrl(context.defaultMessage)}
              placement={`wa-pop-primary:${pathname}`}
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
                {context.eyebrow}
              </span>
              <h2 id="markos-concierge-title" className={styles.drawerTitle}>
                Ask our trading desk on WhatsApp
              </h2>
              <p className={styles.drawerSub}>
                Pick a question or type yours. Opens directly in WhatsApp with a
                real mentor.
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
            Free guidance · No spam or paid signal groups · +91 91875 87488
          </p>
        </section>
      ) : null}

      <div className={styles.launcherRow}>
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
            {mode === "drawer" ? "Close" : "Ask on WhatsApp"}
          </span>
        </button>
      </div>
    </div>
  );
}

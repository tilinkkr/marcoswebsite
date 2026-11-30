"use client";

import { ArrowUpRight, Send, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { initializePostHog } from "@/lib/analytics/posthog";
import { getConciergeContext } from "@/lib/whatsapp-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./whatsapp-concierge.module.css";

export const OPEN_CONCIERGE_EVENT = "markos:open-whatsapp-concierge";

const EXCLUDED_PREFIXES = ["/admin", "/api"];
const WHISPER_SESSION_KEY = "markos-wa-whisper-dismissed";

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
  const [open, setOpen] = useState(false);
  const [whisperVisible, setWhisperVisible] = useState(false);
  const [whisperDismissed, setWhisperDismissed] = useState(false);
  const [heading, setHeading] = useState("");
  const [customText, setCustomText] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  // Read current page H1 gently after navigation so every question is contextual.
  useEffect(() => {
    if (excluded) return;
    const raf = window.requestAnimationFrame(() => {
      const h1 = (document.querySelector<HTMLElement>("main h1")?.innerText ?? "")
        .replace(/\s+/g, " ")
        .trim();
      setHeading(h1);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname, excluded]);

  // Listen for open triggers from MobileThumbNav or inline article triggers.
  useEffect(() => {
    const handleOpen = () => {
      setOpen(true);
      setWhisperVisible(false);
      trackConcierge("whatsapp_concierge_opened", { trigger: "external" });
    };
    window.addEventListener(OPEN_CONCIERGE_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONCIERGE_EVENT, handleOpen);
  }, []);

  // Show a tiny, non-blocking 1-line whisper chip on desktop only after genuine reading scroll.
  useEffect(() => {
    if (excluded || open || whisperDismissed) return;
    try {
      if (window.sessionStorage.getItem(WHISPER_SESSION_KEY)) {
        return;
      }
    } catch {
      // ignore storage failures
    }

    const onScroll = () => {
      if (window.innerWidth < 768) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = window.scrollY / max;
      if (window.scrollY > 560 && progress >= 0.35) {
        setWhisperVisible(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [excluded, open, whisperDismissed, pathname]);

  const dismissWhisper = useCallback(() => {
    setWhisperVisible(false);
    setWhisperDismissed(true);
    try {
      window.sessionStorage.setItem(WHISPER_SESSION_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  // Close drawer smoothly on Escape or outside click without trapping scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  const context = useMemo(
    () => getConciergeContext(pathname, heading),
    [pathname, heading],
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
    window.open(url, "_blank", "noopener,noreferrer");
    setCustomText("");
    setOpen(false);
  };

  if (excluded) return null;

  return (
    <div ref={panelRef} className={styles.root} data-open={open || undefined}>
      {open ? (
        <section
          className={styles.drawer}
          role="dialog"
          aria-modal="false"
          aria-labelledby="markos-concierge-title"
          data-lenis-prevent
        >
          <header className={styles.drawerHeader}>
            <div className={styles.drawerTitleGroup}>
              <span className={styles.eyebrow}>
                <span className={styles.liveDot} aria-hidden />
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
              onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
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
              ref={inputRef}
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
        {!open && whisperVisible && !whisperDismissed ? (
          <div className={styles.whisper} role="status">
            <button
              type="button"
              className={styles.whisperText}
              onClick={() => {
                setWhisperVisible(false);
                setOpen(true);
                trackConcierge("whatsapp_whisper_clicked");
              }}
            >
              {context.whisper}
            </button>
            <button
              type="button"
              className={styles.whisperClose}
              onClick={dismissWhisper}
              aria-label="Dismiss tip"
            >
              <X size={12} strokeWidth={2.2} aria-hidden />
            </button>
          </div>
        ) : null}

        <button
          type="button"
          className={styles.pill}
          aria-expanded={open}
          aria-label={
            open
              ? "Close MARKOS WhatsApp assistant"
              : "Ask MARKOS trading desk on WhatsApp"
          }
          onClick={() => {
            setOpen((prev) => {
              const next = !prev;
              if (next) {
                setWhisperVisible(false);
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
            {open ? "Close" : "Ask a Trader"}
          </span>
        </button>
      </div>
    </div>
  );
}

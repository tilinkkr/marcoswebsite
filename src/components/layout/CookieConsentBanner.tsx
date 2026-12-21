"use client";

import { Cookie, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  COOKIE_KEYS,
  type CookieConsentValue,
  deleteCookie,
  getCookie,
  recordVisitorSession,
  setCookie,
} from "@/lib/cookies";

import styles from "./cookie-consent-banner.module.css";

export const COOKIE_CONSENT_EVENT = "markos:cookie-consent-updated";
export const COOKIE_BANNER_VISIBILITY_EVENT = "markos:cookie-banner-visibility";
const EXCLUDED_PREFIXES = ["/admin", "/api"];

export function CookieConsentBanner() {
  const pathname = usePathname() ?? "/";
  const [visible, setVisible] = useState(false);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    const isShown = !excluded && visible;
    document.documentElement.dataset.cookieBannerOpen = isShown
      ? "true"
      : "false";
    window.dispatchEvent(
      new CustomEvent(COOKIE_BANNER_VISIBILITY_EVENT, {
        detail: { visible: isShown },
      }),
    );
  }, [excluded, visible]);

  useEffect(() => {
    if (excluded) return;
    const existing = getCookie(COOKIE_KEYS.consent);
    if (existing) {
      recordVisitorSession(pathname);
      return;
    }
    const timer = window.setTimeout(() => {
      if (document.documentElement.dataset.courseBriefOpen === "true") return;
      setVisible(true);
    }, 1800);
    const hideBanner = () => setVisible(false);
    const onScroll = () => {
      if (window.innerWidth < 768 && window.scrollY > 360) {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("markos:open-whatsapp-concierge", hideBanner);
    window.addEventListener("markos:toggle-whatsapp-concierge", hideBanner);
    window.addEventListener("markos:desk-card-open", hideBanner);
    window.addEventListener("markos:course-brief-open", hideBanner);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("markos:open-whatsapp-concierge", hideBanner);
      window.removeEventListener("markos:toggle-whatsapp-concierge", hideBanner);
      window.removeEventListener("markos:desk-card-open", hideBanner);
      window.removeEventListener("markos:course-brief-open", hideBanner);
    };
  }, [excluded, pathname]);

  const saveChoice = (choice: CookieConsentValue) => {
    setCookie(COOKIE_KEYS.consent, choice, 180);
    if (choice === "all") {
      recordVisitorSession(pathname);
    } else {
      deleteCookie(COOKIE_KEYS.visits);
      deleteCookie(COOKIE_KEYS.lastTopic);
    }
    setVisible(false);
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_EVENT, { detail: choice }),
    );
  };

  if (excluded || !visible) return null;

  return (
    <aside
      className={styles.banner}
      role="region"
      aria-label="Cookie preferences"
      data-nosnippet
    >
      <div className={styles.top}>
        <span className={styles.badge}>
          <Cookie size={13} aria-hidden />
          COOKIES &amp; EXPERIENCE
        </span>
        <button
          type="button"
          className={styles.close}
          onClick={() => saveChoice("essential")}
          aria-label="Use essential cookies only"
        >
          <X size={13} aria-hidden />
        </button>
      </div>
      <p className={styles.copy}>
        We use cookies to remember your trading topic, keep navigation fast, and
        tailor WhatsApp mentor prompts.{" "}
        <Link href="/privacy" prefetch={false}>
          Privacy
        </Link>
      </p>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.accept}
          onClick={() => saveChoice("all")}
        >
          Accept Cookies
        </button>
        <button
          type="button"
          className={styles.essential}
          onClick={() => saveChoice("essential")}
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}

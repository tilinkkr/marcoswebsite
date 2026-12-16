"use client";

import { ArrowUpRight, ChevronDown, ChevronUp, PlayCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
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

const COURSE_MODULES = [
  {
    code: "MOD 01-03",
    title: "Broker, MT5 & TradingView",
    detail: "India/GCC rules, clean checkout & login setup",
  },
  {
    code: "MOD 04-06",
    title: "Liquidity, LVN & Entries",
    detail: "XAUUSD & major pairs high-probability setups",
  },
  {
    code: "MOD 07-09",
    title: "$5K-$100K Drawdown Math",
    detail: "0.5% risk sizing & 2-loss daily shield",
  },
  {
    code: "MOD 10-12",
    title: "Passing & First Payout",
    detail: "Consistency safety, Riseworks & tax checklist",
  },
] as const;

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
  if (
    pref.convertedAt &&
    nowMs - pref.convertedAt < CONVERT_COOLDOWN_MS
  ) {
    return true;
  }
  if (
    pref.dismissedAt &&
    nowMs - pref.dismissedAt < DISMISS_COOLDOWN_MS
  ) {
    return true;
  }
  return false;
}

function buildCourseWhatsAppMessage(pathname: string): string {
  const topicHint =
    pathname.startsWith("/insights/")
      ? ` (reading ${pathname.replace("/insights/", "").slice(0, 60)})`
      : "";
  return `Hi MARKOS Desk, please send me the Free 12-Video Module Course to pass a funded account step by step${topicHint}. Preferred language (English/Malayalam/Tamil/Telugu/Kannada/Hindi): ___`;
}

/**
 * First-party, ad-blocker-safe 30-second active-dwell editorial card offering
 * the Free 12-Video Module Funded Account Passing Course via WhatsApp.
 * - Lazy-mounted strictly after 30s active visible dwell (0ms LCP / 0 CLS).
 * - Non-modal, zero backdrop lock, <=22% viewport height on mobile above
 *   MobileThumbNav (compliant with Google's intrusive interstitial rules).
 */
export function CourseAccessSheet() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [syllabusExpanded, setSyllabusExpanded] = useState(false);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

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

  // Accumulate active visible site dwell time across SPA navigation; present at 30s.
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

      // Avoid clashing if user actively opened the WhatsApp drawer right now.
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
      setOpen(true);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [excluded, open, pathname]);

  const dismiss = useCallback(() => {
    writePref({ dismissedAt: Date.now() });
    setOpen(false);
  }, []);

  const handleConvert = useCallback(() => {
    writePref({ convertedAt: Date.now() });
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (excluded || !open) return null;

  const waHref = getWhatsAppUrl(buildCourseWhatsAppMessage(pathname));

  return (
    <aside
      className={styles.sheet}
      role="complementary"
      aria-label="Free 12-Video Funded Account Course"
      data-nosnippet
    >
      <div className={styles.accentBar} aria-hidden="true" />

      <div className={styles.headerRow}>
        <span className={styles.pill}>
          <span className={styles.liveDot} aria-hidden="true" />
          <PlayCircle size={13} aria-hidden="true" />
          FREE · 12 VIDEO MODULES
        </span>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={dismiss}
          aria-label="Dismiss free course card"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <h2 className={styles.title}>
        Pass Your Funded Account Step-by-Step in Days
      </h2>
      <p className={styles.subtitle}>
        Get our free 12-video desk syllabus on WhatsApp: MT5/TradingView setup,
        0.5% risk sizing, LVN entries &amp; payout rules.
      </p>

      {/* Mobile-only compact expand button so mobile card stays <=22% viewport height by default */}
      <button
        type="button"
        className={styles.mobileSyllabusToggle}
        aria-expanded={syllabusExpanded}
        onClick={() => setSyllabusExpanded((prev) => !prev)}
      >
        <span>
          {syllabusExpanded ? "Hide 12-module outline" : "Preview 12 video modules"}
        </span>
        {syllabusExpanded ? (
          <ChevronUp size={14} aria-hidden="true" />
        ) : (
          <ChevronDown size={14} aria-hidden="true" />
        )}
      </button>

      <div
        className={`${styles.moduleGrid} ${
          syllabusExpanded ? styles.moduleGridOpen : ""
        }`}
      >
        {COURSE_MODULES.map((mod) => (
          <div key={mod.code} className={styles.moduleItem}>
            <span className={styles.moduleCode}>{mod.code}</span>
            <strong className={styles.moduleTitle}>{mod.title}</strong>
            <span className={styles.moduleDetail}>{mod.detail}</span>
          </div>
        ))}
      </div>

      <WhatsAppLink
        href={waHref}
        placement="course-dwell-30s"
        intentTag="free-12-video-course"
        captionVariant="course-12-mod-v1"
        onClick={handleConvert}
        className={styles.ctaButton}
      >
        <WhatsAppIcon size={17} aria-hidden />
        <span>Get Free 12-Video Course on WhatsApp</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </WhatsAppLink>

      <p className={styles.metaNote}>
        Instant WhatsApp access · EN / ML / TA / TE / KN / HI desk support
      </p>
    </aside>
  );
}

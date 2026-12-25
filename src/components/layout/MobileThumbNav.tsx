"use client";

import { BookOpen, Compass, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

import { toggleWhatsAppConcierge } from "./WhatsAppConcierge";
import styles from "./mobile-thumb-nav.module.css";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/join/checkout"];
const UNREAD_SEEN_KEY = "markos_mobile_wa_badge_seen_v1";

export function MobileThumbNav() {
  const pathname = usePathname() ?? "/";
  const [badgeSeen, setBadgeSeen] = useState(true);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const seen = window.sessionStorage.getItem(UNREAD_SEEN_KEY) === "1";
        setBadgeSeen(seen);
      } catch {
        setBadgeSeen(false);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (excluded) return null;

  const isFreebiePage = pathname.startsWith(
    "/insights/free-funded-accounts-india",
  );
  const showUnreadCue = !badgeSeen && !isFreebiePage;

  const handleWhatsAppTap = () => {
    if (!badgeSeen) {
      setBadgeSeen(true);
      try {
        window.sessionStorage.setItem(UNREAD_SEEN_KEY, "1");
      } catch {
        // Ignore storage restrictions.
      }
    }
    toggleWhatsAppConcierge();
  };

  return (
    <nav
      className={styles.dock}
      data-visible="true"
      aria-label="Mobile quick navigation"
    >
      <Link
        href="/"
        className={styles.item}
        data-active={pathname === "/" || undefined}
      >
        <Home size={17} aria-hidden />
        <span>Home</span>
      </Link>
      <Link
        href="/insights"
        className={styles.item}
        data-active={pathname.startsWith("/insights") || undefined}
      >
        <BookOpen size={17} aria-hidden />
        <span>Guides</span>
      </Link>
      <Link
        href="/funded-account-guide"
        className={styles.item}
        data-active={
          pathname.startsWith("/funded-account-guide") ||
          pathname.startsWith("/get-funded") ||
          undefined
        }
      >
        <Compass size={17} aria-hidden />
        <span>Funded</span>
      </Link>
      <button
        type="button"
        className={styles.waBtn}
        onClick={handleWhatsAppTap}
        aria-label="Ask MARKOS trading desk on WhatsApp"
      >
        <span className={styles.waDot} aria-hidden />
        <WhatsAppIcon size={16} />
        <span>WhatsApp</span>
        {showUnreadCue ? (
          <span className={styles.unreadBadge} aria-hidden="true">
            1
          </span>
        ) : null}
      </button>
    </nav>
  );
}

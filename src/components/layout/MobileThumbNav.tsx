"use client";

import { BookOpen, Compass, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

import { openWhatsAppConcierge } from "./WhatsAppConcierge";
import styles from "./mobile-thumb-nav.module.css";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/join/checkout"];

export function MobileThumbNav() {
  const pathname = usePathname() ?? "/";

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (excluded) return null;

  return (
    <nav
      className={styles.dock}
      data-visible="true"
      aria-label="Mobile quick navigation"
    >
      <Link
        href="/"
        prefetch={false}
        className={styles.item}
        data-active={pathname === "/" || undefined}
      >
        <Home size={17} aria-hidden />
        <span>Home</span>
      </Link>
      <Link
        href="/insights"
        prefetch={false}
        className={styles.item}
        data-active={pathname.startsWith("/insights") || undefined}
      >
        <BookOpen size={17} aria-hidden />
        <span>Guides</span>
      </Link>
      <Link
        href="/funded-account-guide"
        prefetch={false}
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
        onClick={openWhatsAppConcierge}
        aria-label="Ask MARKOS trading desk on WhatsApp"
      >
        <span className={styles.waDot} aria-hidden />
        <WhatsAppIcon size={16} />
        <span>WhatsApp</span>
      </button>
    </nav>
  );
}

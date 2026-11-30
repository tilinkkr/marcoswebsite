"use client";

import { BookOpen, Compass, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

import { openWhatsAppConcierge } from "./WhatsAppConcierge";
import styles from "./mobile-thumb-nav.module.css";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/join/checkout"];

export function MobileThumbNav() {
  const pathname = usePathname() ?? "/";
  const [visible, setVisible] = useState(false);

  const excluded = EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  useEffect(() => {
    if (excluded) return;
    const onScroll = () => {
      // Keep the top viewport pure on the homepage; appear cleanly on scroll or interior pages.
      setVisible(pathname !== "/" || window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, excluded]);

  if (excluded) return null;

  return (
    <nav
      className={styles.dock}
      data-visible={visible || undefined}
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
        <WhatsAppIcon size={17} />
        <span>Ask Free</span>
      </button>
    </nav>
  );
}

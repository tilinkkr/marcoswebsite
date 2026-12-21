"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getConciergeContext } from "@/lib/whatsapp-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./site-header.module.css";

const primaryLinks = [
  ["SERVICES", "/services"],
  ["FUNDED ACCOUNT", "/funded-account-guide"],
  ["INSIGHTS", "/insights"],
  ["LIVE DESK", "/join"],
  ["COURSE", "/trading-education"],
] as const;

const hubLinks = [
  ["KERALA & MALAYALAM", "/kerala"],
  ["INDIA CITIES", "/india"],
  ["DUBAI & GCC", "/gcc"],
  ["UK, USA & ABROAD", "/abroad"],
] as const;

const moreLinks = [
  ["GET FUNDED", "/get-funded"],
  ["SOCIAL & VIDEOS", "/social"],
  ["TRADING COMMUNITY", "/trading-community"],
  ["INDICATORS", "/indicators"],
  ["OUR METHOD", "/method"],
  ["TEAM", "/team"],
  ["OUR STORY", "/story"],
  ["FAQ", "/faq"],
  ["CONTACT", "/contact"],
] as const;

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const isArticle =
    pathname.startsWith("/insights/") && pathname !== "/insights";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (isArticle) {
        const max =
          document.documentElement.scrollHeight - window.innerHeight || 1;
        setReadProgress(Math.min(100, Math.max(0, (y / max) * 100)));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isArticle]);

  // Close desktop hubs dropdown on outside click or route change.
  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        detailsRef.current?.open &&
        !detailsRef.current.contains(event.target as Node)
      ) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const context = getConciergeContext(pathname);
  const whatsappUrl = getWhatsAppUrl(context.defaultMessage);

  return (
    <header
      className={`${styles.header} ${scrolled || pathname !== "/" ? styles.headerScrolled : ""}`}
    >
      <Link className={styles.brand} href="/" aria-label="MARKOS home">
        <Image
          src="/images/brand/markos-logo.webp"
          alt="MARKOS"
          width={132}
          height={44}
          priority
          className={styles.brandLogo}
        />
      </Link>

      <nav className={styles.desktopNav} aria-label="Primary navigation">
        {primaryLinks.map(([label, href]) => {
          const active =
            pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={label}
              href={href}
              data-active={active || undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          );
        })}
        <details ref={detailsRef} className={styles.moreMenu}>
          <summary>
            <span>EXPLORE</span>
            <ChevronDown size={12} aria-hidden />
          </summary>
          <div className={styles.dropdownPanel}>
            <div className={styles.dropdownCol}>
              <span className={styles.dropdownHeading}>REGIONAL HUBS</span>
              {hubLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  prefetch={false}
                  onClick={() => {
                    if (detailsRef.current) detailsRef.current.open = false;
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className={styles.dropdownCol}>
              <span className={styles.dropdownHeading}>MARKOS DESK</span>
              {moreLinks.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  prefetch={false}
                  onClick={() => {
                    if (detailsRef.current) detailsRef.current.open = false;
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </details>
      </nav>

      <div className={styles.actions}>
        <Link
          className={styles.searchBtn}
          href="/insights#blog-search"
          aria-label="Search MARKOS blogs and guides"
          title="Search MARKOS guides"
          onClick={() => setOpen(false)}
        >
          <Search size={15} aria-hidden="true" />
        </Link>
        <WhatsAppLink
          className={styles.whatsapp}
          href={whatsappUrl}
          placement={`header:${pathname}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Ask MARKOS on WhatsApp"
        >
          <span className={styles.liveDot} aria-hidden />
          <WhatsAppIcon size={15} />
          <span>DESK WHATSAPP</span>
        </WhatsAppLink>
        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isArticle ? (
        <span
          className={styles.progressTrack}
          aria-hidden="true"
        >
          <span
            className={styles.progressFill}
            style={{ width: `${readProgress}%` }}
          />
        </span>
      ) : null}

      <nav
        id="mobile-menu"
        className={`${styles.mobilePanel} ${open ? styles.mobilePanelOpen : ""}`}
        aria-label="Mobile navigation"
      >
        <WhatsAppLink
          className={styles.mobileWhatsAppTop}
          href={whatsappUrl}
          placement={`header-mobile-menu:${pathname}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          <WhatsAppIcon size={18} />
          <span>$10K+ Funded &amp; Course Desk</span>
        </WhatsAppLink>

        <p>START HERE</p>
        <Link href="/" prefetch={false} onClick={() => setOpen(false)}>
          HOME
        </Link>
        {primaryLinks.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            prefetch={false}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}

        <div className={styles.mobileSubnav}>
          <span>REGIONAL HUBS &amp; MORE</span>
          {[...hubLinks, ...moreLinks].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              prefetch={false}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

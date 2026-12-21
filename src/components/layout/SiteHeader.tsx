"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { getConciergeContext } from "@/lib/whatsapp-context";

import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./site-header.module.css";

const primaryLinks = [
  ["SERVICES", "/services"],
  ["FUNDED ACCOUNT", "/funded-account-guide"],
  ["INSIGHTS", "/insights"],
  ["LIVE DESK", "/join"],
  ["COURSE", "/trading-education"],
] as const;

const mobileQuickLinks = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Funded", "/funded-account-guide"],
  ["Insights", "/insights"],
  ["Live Desk", "/join"],
  ["Course", "/trading-education"],
  ["Kerala", "/kerala"],
  ["GCC", "/gcc"],
  ["Contact", "/contact"],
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
  // Store the route where the drawer was opened so any navigation automatically closes it cleanly.
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const open = openedPath === pathname;
  const closeMenu = useCallback(() => setOpenedPath(null), []);
  const toggleMenu = useCallback(() => {
    setOpenedPath((prev) => (prev === pathname ? null : pathname));
  }, [pathname]);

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

  // Close desktop hubs dropdown on route change.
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

  // Support external open/toggle triggers and Escape key + body scroll lock when drawer is open.
  useEffect(() => {
    const onToggleEvent = () => {
      setOpenedPath((prev) => (prev === pathname ? null : pathname));
    };
    const onOpenEvent = () => setOpenedPath(pathname);
    window.addEventListener("markos:toggle-mobile-menu", onToggleEvent);
    window.addEventListener("markos:open-mobile-menu", onOpenEvent);
    return () => {
      window.removeEventListener("markos:toggle-mobile-menu", onToggleEvent);
      window.removeEventListener("markos:open-mobile-menu", onOpenEvent);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const context = getConciergeContext(pathname);
  const whatsappUrl = getWhatsAppUrl(context.defaultMessage);

  const mobileDrawer =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className={styles.mobileDrawer}
            data-lenis-prevent
          >
            <div className={styles.mobileDrawerBar}>
              <Link
                className={styles.brand}
                href="/"
                aria-label="MARKOS home"
                onClick={closeMenu}
              >
                <Image
                  src="/images/brand/markos-logo.webp"
                  alt="MARKOS"
                  width={132}
                  height={44}
                  className={styles.brandLogo}
                />
              </Link>
              <button
                type="button"
                className={styles.mobileCloseBtn}
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={18} aria-hidden="true" />
                <span>CLOSE</span>
              </button>
            </div>

            <nav
              className={styles.mobileDrawerBody}
              aria-label="Mobile navigation"
            >
              <WhatsAppLink
                className={styles.mobileWhatsAppTop}
                href={whatsappUrl}
                placement={`header-mobile-menu:${pathname}`}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                <WhatsAppIcon size={18} />
                <span>Choose Funded Account · WhatsApp</span>
              </WhatsAppLink>

              <p className={styles.mobileSectionLabel}>START HERE</p>
              <Link
                href="/"
                prefetch={false}
                className={styles.mobilePrimaryLink}
                data-active={pathname === "/" || undefined}
                onClick={closeMenu}
              >
                HOME
              </Link>
              {primaryLinks.map(([label, href]) => {
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={label}
                    href={href}
                    prefetch={false}
                    className={styles.mobilePrimaryLink}
                    data-active={active || undefined}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                );
              })}

              <div className={styles.mobileSubnav}>
                <span className={styles.mobileSectionLabel}>
                  REGIONAL HUBS &amp; MORE
                </span>
                {[...hubLinks, ...moreLinks].map(([label, href]) => (
                  <Link
                    key={label}
                    href={href}
                    prefetch={false}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header
        className={`${styles.header} ${scrolled || pathname !== "/" ? styles.headerScrolled : ""}`}
      >
        <div className={styles.topBar}>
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
                  onClick={closeMenu}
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
              onClick={closeMenu}
            >
              <Search size={16} aria-hidden="true" />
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
              onClick={toggleMenu}
            >
              {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
              <span>{open ? "CLOSE" : "MENU"}</span>
            </button>
          </div>
        </div>

        {/* Always-visible scrollable mobile navbar strip on <=960px */}
        <nav className={styles.mobileStrip} aria-label="Mobile quick links">
          {mobileQuickLinks.map(([label, href]) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={label}
                href={href}
                prefetch={false}
                className={styles.mobileStripLink}
                data-active={active || undefined}
                onClick={closeMenu}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {isArticle ? (
          <span className={styles.progressTrack} aria-hidden="true">
            <span
              className={styles.progressFill}
              style={{ width: `${readProgress}%` }}
            />
          </span>
        ) : null}
      </header>
      {mobileDrawer}
    </>
  );
}

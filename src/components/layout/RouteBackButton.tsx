"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import styles from "./route-back-button.module.css";

// Only display on focused utility pages without SiteHeader (e.g. checkout)
// so it never overlaps sticky navigation, breadcrumbs, or article text.
export function RouteBackButton() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  if (!pathname.startsWith("/join/checkout")) return null;
  return (
    <button
      className={styles.back}
      type="button"
      data-checkout="true"
      onClick={() =>
        window.history.length > 1 ? router.back() : router.push("/join")
      }
      aria-label="Go back"
    >
      <ArrowLeft size={16} aria-hidden />
      <span>BACK</span>
    </button>
  );
}

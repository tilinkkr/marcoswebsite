"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Lightweight GPU-only navigation progress indicator.
 * Fires immediately on internal anchor clicks so slow mobile networks
 * never feel "stuck", and completes as soon as the new pathname mounts.
 */
export function RouteProgressBar() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const clear = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) return;
      if (
        nextUrl.pathname === window.location.pathname &&
        nextUrl.search === window.location.search
      ) {
        return;
      }

      clear();
      setPhase("loading");
      // Safety fallback in case navigation is aborted by user.
      timerRef.current = window.setTimeout(() => setPhase("idle"), 5000);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      clear();
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (phase !== "loading") return;
    const raf = window.requestAnimationFrame(() => setPhase("done"));
    const reset = window.setTimeout(() => setPhase("idle"), 240);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(reset);
    };
  }, [pathname, phase]);

  if (phase === "idle") return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 200,
        pointerEvents: "none",
        transformOrigin: "0 50%",
        background:
          "linear-gradient(90deg, #22c55e 0%, #4ade80 70%, #86efac 100%)",
        boxShadow: "0 0 10px rgba(34, 197, 94, 0.55)",
        transform: phase === "loading" ? "scaleX(0.72)" : "scaleX(1)",
        opacity: phase === "done" ? 0 : 1,
        transition:
          phase === "loading"
            ? "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 160ms ease-out, opacity 220ms ease-out",
      }}
    />
  );
}

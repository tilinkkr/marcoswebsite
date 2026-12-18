"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const BOT_UA_PATTERN =
  /bot|crawler|spider|facebookexternalhit|meta-externalagent|whatsapp|slurp|bingpreview|ahrefs|semrush|headless|playwright|puppeteer/i;

function isAutomatedCrawler(): boolean {
  if (typeof navigator === "undefined") return true;
  if (navigator.webdriver) return true;
  return BOT_UA_PATTERN.test(navigator.userAgent || "");
}

function detectDevice(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

function getOrCreateSessionId(): string {
  try {
    const key = "mk_desk_sid_v1";
    const existing = window.sessionStorage.getItem(key);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    window.sessionStorage.setItem(key, generated);
    return generated;
  } catch {
    return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function getExternalReferrerHost(): string | null {
  try {
    if (!document.referrer) return null;
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return null;
    return refUrl.hostname.slice(0, 120);
  } catch {
    return null;
  }
}

function sendPulseBeacon(payload: Record<string, unknown>) {
  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/desk/pulse", blob)) return;
    }
  } catch {
    // Fallback to keepalive fetch below
  }
  void fetch("/api/desk/pulse", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
    credentials: "same-origin",
  }).catch(() => {});
}

export function SiteTelemetryBridge() {
  const pathname = usePathname() || "/";
  const errorCountRef = useRef(0);

  // Page view + active dwell time + max scroll depth tracker.
  useEffect(() => {
    if (pathname.startsWith("/admin") || isAutomatedCrawler()) return;

    const sessionId = getOrCreateSessionId();
    const device = detectDevice();
    const referrerHost = getExternalReferrerHost();

    let viewId: string | null = null;
    let activeMs = 0;
    let visibleSince =
      document.visibilityState === "visible" ? performance.now() : null;
    let maxScrollPct = 0;
    let flushedSeconds = 0;

    const computeScrollPct = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const current = Math.min(
        100,
        Math.max(0, Math.round((window.scrollY / scrollable) * 100)),
      );
      if (current > maxScrollPct) maxScrollPct = current;
    };

    const currentActiveSeconds = () => {
      let total = activeMs;
      if (visibleSince !== null) {
        total += Math.max(0, performance.now() - visibleSince);
      }
      return Math.min(7200, Math.round(total / 1000));
    };

    const flushDwell = () => {
      const secs = currentActiveSeconds();
      if (secs <= 0 && maxScrollPct <= 0) return;
      if (secs === flushedSeconds && flushedSeconds > 0) return;
      flushedSeconds = secs;
      sendPulseBeacon({
        kind: "dwell",
        view_id: viewId ?? undefined,
        session_id: sessionId,
        page_path: pathname,
        dwell_seconds: secs,
        scroll_depth_pct: maxScrollPct,
        device,
      });
    };

    // Record page view asynchronously so initial paint and SEO metrics stay untouched.
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetch("/api/desk/pulse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "view",
          session_id: sessionId,
          page_path: pathname,
          dwell_seconds: 0,
          scroll_depth_pct: maxScrollPct,
          device,
          referrer_host: referrerHost,
        }),
        credentials: "same-origin",
        signal: controller.signal,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { view_id?: string | null } | null) => {
          if (data?.view_id) viewId = data.view_id;
        })
        .catch(() => {});
    }, 350);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (visibleSince !== null) {
          activeMs += Math.max(0, performance.now() - visibleSince);
          visibleSince = null;
        }
        flushDwell();
      } else if (visibleSince === null) {
        visibleSince = performance.now();
      }
    };

    const onPageHide = () => {
      if (visibleSince !== null) {
        activeMs += Math.max(0, performance.now() - visibleSince);
        visibleSince = null;
      }
      flushDwell();
    };

    window.addEventListener("scroll", computeScrollPct, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
      window.removeEventListener("scroll", computeScrollPct);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      if (visibleSince !== null) {
        activeMs += Math.max(0, performance.now() - visibleSince);
        visibleSince = null;
      }
      flushDwell();
    };
  }, [pathname]);

  // Lightweight client runtime error & unhandled rejection collector.
  useEffect(() => {
    if (pathname.startsWith("/admin") || isAutomatedCrawler()) return;

    const reportError = (
      source: "client_error" | "unhandled_rejection",
      message: string,
      detail?: string,
    ) => {
      if (errorCountRef.current >= 3) return;
      const cleanMsg = message.trim();
      if (!cleanMsg || cleanMsg === "Script error.") return;
      errorCountRef.current += 1;

      void fetch("/api/desk/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          route_path: window.location.pathname || "/",
          message: cleanMsg.slice(0, 300),
          detail: detail ? detail.slice(0, 1000) : null,
          device: detectDevice(),
        }),
        keepalive: true,
        credentials: "same-origin",
      }).catch(() => {});
    };

    const onError = (event: ErrorEvent) => {
      const detail = [
        event.filename ? `file=${event.filename}:${event.lineno}:${event.colno}` : "",
        event.error instanceof Error && event.error.stack
          ? event.error.stack.slice(0, 800)
          : "",
      ]
        .filter(Boolean)
        .join(" | ");
      reportError("client_error", event.message || "Unhandled window error", detail);
    };

    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg =
        reason instanceof Error
          ? reason.message
          : typeof reason === "string"
            ? reason
            : "Unhandled promise rejection";
      const detail =
        reason instanceof Error && reason.stack ? reason.stack.slice(0, 800) : undefined;
      reportError("unhandled_rejection", msg, detail);
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, [pathname]);

  return null;
}

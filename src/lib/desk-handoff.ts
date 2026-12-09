"use client";

import { initializePostHog } from "@/lib/analytics/posthog";

export type DeskCaptionBucket = "A" | "B" | "ctrl";
export type DeskDeviceType = "mobile" | "tablet" | "desktop";

const VISITOR_STORAGE_KEY = "markos_desk_vid_v1";
const ENDPOINT = "/api/desk/handoff";

/** Deterministic 32-bit FNV-1a hash for zero-flicker client A/B bucketing. */
export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function bucketFromVisitorId(
  visitorId: string,
  experimentId = "wa-caption-v1",
): DeskCaptionBucket {
  const pct = fnv1a32(`${visitorId}:${experimentId}`) % 100;
  if (pct < 45) return "A";
  if (pct < 90) return "B";
  return "ctrl";
}

export function getOrCreateDeskVisitorId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existing && existing.length >= 6) return existing;
    const rand = Math.random().toString(36).slice(2, 10);
    const id = `${Date.now().toString(36)}-${rand}`;
    window.localStorage.setItem(VISITOR_STORAGE_KEY, id);
    return id;
  } catch {
    return "anon";
  }
}

export function getDeskCaptionBucket(
  experimentId = "wa-caption-v1",
): DeskCaptionBucket {
  if (typeof window === "undefined") return "A";
  const vid = getOrCreateDeskVisitorId();
  return bucketFromVisitorId(vid, experimentId);
}

function detectDevice(): DeskDeviceType {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth || 1280;
  if (width < 768) return "mobile";
  if (width < 1025) return "tablet";
  return "desktop";
}

function sanitizeReferrer(): string {
  if (typeof document === "undefined") return "direct";
  const raw = document.referrer;
  if (!raw) return "direct";
  try {
    const parsed = new URL(raw);
    if (
      typeof window !== "undefined" &&
      parsed.hostname === window.location.hostname
    ) {
      return "internal";
    }
    return parsed.hostname.slice(0, 120);
  } catch {
    return "direct";
  }
}

export type RecordDeskHandoffInput = {
  placement: string;
  intentTag?: string | null;
  captionVariant?: string | null;
};

/**
 * Ad-blocker-safe, first-party WhatsApp click recorder.
 * Uses navigator.sendBeacon to survive iOS/Android app handoff cleanly,
 * with a keepalive fetch fallback and optional PostHog/gtag passthrough.
 */
export function recordDeskHandoff(input: RecordDeskHandoffInput): void {
  if (typeof window === "undefined") return;

  const pagePath = window.location.pathname || "/";
  const device = detectDevice();
  const referrer = sanitizeReferrer();
  const payload = {
    placement: input.placement.slice(0, 160),
    page_path: pagePath.slice(0, 240),
    intent_tag: input.intentTag ? input.intentTag.slice(0, 80) : null,
    caption_variant: input.captionVariant
      ? input.captionVariant.slice(0, 120)
      : null,
    device,
    referrer,
  };

  try {
    const body = JSON.stringify(payload);
    let sent = false;
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      sent = navigator.sendBeacon(ENDPOINT, blob);
    }
    if (!sent && typeof fetch === "function") {
      void fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
        credentials: "same-origin",
      }).catch(() => {});
    }
  } catch {
    // Telemetry must never block outbound WhatsApp navigation.
  }

  try {
    if (
      process.env.NEXT_PUBLIC_POSTHOG_KEY &&
      process.env.NEXT_PUBLIC_POSTHOG_HOST
    ) {
      const analytics = initializePostHog();
      analytics.capture("whatsapp_click", payload);
    }
  } catch {
    // Ignore PostHog errors under strict ad blockers.
  }

  try {
    const win = window as unknown as {
      gtag?: (...args: unknown[]) => void;
    };
    if (typeof win.gtag === "function") {
      win.gtag("event", "whatsapp_click", {
        event_category: "desk_handoff",
        event_label: payload.placement,
        page_path: payload.page_path,
        intent_tag: payload.intent_tag ?? undefined,
        caption_variant: payload.caption_variant ?? undefined,
      });
    }
  } catch {
    // Ignore optional gtag errors.
  }
}

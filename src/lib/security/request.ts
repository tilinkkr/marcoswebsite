import "server-only";

import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";

export function getClientIp(request: NextRequest) {
  const vercelForwarded = request.headers
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (vercelForwarded) return vercelForwarded;

  const forwarded = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwarded) return forwarded;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export function hashIp(ip: string) {
  const salt = process.env.AUDIT_IP_HASH_SALT;
  if (!salt) return null;
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

function buildAllowedOrigins(): string[] {
  const candidates = [
    "https://markos.in",
    "https://www.markos.in",
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : null,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    process.env.NODE_ENV !== "production" ? "http://localhost:3000" : null,
    process.env.NODE_ENV !== "production" ? "http://127.0.0.1:3000" : null,
  ].filter(Boolean) as string[];

  const origins = new Set<string>();
  for (const candidate of candidates) {
    try {
      origins.add(new URL(candidate).origin);
    } catch {
      // Ignore malformed env values
    }
  }
  return [...origins];
}

export function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    const originUrl = new URL(origin);
    if (
      process.env.NODE_ENV === "production" &&
      originUrl.protocol !== "https:"
    ) {
      return false;
    }

    const allowed = buildAllowedOrigins();
    if (allowed.includes(originUrl.origin)) return true;

    // Allow same-origin host match on non-production preview/test servers only when protocol matches request URL.
    if (process.env.NODE_ENV !== "production") {
      const host = request.headers.get("host");
      if (host && originUrl.host === host) return true;
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Same-origin check for stateless first-party telemetry beacons (sendBeacon /
 * in-app WebViews like WhatsApp, Instagram, Facebook that sometimes omit Origin
 * while still sending Sec-Fetch-Site: same-origin or a same-origin Referer).
 * If an explicit Origin header is present, strict isSameOrigin() is enforced.
 */
export function isSameOriginBeacon(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin) return isSameOrigin(request);

  const fetchSite = request.headers.get("sec-fetch-site")?.trim().toLowerCase();
  if (fetchSite === "same-origin") return true;

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const refUrl = new URL(referer);
      if (
        process.env.NODE_ENV === "production" &&
        refUrl.protocol !== "https:"
      ) {
        return false;
      }
      const allowed = buildAllowedOrigins();
      if (allowed.includes(refUrl.origin)) return true;
      if (process.env.NODE_ENV !== "production") {
        const host = request.headers.get("host");
        if (host && refUrl.host === host) return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

export function hasAcceptableBodySize(request: NextRequest, maxBytes: number) {
  const raw = request.headers.get("content-length");
  if (!raw) return true;
  const length = Number(raw);
  return Number.isFinite(length) && length >= 0 && length <= maxBytes;
}

export async function readTextWithLimit(
  request: NextRequest,
  maxBytes: number,
): Promise<{ ok: true; text: string } | { ok: false; tooLarge: boolean }> {
  if (!hasAcceptableBodySize(request, maxBytes)) {
    return { ok: false, tooLarge: true };
  }
  const reader = request.body?.getReader();
  if (!reader) {
    const text = await request.text().catch(() => "");
    if (Buffer.byteLength(text, "utf8") > maxBytes) {
      return { ok: false, tooLarge: true };
    }
    return { ok: true, text };
  }

  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, tooLarge: true };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, tooLarge: false };
  }

  const merged = Buffer.concat(chunks);
  return { ok: true, text: merged.toString("utf8") };
}

export async function readJsonWithLimit(
  request: NextRequest,
  maxBytes: number,
): Promise<
  | { ok: true; data: unknown; rawText: string }
  | { ok: false; tooLarge: boolean }
> {
  const read = await readTextWithLimit(request, maxBytes);
  if (!read.ok) return read;
  try {
    return { ok: true, data: JSON.parse(read.text), rawText: read.text };
  } catch {
    return { ok: false, tooLarge: false };
  }
}

export function getSafeUserAgent(request: NextRequest) {
  return request.headers.get("user-agent")?.slice(0, 500) ?? null;
}

import "server-only";

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  getSiteSecurityControls,
  isIpHashBlocked,
  recordSecurityEvent,
} from "@/lib/security/ops";
import { checkRateLimit } from "@/lib/security/redis";
import {
  getClientIp,
  hasAcceptableBodySize,
  hashIp,
  isSameOrigin,
  isSameOriginBeacon,
} from "@/lib/security/request";

const FORM_LOCKDOWN_KEYS = new Set(["contact", "team", "checkout", "payment"]);
const TELEMETRY_KEYS = new Set(["desk-pulse", "desk-handoff", "desk-health"]);

export async function guardPublicMutation(
  request: NextRequest,
  options: { key: string; maxBytes: number; requests: number },
) {
  const ip = getClientIp(request);
  const ipHash = hashIp(ip);

  // 1. Check active admin-managed attacker IP blocklist.
  if (await isIpHashBlocked(ipHash)) {
    void recordSecurityEvent(request, {
      severity: "high",
      category: "blocked_ip_attempt",
      signature: `blocked-ip:${options.key}`,
      blocked: true,
    });
    return NextResponse.json(
      { error: "Access denied" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  // 2. Enforce strict same-origin CSRF check.
  // Stateless telemetry beacons accept Sec-Fetch-Site: same-origin or same-origin Referer
  // when in-app WebViews / sendBeacon omit Origin; blind bots without Origin are quietly dropped.
  const isTelemetry = TELEMETRY_KEYS.has(options.key);
  const originOk = isTelemetry
    ? isSameOriginBeacon(request)
    : isSameOrigin(request);
  if (!originOk) {
    const rawOrigin = request.headers.get("origin");
    if (!isTelemetry || Boolean(rawOrigin)) {
      void recordSecurityEvent(request, {
        severity: options.key === "admin-login" ? "high" : "medium",
        category: "origin_violation",
        signature: `csrf-origin:${options.key}`,
        payloadSnippet: rawOrigin ?? "missing-origin",
        blocked: true,
      });
    }
    return NextResponse.json(
      { error: "Invalid request origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  // 3. Enforce emergency site defense controls when toggled in /admin.
  const controls = await getSiteSecurityControls();
  if (controls.lockdownPublicForms && FORM_LOCKDOWN_KEYS.has(options.key)) {
    return NextResponse.json(
      {
        error:
          "Public submissions are temporarily paused for security maintenance. Contact our desk on WhatsApp.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!hasAcceptableBodySize(request, options.maxBytes)) {
    return NextResponse.json(
      { error: "Request is too large" },
      { status: 413, headers: { "Cache-Control": "no-store" } },
    );
  }

  const effectiveLimit = controls.strictRateLimits
    ? Math.max(2, Math.floor(options.requests / 2))
    : options.requests;

  const rate = await checkRateLimit(
    `${options.key}:${ip}`,
    effectiveLimit,
    "10 m",
  );
  if (!rate.success) {
    void recordSecurityEvent(request, {
      severity: options.key === "admin-login" ? "critical" : "medium",
      category:
        options.key === "admin-login" ? "brute_force" : "rate_limit_abuse",
      signature: `ratelimit:${options.key}`,
      blocked: true,
      metadata: { limit: effectiveLimit, strictMode: controls.strictRateLimits },
    });
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          ...(rate.reset
            ? {
                "Retry-After": String(
                  Math.max(1, Math.ceil((rate.reset - Date.now()) / 1000)),
                ),
              }
            : {}),
        },
      },
    );
  }
  return null;
}

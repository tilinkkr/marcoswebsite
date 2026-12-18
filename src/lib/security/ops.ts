import "server-only";

import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";

import {
  getClientIp,
  getSafeUserAgent,
  hashIp,
} from "@/lib/security/request";
import {
  maskIpAddress,
  sanitizeSnippet,
  type SecurityCategory,
  type SecuritySeverity,
} from "@/lib/security/threat-detector";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type SiteSecurityControls = {
  lockdownPublicForms: boolean;
  strictRateLimits: boolean;
  adminSessionMinIat: string | null;
  incidentBannerNote: string | null;
  updatedAt: string | null;
};

const DEFAULT_CONTROLS: SiteSecurityControls = {
  lockdownPublicForms: false,
  strictRateLimits: false,
  adminSessionMinIat: null,
  incidentBannerNote: null,
  updatedAt: null,
};

let controlsCache: { value: SiteSecurityControls; expiresAt: number } | null =
  null;
const blockedIpCache = new Map<string, { blocked: boolean; expiresAt: number }>();

const CONTROLS_TTL_MS = 20_000;
const BLOCKLIST_TTL_MS = 30_000;

export function invalidateSecurityControlsCache() {
  controlsCache = null;
}

export function invalidateBlockedIpCache(ipHash?: string) {
  if (ipHash) {
    blockedIpCache.delete(ipHash);
  } else {
    blockedIpCache.clear();
  }
}

export function getRequestCountry(request: NextRequest): string | null {
  const code =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    null;
  if (!code) return null;
  const normalized = code.trim().toUpperCase().slice(0, 8);
  return /^[A-Z]{2,3}$/.test(normalized) ? normalized : null;
}

export async function getSiteSecurityControls(
  options?: { fresh?: boolean },
): Promise<SiteSecurityControls> {
  const now = Date.now();
  if (!options?.fresh && controlsCache && controlsCache.expiresAt > now) {
    return controlsCache.value;
  }

  const client = createSupabaseAdminClient();
  if (!client) return DEFAULT_CONTROLS;

  const { data, error } = await client
    .from("site_security_controls")
    .select(
      "lockdown_public_forms,strict_rate_limits,admin_session_min_iat,incident_banner_note,updated_at",
    )
    .eq("id", "global")
    .maybeSingle();

  if (error || !data) {
    controlsCache = { value: DEFAULT_CONTROLS, expiresAt: now + CONTROLS_TTL_MS };
    return DEFAULT_CONTROLS;
  }

  const parsed: SiteSecurityControls = {
    lockdownPublicForms: Boolean(data.lockdown_public_forms),
    strictRateLimits: Boolean(data.strict_rate_limits),
    adminSessionMinIat: (data.admin_session_min_iat as string | null) ?? null,
    incidentBannerNote: (data.incident_banner_note as string | null) ?? null,
    updatedAt: (data.updated_at as string | null) ?? null,
  };
  controlsCache = { value: parsed, expiresAt: now + CONTROLS_TTL_MS };
  return parsed;
}

export async function isIpHashBlocked(ipHash: string | null): Promise<boolean> {
  if (!ipHash) return false;
  const now = Date.now();
  const cached = blockedIpCache.get(ipHash);
  if (cached && cached.expiresAt > now) return cached.blocked;

  const client = createSupabaseAdminClient();
  if (!client) return false;

  const { data, error } = await client
    .from("security_blocked_ips")
    .select("id,expires_at")
    .eq("ip_hash", ipHash)
    .eq("active", true)
    .maybeSingle();

  let blocked = false;
  if (!error && data) {
    const expiresAt = data.expires_at ? Date.parse(String(data.expires_at)) : null;
    blocked = expiresAt === null || Number.isNaN(expiresAt) || expiresAt > now;
  }

  if (blockedIpCache.size > 500) blockedIpCache.clear();
  blockedIpCache.set(ipHash, { blocked, expiresAt: now + BLOCKLIST_TTL_MS });
  return blocked;
}

export async function recordSecurityEvent(
  request: NextRequest,
  event: {
    severity: SecuritySeverity;
    category: SecurityCategory;
    signature: string;
    payloadSnippet?: string | null;
    blocked?: boolean;
    status?: "unsolved" | "investigating" | "solved";
    resolutionNote?: string | null;
    routePath?: string;
    metadata?: Record<string, unknown>;
  },
) {
  try {
    const client = createSupabaseAdminClient();
    if (!client) return;

    const ip = getClientIp(request);
    const ipHash = hashIp(ip);
    const ipMasked = maskIpAddress(ip);
    const country = getRequestCountry(request);
    const userAgent = getSafeUserAgent(request);
    const routePath = (event.routePath ?? request.nextUrl.pathname).slice(0, 260);
    const snippet = event.payloadSnippet
      ? sanitizeSnippet(event.payloadSnippet, 260)
      : null;

    const resolvedStatus =
      event.status ??
      (event.category === "admin_action" ? "solved" : "unsolved");

    const { error } = await client.from("security_events").insert({
      severity: event.severity,
      category: event.category,
      status: resolvedStatus,
      route_path: routePath,
      http_method: request.method.slice(0, 12),
      ip_hash: ipHash,
      ip_masked: ipMasked,
      country,
      user_agent: userAgent,
      signature: event.signature.slice(0, 120),
      payload_snippet: snippet,
      blocked: event.blocked ?? true,
      resolution_note: event.resolutionNote ?? null,
      resolved_at: resolvedStatus === "solved" ? new Date().toISOString() : null,
      metadata: event.metadata ?? {},
    });

    // Fallback to existing audit_events when migration has not been applied yet.
    if (error && (error.code === "42P01" || error.code === "PGRST205")) {
      await client.from("audit_events").insert({
        action: `security:${event.category}`,
        entity_type: "security_event",
        entity_id: event.signature.slice(0, 120),
        metadata: {
          severity: event.severity,
          route_path: routePath,
          http_method: request.method,
          ip_masked: ipMasked,
          country,
          blocked: event.blocked ?? true,
          payload_snippet: snippet,
          ...(event.metadata ?? {}),
        },
        ip_hash: ipHash,
        user_agent: userAgent,
      });
    }
  } catch {
    // Telemetry must never crash the primary request path.
  }
}

export type SiteIssueSource =
  | "client_error"
  | "unhandled_rejection"
  | "error_boundary"
  | "api_error"
  | "db_error"
  | "broken_asset";

export async function recordSiteIssue(input: {
  source: SiteIssueSource;
  severity?: SecuritySeverity;
  routePath: string;
  message: string;
  detail?: string | null;
  device?: string | null;
  userAgent?: string | null;
}) {
  try {
    const client = createSupabaseAdminClient();
    if (!client) return;

    const routePath = sanitizeSnippet(input.routePath || "/", 220);
    const message = sanitizeSnippet(input.message || "Unknown runtime error", 300);
    const detail = input.detail ? sanitizeSnippet(input.detail, 1200) : null;
    const severity: SecuritySeverity =
      input.severity ??
      (input.source === "error_boundary" ||
      input.source === "db_error" ||
      input.source === "api_error"
        ? "critical"
        : "high");

    const fingerprint = createHash("sha256")
      .update(`${input.source}|${routePath}|${message.toLowerCase()}`)
      .digest("hex")
      .slice(0, 40);

    const existing = await client
      .from("site_issues")
      .select("id,occurrence_count,status")
      .eq("fingerprint", fingerprint)
      .maybeSingle();

    if (
      existing.error &&
      (existing.error.code === "42P01" || existing.error.code === "PGRST205")
    ) {
      await client.from("audit_events").insert({
        action: `issue:${input.source}`,
        entity_type: "site_issue",
        entity_id: fingerprint,
        metadata: {
          severity,
          route_path: routePath,
          message,
          detail,
          device: input.device ?? null,
        },
        user_agent: input.userAgent?.slice(0, 500) ?? null,
      });
      return;
    }

    const nowIso = new Date().toISOString();
    if (existing.data) {
      await client
        .from("site_issues")
        .update({
          occurrence_count: Number(existing.data.occurrence_count ?? 1) + 1,
          // Automatically reopen a solved issue if it breaks again in production.
          status:
            existing.data.status === "solved"
              ? "unsolved"
              : existing.data.status,
          detail: detail ?? undefined,
          last_device: input.device?.slice(0, 24) ?? null,
          last_user_agent: input.userAgent?.slice(0, 400) ?? null,
          last_seen_at: nowIso,
        })
        .eq("id", existing.data.id);
      return;
    }

    await client.from("site_issues").insert({
      fingerprint,
      severity,
      status: "unsolved",
      source: input.source,
      route_path: routePath,
      message,
      detail,
      occurrence_count: 1,
      last_device: input.device?.slice(0, 24) ?? null,
      last_user_agent: input.userAgent?.slice(0, 400) ?? null,
      first_seen_at: nowIso,
      last_seen_at: nowIso,
    });
  } catch {
    // Error recording must never loop or crash the handler.
  }
}

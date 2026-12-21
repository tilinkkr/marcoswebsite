import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { prefersMarkdown } from "@/lib/markdown-negotiation";
import { isIpHashBlocked, recordSecurityEvent } from "@/lib/security/ops";
import { getClientIp, hashIp } from "@/lib/security/request";
import { detectThreatInUrl } from "@/lib/security/threat-detector";

const isProd = process.env.NODE_ENV === "production";

const MARKDOWN_BYPASS_PREFIXES = [
  "/api/",
  "/admin",
  "/.well-known/",
  "/llms.txt",
  "/llms-full.txt",
  "/robots.txt",
  "/sitemap.xml",
];

function applyAdminHeaders(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Referrer-Policy", "no-referrer");
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Lightweight zero-DB URL WAF: blocks SQLi, XSS, path traversal, and CMS/env
  // scanner probes without adding any latency or headers to normal SEO pages.
  const threat = detectThreatInUrl(pathname, search);
  if (threat) {
    const isRoutineCmsNoise = threat.signature === "probe:cms-scanner";
    const isRoutineDotfileNoise = threat.signature === "probe:env-or-git";
    const isAutoTriagedScanner = isRoutineCmsNoise || isRoutineDotfileNoise;
    const autoResolutionNote = isRoutineCmsNoise
      ? "Auto-blocked (403) by Edge WAF. MARKOS runs Next.js (no WordPress/PHP endpoint exists)."
      : isRoutineDotfileNoise
        ? "Auto-blocked (403) by Edge WAF. Automated dotfile/repo scanner probe; Next.js/Vercel never serves .env, .git, or hidden config files."
        : null;
    void recordSecurityEvent(request, {
      severity: isAutoTriagedScanner ? "low" : threat.severity,
      category: threat.category,
      signature: threat.signature,
      payloadSnippet: threat.snippet,
      blocked: true,
      status: isAutoTriagedScanner ? "solved" : "unsolved",
      resolutionNote: autoResolutionNote,
    });
    return new NextResponse("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  // Markdown for Agents content negotiation (Cloudflare standard):
  // If an AI agent requests any public page with Accept: text/markdown,
  // transparently serve clean Markdown with x-markdown-tokens & Content-Signal.
  if (
    (request.method === "GET" || request.method === "HEAD") &&
    !MARKDOWN_BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix)) &&
    prefersMarkdown(request.headers.get("accept"))
  ) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = "/api/markdown";
    rewriteUrl.searchParams.set("path", pathname);
    return NextResponse.rewrite(rewriteUrl);
  }

  let response = NextResponse.next({ request });

  // Ensure CDN caches separate HTML and Markdown variants safely.
  if (!pathname.startsWith("/api/") && !pathname.startsWith("/admin")) {
    response.headers.append("Vary", "Accept");
    return response;
  }

  // Only refresh Supabase auth session cookies on admin paths so public
  // endpoints (like /api/desk/handoff & /api/forms/*) skip an auth round-trip.
  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api/admin/")) {
    return response;
  }

  // Enforce admin-managed attacker IP blocklist on all /admin and /api/admin paths.
  const ipHash = hashIp(getClientIp(request));
  if (await isIpHashBlocked(ipHash)) {
    void recordSecurityEvent(request, {
      severity: "critical",
      category: "blocked_ip_attempt",
      signature: "blocked-ip:admin-surface",
      blocked: true,
    });
    return new NextResponse("Access denied", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  applyAdminHeaders(response);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return response;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookies) => {
        cookies.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        applyAdminHeaders(response);
        cookies.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, {
            ...options,
            httpOnly: true,
            sameSite: "lax",
            secure: isProd,
          }),
        );
      },
    },
  });

  await supabase.auth.getClaims();
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2)$).*)",
  ],
};

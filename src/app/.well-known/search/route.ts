import { NextResponse, type NextRequest } from "next/server";

import {
  AGENT_CONTENT_SIGNAL,
  estimateMarkdownTokens,
  searchMarcosForAgents,
} from "@/lib/agent-search";
import { checkRateLimit } from "@/lib/security/redis";
import { getClientIp, readTextWithLimit } from "@/lib/security/request";

export const dynamic = "force-dynamic";

function buildMarkdownResponse(markdown: string, status = 200) {
  return new NextResponse(markdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Signal": AGENT_CONTENT_SIGNAL,
      "X-Robots-Tag": "noindex, nofollow",
      "x-markdown-tokens": String(estimateMarkdownTokens(markdown)),
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    },
  });
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const limitParam = request.nextUrl.searchParams.get("limit");
  const limit = limitParam ? Number.parseInt(limitParam, 10) : 6;
  const { markdown } = await searchMarcosForAgents(q, limit);
  return buildMarkdownResponse(markdown);
}

export async function POST(request: NextRequest) {
  const rate = await checkRateLimit(
    `agent-search-post:${getClientIp(request)}`,
    60,
    "10 m",
  );
  if (!rate.success) {
    return new NextResponse("Too many search requests", {
      status: 429,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  let query = "";
  let limit = 6;

  const read = await readTextWithLimit(request, 2_048);
  if (!read.ok) {
    return new NextResponse(
      read.tooLarge ? "Search payload too large" : "Invalid request",
      {
        status: read.tooLarge ? 413 : 400,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "Access-Control-Allow-Origin": "*",
        },
      },
    );
  }

  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const json = JSON.parse(read.text) as {
        q?: unknown;
        query?: unknown;
        limit?: unknown;
      };
      if (typeof json.q === "string") query = json.q;
      else if (typeof json.query === "string") query = json.query;
      if (typeof json.limit === "number") limit = json.limit;
    } else {
      query = read.text.trim();
    }
  } catch {
    query = request.nextUrl.searchParams.get("q") ?? "";
  }

  const { markdown } = await searchMarcosForAgents(query, limit);
  return buildMarkdownResponse(markdown);
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Signal": AGENT_CONTENT_SIGNAL,
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    },
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      Allow: "GET, POST, HEAD, OPTIONS",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    },
  });
}

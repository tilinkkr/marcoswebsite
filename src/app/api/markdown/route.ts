import { NextResponse, type NextRequest } from "next/server";

import {
  AGENT_CONTENT_SIGNAL,
  estimateMarkdownTokens,
  renderPageAsMarkdown,
} from "@/lib/agent-search";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  // Always derive target path from ?path= (not untrusted request headers) to prevent CDN cache poisoning.
  const rawPath = request.nextUrl.searchParams.get("path") ?? "/";
  const path = rawPath.replace(/[\r\n\u0000-\u001F]+/g, "").slice(0, 300) || "/";
  const { status, markdown } = await renderPageAsMarkdown(path);

  return new NextResponse(markdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Content-Signal": AGENT_CONTENT_SIGNAL,
      "X-Robots-Tag": "noindex, nofollow",
      "x-markdown-tokens": String(estimateMarkdownTokens(markdown)),
      "Cache-Control":
        status === 200
          ? "public, s-maxage=300, stale-while-revalidate=3600"
          : "no-store",
    },
  });
}

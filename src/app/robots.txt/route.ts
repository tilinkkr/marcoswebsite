import { NextResponse } from "next/server";

import { AGENT_CONTENT_SIGNAL } from "@/lib/markdown-negotiation";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

export function GET() {
  // Clean RFC 9309 robots.txt welcoming all search engines and AI search/grounding crawlers.
  // Content-Signal is sent cleanly via HTTP response headers rather than non-standard robots.txt lines.
  const lines = [
    "# MARKOS robots.txt - Search Engines and AI Crawlers Welcome",
    "# LLM Index: https://markos.in/llms.txt",
    "# Full Knowledge Base: https://markos.in/llms-full.txt",
    "# Agent Search API: https://markos.in/.well-known/search?q={query}",
    "# Markdown for Agents: Send Accept: text/markdown on any public page URL",
    "",
    "User-agent: Googlebot",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: Perplexity-User",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Signal": AGENT_CONTENT_SIGNAL,
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

import { NextResponse } from "next/server";

import { AGENT_CONTENT_SIGNAL } from "@/lib/markdown-negotiation";
import { absoluteUrl, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export function GET() {
  const aiAndSearchAgents = [
    "Googlebot",
    "Googlebot-Image",
    "Google-Extended",
    "Google-CloudVertexBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "Claude-Web",
    "Anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "DeepSeekBot",
    "GrokBot",
    "Bravebot",
    "DuckAssistBot",
    "MistralAI-User",
    "Meta-ExternalAgent",
    "Meta-ExternalFetcher",
    "Amazonbot",
    "Applebot",
    "Applebot-Extended",
    "CCBot",
    "cohere-ai",
    "YouBot",
    "Bingbot",
  ];

  const hostName = new URL(SITE_URL).host;

  const lines = [
    "# MARKOS robots.txt & Content Signals Policy",
    "# Search API for AI Agents: https://markos.in/.well-known/search?q={query}",
    "# Markdown for Agents: Send Accept: text/markdown on any public page URL",
    "# LLM Index: https://markos.in/llms.txt",
    "# Full LLM Knowledge Base: https://markos.in/llms-full.txt",
    "",
    "User-agent: *",
    `Content-Signal: ${AGENT_CONTENT_SIGNAL}`,
    "Allow: /",
    "Allow: /llms.txt",
    "Allow: /llms-full.txt",
    "Allow: /.well-known/search",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
    ...aiAndSearchAgents.flatMap((agent) => [
      `User-agent: ${agent}`,
      `Content-Signal: ${AGENT_CONTENT_SIGNAL}`,
      "Allow: /",
      "Allow: /llms.txt",
      "Allow: /llms-full.txt",
      "Allow: /.well-known/search",
      "Disallow: /admin/",
      "Disallow: /api/",
      "",
    ]),
    `Host: ${hostName}`,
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

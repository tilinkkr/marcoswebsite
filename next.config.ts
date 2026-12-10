import type { NextConfig } from "next";
import { securityHeaders } from "./src/lib/security/headers";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // Consolidate the www host onto the canonical apex host. Path and
        // query are preserved; only the exact www host matches, so no
        // user-controlled destination is possible.
        source: "/:path*",
        has: [{ type: "host", value: "www.markos.in" }],
        destination: "https://markos.in/:path*",
        permanent: true,
      },
      // Single-hop permanent (308) redirects consolidating duplicate/retired blog slugs
      // directly onto their live HTTP 200 self-canonical winner URLs (zero chains).
      {
        source: "/insights/prop-firm-rules-india-2026",
        destination:
          "/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
        permanent: true,
      },
      {
        source: "/insights/prop-firm-payout-request-12-checks",
        destination: "/insights/first-prop-firm-payout-request-checklist",
        permanent: true,
      },
      {
        source: "/insights/prop-firms-india-10-names-before-paying",
        destination:
          "/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
        permanent: true,
      },
      {
        source: "/insights/forex-prop-firms-india-legal-checklist",
        destination:
          "/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
        permanent: true,
      },
      {
        source:
          "/insights/pass-funded-account-with-ai-claude-forex-ea-bot-skills-2026",
        destination: "/insights/how-to-use-claude-ai-for-xauusd-trading",
        permanent: true,
      },
      {
        source:
          "/insights/claude-day-trading-bot-24-7-forex-ai-system-3000-month-reality",
        destination: "/insights/how-to-use-claude-ai-for-xauusd-trading",
        permanent: true,
      },
      {
        source:
          "/insights/claude-multi-agent-ai-hedge-fund-50-to-4378-experiment-2026",
        destination: "/insights/how-to-use-claude-ai-for-xauusd-trading",
        permanent: true,
      },
      {
        source:
          "/insights/turn-claude-code-into-master-xauusd-gold-trader-5-prompts-2026",
        destination: "/insights/how-to-use-claude-ai-for-xauusd-trading",
        permanent: true,
      },
      {
        source:
          "/insights/claude-killed-day-trading-prompts-and-stock-market-analyst-2026",
        destination: "/insights/automatic-stock-trading-with-claude",
        permanent: true,
      },
      {
        source:
          "/insights/ultimate-self-improving-trading-bot-claude-codex-tradingview-2026",
        destination: "/insights/automatic-stock-trading-with-claude",
        permanent: true,
      },
      {
        source:
          "/insights/backtest-10000-trading-strategies-claude-code-tradingview-2026",
        destination: "/insights/automatic-stock-trading-with-claude",
        permanent: true,
      },
      {
        source:
          "/insights/7-free-github-repos-build-your-own-ai-trading-system-claude-2026",
        destination: "/insights/automatic-stock-trading-with-claude",
        permanent: true,
      },
      {
        source:
          "/insights/how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms",
        destination: "/insights/how-to-trade-xauusd-for-beginners",
        permanent: true,
      },
      {
        source: "/insights/safest-prop-firm-payout-india",
        destination:
          "/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026",
        permanent: true,
      },
      {
        source: "/insights/fundingpips-payout-rules-reward-process-2026",
        destination:
          "/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist",
        permanent: true,
      },
      {
        source: "/insights/pass-funded-account-challenge-in-3-days",
        destination:
          "/insights/pass-funded-account-in-3-days-3-trades-8-accounts-strategy-2026",
        permanent: true,
      },
    ];
  },
  headers: async () => [
    {
      // Apply baseline security headers (including CORP: same-origin for HTML/API) first,
      // then let public image/icon rules below override CORP to cross-origin for SERP thumbnails & OG cards.
      source: "/(.*)",
      headers: [
        ...securityHeaders,
        {
          key: "Content-Signal",
          value: "ai-train=yes, search=yes, ai-input=yes",
        },
        {
          key: "Link",
          value:
            '</.well-known/search>; rel="search"; type="text/markdown", </llms.txt>; rel="alternate"; type="text/plain"',
        },
      ],
    },
    {
      // Prevent Googlebot from trying to index Next.js static JS/CSS/font chunks
      // as standalone pages ("Crawled - currently not indexed"), while keeping
      // /favicon.ico freely indexable for mobile SERP brand icons.
      source: "/_next/static/(.*)",
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow",
        },
      ],
    },
    {
      source: "/images/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=2592000, stale-while-revalidate=86400",
        },
        {
          key: "Cross-Origin-Resource-Policy",
          value: "cross-origin",
        },
      ],
    },
    {
      source: "/images/(brand|studio)/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
        {
          key: "Cross-Origin-Resource-Policy",
          value: "cross-origin",
        },
      ],
    },
    {
      source:
        "/(favicon\\.ico|icon\\.png|apple-icon\\.png|opengraph-image\\.jpg|twitter-image\\.jpg)",
      headers: [
        {
          key: "Cross-Origin-Resource-Policy",
          value: "cross-origin",
        },
      ],
    },
    {
      source: "/sitemap\\.xml",
      headers: [
        {
          key: "Cache-Control",
          value: "public, s-maxage=300, stale-while-revalidate=3600",
        },
        {
          key: "Cross-Origin-Resource-Policy",
          value: "cross-origin",
        },
      ],
    },
    {
      source: "/(llms\\.txt|llms-full\\.txt)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      ],
    },
  ],
};

export default nextConfig;

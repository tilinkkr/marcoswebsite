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
      {
        // Retired URL still earning impressions in Search Console.
        source: "/insights/prop-firm-rules-india-2026",
        destination: "/insights/prop-firms-india-10-names-before-paying",
        permanent: true,
      },
      {
        source: "/insights/prop-firm-payout-request-12-checks",
        destination: "/insights/first-prop-firm-payout-request-checklist",
        permanent: true,
      },
    ];
  },
  headers: async () => [
    {
      // Prevent Googlebot from trying to index Next.js static chunks, fonts, and
      // favicon assets as standalone pages ("Crawled - currently not indexed"),
      // while still allowing full crawl access for page rendering.
      source: "/_next/static/(.*)",
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow",
        },
      ],
    },
    {
      source: "/favicon.ico",
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow",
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
      ],
    },
    {
      source: "/images/(.*)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=2592000, stale-while-revalidate=86400",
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
    {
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
  ],
};

export default nextConfig;

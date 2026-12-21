import { NextResponse } from "next/server";

import { getBlogs } from "@/lib/blogs";
import { isConsolidatedBlogSlug } from "@/lib/blog-sitemap";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc2822(iso: string | null | undefined): string {
  const date = iso ? new Date(iso) : new Date();
  return Number.isNaN(date.getTime())
    ? new Date().toUTCString()
    : date.toUTCString();
}

/**
 * Google Discover Follow & RSS 2.0 feed for all canonical published MARKOS guides.
 * Includes media:content (>=1280x720 JPEG hero thumbnails) per Google Discover Follow spec.
 */
export async function GET() {
  const posts = (await getBlogs())
    .filter((p) => p.status === "published" && !isConsolidatedBlogSlug(p.slug))
    .slice(0, 60);

  const lastBuildDate = toRfc2822(posts[0]?.updated_at ?? posts[0]?.published_at);

  const itemsXml = posts
    .map((post) => {
      const link = absoluteUrl(`/insights/${post.slug}`);
      const heroPath =
        post.hero_image || post.og_image || "/images/brand/markos-og.jpg";
      const imageUrl = heroPath.startsWith("http")
        ? heroPath
        : absoluteUrl(heroPath);
      const pubDate = toRfc2822(post.published_at ?? post.updated_at);
      const description =
        post.seo_description || post.excerpt || post.title;
      const author = post.author_name || "Tilin Bijoy";

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <dc:creator>${escapeXml(author)}</dc:creator>`,
        `      <description>${escapeXml(description)}</description>`,
        `      <media:content url="${escapeXml(imageUrl)}" medium="image" width="1280" height="720" />`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/">',
    "  <channel>",
    `    <title>${escapeXml(`${SITE_NAME} | AI Trading Bots, Funded Accounts & Quant Research`)}</title>`,
    `    <link>${escapeXml(`${SITE_URL}/insights`)}</link>`,
    `    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml("Research-backed AI trading bot engineering, serverless TradingView automation, US & GCC compliance guides, and funded account risk audits by MARKOS.")}</description>`,
    "    <language>en</language>",
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    itemsXml,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new NextResponse(rssXml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

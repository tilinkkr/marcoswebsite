import { absoluteUrl, SITE_URL } from "@/lib/site";

export const BLOG_POST_REDIRECTS: Readonly<Record<string, string>> = {
  "prop-firm-rules-india-2026": "prop-firms-india-10-names-before-paying",
  "prop-firm-payout-request-12-checks":
    "first-prop-firm-payout-request-checklist",
};

/**
 * Canonical consolidation map to prevent internal keyword cannibalization.
 * Maps strictly overlapping zero-impression secondary slugs onto the
 * established Google-ranked canonical winner URL while keeping every
 * distinct-intent ranking page (including Dec 1 GSC gainers) self-canonical.
 */
export const BLOG_CANONICAL_CONSOLIDATIONS: Readonly<Record<string, string>> = {
  // Overlapping Claude bot/EA drafts -> Claude + XAUUSD winner (248 imp, 17 clicks, pos 5.03)
  "pass-funded-account-with-ai-claude-forex-ea-bot-skills-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "turn-claude-code-into-master-xauusd-gold-trader-5-prompts-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-day-trading-bot-24-7-forex-ai-system-3000-month-reality":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-multi-agent-ai-hedge-fund-50-to-4378-experiment-2026":
    "how-to-use-claude-ai-for-xauusd-trading",

  // Overlapping automated Claude drafts -> Automatic trading with Claude winner (87 imp, pos 6.63)
  "claude-killed-day-trading-prompts-and-stock-market-analyst-2026":
    "automatic-stock-trading-with-claude",
  "ultimate-self-improving-trading-bot-claude-codex-tradingview-2026":
    "automatic-stock-trading-with-claude",
  "backtest-10000-trading-strategies-claude-code-tradingview-2026":
    "automatic-stock-trading-with-claude",
  "connect-claude-directly-to-tradingview-and-broker-results-2026":
    "automatic-stock-trading-with-claude",
  "7-free-github-repos-build-your-own-ai-trading-system-claude-2026":
    "automatic-stock-trading-with-claude",

  // Overlapping XAUUSD India legal draft -> XAUUSD beginners winner (298 imp, pos 6.56)
  "how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms":
    "how-to-trade-xauusd-for-beginners",

  // Overlapping payout rejection draft -> Payout rejection winner (60 imp, pos 5.80)
  "12-hacks-first-prop-firm-payout-india-gcc-why-payout-rejected-2026":
    "funded-account-payout-rejection-reasons",
};

export function isConsolidatedBlogSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(
    BLOG_CANONICAL_CONSOLIDATIONS,
    slug,
  );
}

type SitemapBlog = {
  slug: string;
  status: string;
  updated_at: string;
  canonical_url: string | null;
};

export function blogCanonicalUrl(
  post: Pick<SitemapBlog, "slug" | "canonical_url">,
): string {
  const consolidatedTarget = BLOG_CANONICAL_CONSOLIDATIONS[post.slug];
  if (consolidatedTarget) {
    return absoluteUrl(`/insights/${consolidatedTarget}`);
  }
  const fallback = absoluteUrl(`/insights/${post.slug}`);
  if (!post.canonical_url) return fallback;

  try {
    const canonical = new URL(post.canonical_url);
    if (
      canonical.origin === new URL(SITE_URL).origin &&
      !canonical.username &&
      !canonical.password
    ) {
      return canonical.toString();
    }
  } catch {
    // Invalid or cross-origin CMS canonicals fall back to the article URL.
  }

  return fallback;
}

export function blogSitemapEntries(posts: readonly SitemapBlog[]) {
  const redirectedSlugs = new Set(Object.keys(BLOG_POST_REDIRECTS));
  const entries = new Map<
    string,
    {
      url: string;
      lastModified: Date;
      changeFrequency: "monthly";
      priority: number;
    }
  >();

  for (const post of posts) {
    if (post.status !== "published" || redirectedSlugs.has(post.slug)) continue;
    const url = blogCanonicalUrl(post);
    entries.set(url, {
      url,
      lastModified: new Date(post.updated_at),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return [...entries.values()];
}

import { absoluteUrl, SITE_URL } from "@/lib/site";

export const BLOG_POST_REDIRECTS: Readonly<Record<string, string>> = {
  "prop-firm-rules-india-2026": "prop-firms-india-10-names-before-paying",
  "prop-firm-payout-request-12-checks":
    "first-prop-firm-payout-request-checklist",
};

/**
 * Canonical consolidation map to prevent internal keyword cannibalization.
 * Maps newer overlapping curated slugs onto the established Google-ranked
 * canonical winner URL so crawl budget, sitemap signals, and link equity
 * consolidate onto one authoritative page per search intent.
 */
export const BLOG_CANONICAL_CONSOLIDATIONS: Readonly<Record<string, string>> = {
  // Claude AI + XAUUSD winner (217 imp, 14 clicks, pos 5.02)
  "pass-funded-account-with-ai-claude-forex-ea-bot-skills-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "turn-claude-code-into-master-xauusd-gold-trader-5-prompts-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "how-to-use-claude-for-trading-in-india-1000-dollar-workflow":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-day-trading-bot-24-7-forex-ai-system-3000-month-reality":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-multi-agent-ai-hedge-fund-50-to-4378-experiment-2026":
    "how-to-use-claude-ai-for-xauusd-trading",

  // Automatic trading with Claude winner (75 imp, 3 clicks, pos 6.40)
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

  // XAUUSD India winner (252 imp, 3 clicks, pos 6.33)
  "how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms":
    "how-to-trade-xauusd-for-beginners",

  // FundingPips payout rules winner (196 imp, 1 click, pos 7.40)
  "fundingpips-rules-explained-challenge-rewards-pdf-checklist":
    "fundingpips-payout-rules-reward-process-2026",

  // Safest prop firm India winner (93 imp, 2 clicks, pos 5.42)
  "safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026":
    "safest-prop-firm-payout-india",

  // Prop firms India rules winner (82 combined imp, pos 8.50)
  "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext":
    "prop-firms-india-10-names-before-paying",

  // Free funded accounts India winner (63 imp, 4 clicks)
  "funded-account-in-india-meaning-price-free-challenge-2026":
    "free-funded-accounts-india",

  // Funded account payout rejection winner (57 imp, pos 5.89)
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

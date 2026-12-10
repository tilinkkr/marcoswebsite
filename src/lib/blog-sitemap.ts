import { absoluteUrl, SITE_URL } from "@/lib/site";

export const BLOG_POST_REDIRECTS: Readonly<Record<string, string>> = {
  // Fixed single-hop redirects (every destination is a live 200 self-canonical winner)
  "prop-firm-rules-india-2026":
    "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  "prop-firm-payout-request-12-checks":
    "first-prop-firm-payout-request-checklist",
  "prop-firms-india-10-names-before-paying":
    "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  "forex-prop-firms-india-legal-checklist":
    "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  "pass-funded-account-with-ai-claude-forex-ea-bot-skills-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-day-trading-bot-24-7-forex-ai-system-3000-month-reality":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-multi-agent-ai-hedge-fund-50-to-4378-experiment-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "turn-claude-code-into-master-xauusd-gold-trader-5-prompts-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-killed-day-trading-prompts-and-stock-market-analyst-2026":
    "automatic-stock-trading-with-claude",
  "ultimate-self-improving-trading-bot-claude-codex-tradingview-2026":
    "automatic-stock-trading-with-claude",
  "backtest-10000-trading-strategies-claude-code-tradingview-2026":
    "automatic-stock-trading-with-claude",
  "7-free-github-repos-build-your-own-ai-trading-system-claude-2026":
    "automatic-stock-trading-with-claude",
  "how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms":
    "how-to-trade-xauusd-for-beginners",
  "safest-prop-firm-payout-india":
    "safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026",
  "fundingpips-payout-rules-reward-process-2026":
    "fundingpips-rules-explained-challenge-rewards-pdf-checklist",
  "pass-funded-account-challenge-in-3-days":
    "pass-funded-account-in-3-days-3-trades-8-accounts-strategy-2026",
};

/**
 * Canonical consolidation map to prevent internal keyword cannibalization.
 * Mirrors all consolidated overlapping slugs (all backed by 308 redirects in next.config.ts)
 * onto the single established Google-ranked canonical winner URL while keeping every
 * distinct-intent pillar page self-canonical.
 */
export const BLOG_CANONICAL_CONSOLIDATIONS: Readonly<Record<string, string>> = {
  // Overlapping Claude XAUUSD bot drafts -> Claude + XAUUSD winner
  "pass-funded-account-with-ai-claude-forex-ea-bot-skills-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-day-trading-bot-24-7-forex-ai-system-3000-month-reality":
    "how-to-use-claude-ai-for-xauusd-trading",
  "claude-multi-agent-ai-hedge-fund-50-to-4378-experiment-2026":
    "how-to-use-claude-ai-for-xauusd-trading",
  "turn-claude-code-into-master-xauusd-gold-trader-5-prompts-2026":
    "how-to-use-claude-ai-for-xauusd-trading",

  // Overlapping automated Claude drafts -> Automatic trading with Claude winner
  "claude-killed-day-trading-prompts-and-stock-market-analyst-2026":
    "automatic-stock-trading-with-claude",
  "ultimate-self-improving-trading-bot-claude-codex-tradingview-2026":
    "automatic-stock-trading-with-claude",
  "backtest-10000-trading-strategies-claude-code-tradingview-2026":
    "automatic-stock-trading-with-claude",
  "7-free-github-repos-build-your-own-ai-trading-system-claude-2026":
    "automatic-stock-trading-with-claude",

  // Duplicate XAUUSD India legal draft -> XAUUSD beginners winner
  "how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms":
    "how-to-trade-xauusd-for-beginners",

  // Duplicate India prop-firm rules stubs -> primary Prop Firms India Rules hub
  "prop-firms-india-10-names-before-paying":
    "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  "forex-prop-firms-india-legal-checklist":
    "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",

  // Duplicate DB/curated twins consolidated onto the higher-velocity canonical winners
  "safest-prop-firm-payout-india":
    "safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026",
  "fundingpips-payout-rules-reward-process-2026":
    "fundingpips-rules-explained-challenge-rewards-pdf-checklist",
  "pass-funded-account-challenge-in-3-days":
    "pass-funded-account-in-3-days-3-trades-8-accounts-strategy-2026",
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
    if (
      post.status !== "published" ||
      redirectedSlugs.has(post.slug) ||
      isConsolidatedBlogSlug(post.slug)
    ) {
      continue;
    }
    const url = blogCanonicalUrl(post);
    const nextDate = new Date(post.updated_at);
    const existing = entries.get(url);
    if (
      existing &&
      !Number.isNaN(existing.lastModified.getTime()) &&
      (Number.isNaN(nextDate.getTime()) ||
        existing.lastModified.getTime() >= nextDate.getTime())
    ) {
      continue;
    }
    entries.set(url, {
      url,
      lastModified: nextDate,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return [...entries.values()];
}

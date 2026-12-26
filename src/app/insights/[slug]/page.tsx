import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AiBotArchitectureLab } from "@/components/insights/AiBotArchitectureLab";
import { AiTradingStackBuilder } from "@/components/insights/AiTradingStackBuilder";
import { ForexBrokerMacroLab } from "@/components/insights/ForexBrokerMacroLab";
import { BuyerBudgetTool } from "@/components/insights/BuyerBudgetTool";
import { CourseRoadmapBuilderLab } from "@/components/insights/CourseRoadmapBuilderLab";
import { CrtLiquidityLab } from "@/components/insights/CrtLiquidityLab";
import {
  EditorialDeskCard,
  EditorialEndBriefCard,
} from "@/components/insights/EditorialDeskCard";
import { FirstScreenBuyerBar } from "@/components/insights/FirstScreenBuyerBar";
import { FundedRiskCalculator } from "@/components/insights/FundedRiskCalculator";
import { GoldLeverageRiskLab } from "@/components/insights/GoldLeverageRiskLab";
import { KillzonePaletteLab } from "@/components/insights/KillzonePaletteLab";
import {
  extractArticleSections,
  MarkdownArticle,
} from "@/components/insights/MarkdownArticle";
import { PropAlgoForensicLab } from "@/components/insights/PropAlgoForensicLab";
import { PropTransparencyEvalLab } from "@/components/insights/PropTransparencyEvalLab";
import { VolumeProfileFibLab } from "@/components/insights/VolumeProfileFibLab";
import {
  AUTHOR_REGISTRATION_DISCLOSURE,
  authorPath,
  bylineSlugForPost,
  getAuthor,
} from "@/lib/authors";
import { resolveBlogLeadBrief } from "@/lib/blog-lead-brief";
import { blogHeroImage, getBlog, getBlogSummaries } from "@/lib/blogs";
import {
  BLOG_CANONICAL_CONSOLIDATIONS,
  blogCanonicalUrl,
} from "@/lib/blog-sitemap";
import { extractFaqs } from "@/lib/faq";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import local from "./article.module.css";

// Cache rendered article HTML at the edge (ISR) instead of uncached SSR.
export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await getBlogSummaries();
  return posts.map((post) => ({ slug: post.slug }));
}

const INDIA_TARGETED_SLUGS = new Set([
  "how-to-trade-xauusd-for-beginners",
  "fundingpips-rules-explained-challenge-rewards-pdf-checklist",
  "ftmo-terms-guide-indian-traders-2026",
  "trade-indian-stock-market-with-funded-capital",
  "funded-account-in-india-meaning-price-free-challenge-2026",
  "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  "prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
  "safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026",
]);

function isIndiaTargetedPost(post: {
  slug: string;
  category: string;
  seo_title: string;
}): boolean {
  if (post.slug === "top-10-prop-firms-funded-accounts-compared") return false;
  if (
    post.category === "KERALA & MALAYALAM" ||
    INDIA_TARGETED_SLUGS.has(post.slug)
  ) {
    return true;
  }
  return /\b(india|indian|kerala|malayalam|kannada|tamil|telugu|hindi|kaise|sebi|rbi|inr|upi|itr|firc|mcx|nifty)\b/i.test(
    `${post.slug} ${post.seo_title}`,
  );
}

function resolvePostLanguage(post: {
  slug: string;
  category: string;
  seo_title: string;
  in_language?: string | readonly string[];
}): string | readonly string[] {
  if (post.in_language) return post.in_language;
  if (post.category === "KERALA & MALAYALAM") return ["en-IN", "ml-IN"];
  return isIndiaTargetedPost(post) ? "en-IN" : "en";
}

function resolveOgLocale(post: {
  slug: string;
  category: string;
  seo_title: string;
  og_locale?: string;
}): string {
  if (post.og_locale) return post.og_locale;
  return isIndiaTargetedPost(post) ? "en_IN" : "en_US";
}

const WIKIDATA_ENTITY_SAME_AS: ReadonlyArray<{
  pattern: RegExp;
  name: string;
  sameAs: string;
}> = [
  {
    pattern: /\b(forex|fx|currency|eurusd|usdjpy|gbpusd|pip|spread)\b/i,
    name: "Foreign exchange market",
    sameAs: "https://www.wikidata.org/wiki/Q165650",
  },
  {
    pattern: /\b(xauusd|gold|mcx|bullion|mgc)\b/i,
    name: "Gold as an investment",
    sameAs: "https://www.wikidata.org/wiki/Q1534822",
  },
  {
    pattern: /\b(prop firm|funded account|drawdown|ftmo|fundingpips|fundednext|topstep|the5ers)\b/i,
    name: "Proprietary trading",
    sameAs: "https://www.wikidata.org/wiki/Q7250368",
  },
  {
    pattern: /\b(futures|cme|mnq|nq|nasdaq|section 1256)\b/i,
    name: "Futures contract",
    sameAs: "https://www.wikidata.org/wiki/Q189674",
  },
];

const TOP_10_FUNDED_ITEMLIST = [
  { position: 1, name: "BrightFunded", url: "https://brightfunded.com/" },
  { position: 2, name: "FTMO", url: "https://ftmo.com/" },
  { position: 3, name: "FundingPips", url: "https://www.fundingpips.com/" },
  { position: 4, name: "The5ers", url: "https://the5ers.com/" },
  { position: 5, name: "Alpha Capital Group", url: "https://alphacapitalgroup.uk/" },
  { position: 6, name: "FundedNext", url: "https://fundednext.com/" },
  { position: 7, name: "Blueberry Funded", url: "https://blueberryfunded.com/" },
  { position: 8, name: "Axi Select", url: "https://www.axi.com/" },
  { position: 9, name: "Topstep", url: "https://www.topstep.com/" },
  { position: 10, name: "Tradeify", url: "https://tradeify.co/" },
] as const;

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlog((await params).slug);
  if (!post) return {};
  const customImage = post.og_image ?? blogHeroImage(post);
  const socialImage = customImage ?? "/images/brand/markos-og.jpg";
  const imageDimensions = customImage
    ? { width: 1280, height: 720 }
    : { width: 1200, height: 630 };
  const canonical = blogCanonicalUrl(post);
  const ogLocale = resolveOgLocale(post);
  return {
    title: { absolute: post.seo_title },
    description: post.seo_description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.seo_title,
      description: post.seo_description,
      url: canonical,
      siteName: "MARKOS",
      locale: ogLocale,
      ...(post.og_alternate_locales?.length
        ? { alternateLocale: [...post.og_alternate_locales] }
        : {}),
      images: [
        {
          url: absoluteUrl(socialImage),
          ...imageDimensions,
          alt: post.title,
        },
      ],
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      authors: [
        post.publication_mode === "automated" ? "MARKOS" : post.author_name,
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seo_title,
      description: post.seo_description,
      images: [
        {
          url: absoluteUrl(socialImage),
          ...imageDimensions,
          alt: post.title,
        },
      ],
    },
  };
}
export default async function ArticlePage({ params }: Props) {
  const post = await getBlog((await params).slug);
  if (!post) notFound();
  const isAutomated = post.publication_mode === "automated";
  const author = isAutomated ? null : getAuthor(post.author_slug ?? "");
  if (!isAutomated && !author) notFound();
  const articleUrl = blogCanonicalUrl(post);
  const heroImage = blogHeroImage(post);
  // The named team member for this topic; `author` above is reserved for
  // posts with a recorded human review and its evidence panel.
  const byline = author ?? getAuthor(bylineSlugForPost(post));
  const authorUrl = byline ? absoluteUrl(authorPath(byline.slug)) : null;
  // FAQ answers come from the visible article body, so the structured data
  // always matches what readers see.
  const faqs = extractFaqs(post.content_markdown);
  const sections = extractArticleSections(post.content_markdown);
  const faqSection = sections.find((section) =>
    /faq|frequently asked/i.test(section.label),
  );
  const brief = resolveBlogLeadBrief(post.slug, post.category, post.title);
  const postLanguage = resolvePostLanguage(post);
  const faqPage = faqs.length
    ? [
        {
          "@type": "FAQPage",
          "@id": `${articleUrl}#faq`,
          inLanguage: postLanguage,
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ]
    : [];
  const wordCount = post.content_markdown
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const resolvedImage = absoluteUrl(
    heroImage ?? post.og_image ?? "/images/brand/markos-og.jpg",
  );
  const cleanedTags = post.tags
    .filter(
      (tag) => !/^campaign-day-\d{2}$/i.test(tag) && tag.trim().length <= 36,
    )
    .slice(0, 6);
  const entityProbe = `${post.slug} ${post.title} ${post.category} ${cleanedTags.join(" ")}`;
  const wikidataEntities = WIKIDATA_ENTITY_SAME_AS.filter((entity) =>
    entity.pattern.test(entityProbe),
  ).map((entity) => ({
    "@type": "Thing",
    name: entity.name,
    sameAs: entity.sameAs,
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}#article`,
        headline: post.title.length > 110 ? post.seo_title : post.title,
        description: post.seo_description,
        url: articleUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
        author: byline
          ? {
              "@type": "Person",
              "@id": `${authorUrl}#person`,
              name: byline.name,
              jobTitle: byline.role,
              description: byline.bio,
              knowsAbout: byline.knowsAbout,
              url: authorUrl,
              worksFor: { "@id": `${SITE_URL}/#organization` },
            }
          : { "@id": `${SITE_URL}/#organization` },
        ...(isAutomated
          ? {}
          : {
              reviewedBy: {
                "@type": "Person",
                name: post.reviewer_name,
                ...(post.reviewer_proof_url
                  ? { url: post.reviewer_proof_url }
                  : {}),
              },
            }),
        datePublished: post.published_at,
        dateModified: post.updated_at,
        wordCount,
        timeRequired: `PT${post.reading_time}M`,
        image: {
          "@type": "ImageObject",
          url: resolvedImage,
          width: 1280,
          height: 720,
        },
        keywords: cleanedTags.join(", "),
        about: [
          { "@type": "Thing", name: post.category },
          ...wikidataEntities,
          ...cleanedTags.map((tag) => ({ "@type": "Thing", name: tag })),
        ],
        ...(post.source_urls.length ? { citation: post.source_urls } : {}),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "article p:first-of-type"],
        },
        articleSection: post.category,
        inLanguage: postLanguage,
        isAccessibleForFree: true,
        copyrightYear: 2026,
        copyrightHolder: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: absoluteUrl("/insights"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.category,
            item: articleUrl,
          },
        ],
      },
      ...(post.slug === "top-10-prop-firms-funded-accounts-compared"
        ? [
            {
              "@type": "ItemList",
              "@id": `${articleUrl}#top10`,
              name: "Best Funded Accounts & Top 10 Prop Firms Scored (Dec 2026)",
              itemListOrder: "https://schema.org/ItemListOrderAscending",
              numberOfItems: TOP_10_FUNDED_ITEMLIST.length,
              itemListElement: TOP_10_FUNDED_ITEMLIST.map((item) => ({
                "@type": "ListItem",
                position: item.position,
                name: item.name,
                url: item.url,
              })),
            },
          ]
        : []),
      ...(post.slug ===
      "funded-account-in-india-meaning-price-free-challenge-2026"
        ? [
            {
              "@type": "DefinedTerm",
              "@id": `${articleUrl}#defined-term`,
              name: "Funded Account (India)",
              alternateName: [
                "Funded Trading Account in India",
                "Funded Account Kya Hota Hai",
              ],
              description:
                "A funded account in India refers to an offshore proprietary trading firm simulated evaluation stage where traders keep 80% to 90% contractual profit splits by obeying daily loss and static drawdown rules. These evaluations are not SEBI-regulated Indian brokerage accounts.",
              inDefinedTermSet: absoluteUrl("/funded-account-guide"),
            },
          ]
        : []),
      ...(post.slug ===
      "best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026"
        ? [
            {
              "@type": "ItemList",
              "@id": `${articleUrl}#course-list`,
              name: "Best Forex Trading Courses in India, Bangalore & Malayalam (2026)",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  item: {
                    "@type": "Course",
                    name: "MARKOS 60-Day Forex Trading & Funded Execution Desk",
                    description:
                      "Weekday live London-New York Google Meet trading mentorship (6:30 PM to 9:30 PM IST) in English and Malayalam covering market structure, 0.5% drawdown risk math, and prop-firm evaluation prep.",
                    url: absoluteUrl("/trading-education"),
                    provider: {
                      "@type": "Organization",
                      "@id": `${SITE_URL}/#organization`,
                      name: "MARKOS",
                      sameAs: SITE_URL,
                    },
                    offers: {
                      "@type": "Offer",
                      category: "Paid",
                      price: "100",
                      priceCurrency: "USD",
                      availability: "https://schema.org/InStock",
                      url: absoluteUrl("/join"),
                    },
                  },
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  item: {
                    "@type": "Course",
                    name: "MARKOS 12-Module Pre-Funded Preparation Syllabus",
                    description:
                      "Structured 12-module preparation curriculum covering MT5/TradingView setup, liquidity structure, 0.5% risk calculators, prop drawdown rules, and Riseworks e-FIRA payout readiness before purchasing a $10K-$100K funded account.",
                    url: absoluteUrl("/funded-account-guide"),
                    provider: {
                      "@type": "Organization",
                      "@id": `${SITE_URL}/#organization`,
                      name: "MARKOS",
                      sameAs: SITE_URL,
                    },
                    offers: {
                      "@type": "Offer",
                      category: "Free",
                      price: "0",
                      priceCurrency: "USD",
                      availability: "https://schema.org/InStock",
                      url: absoluteUrl("/trading-education"),
                    },
                  },
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  item: {
                    "@type": "Course",
                    name: "Bangalore Evening IST Live Forex Mentorship Track",
                    description:
                      "After-office live forex and XAUUSD execution coaching designed for Bengaluru IT engineers and working professionals without classroom commutes.",
                    url: absoluteUrl("/india/bangalore"),
                    provider: {
                      "@type": "Organization",
                      "@id": `${SITE_URL}/#organization`,
                      name: "MARKOS",
                      sameAs: SITE_URL,
                    },
                  },
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  item: {
                    "@type": "Course",
                    name: "Kerala & GCC Bilingual Malayalam Forex Live Desk",
                    description:
                      "Malayalam and English live trading education and risk management desk aligned to 6:30 PM IST and 5:00 PM Dubai GST.",
                    url: absoluteUrl("/kerala"),
                    provider: {
                      "@type": "Organization",
                      "@id": `${SITE_URL}/#organization`,
                      name: "MARKOS",
                      sameAs: SITE_URL,
                    },
                  },
                },
              ],
            },
          ]
        : []),
      ...(post.slug ===
      "simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026"
        ? [
            {
              "@type": "ItemList",
              "@id": `${articleUrl}#funded-prices-10k-100k`,
              name: "2026 Verified $10K-$100K Funded Account Providers Compared for India",
              itemListOrder: "https://schema.org/ItemListOrderAscending",
              itemListElement: [
                { position: 1, name: "BrightFunded", url: "https://brightfunded.com/" },
                { position: 2, name: "FundingPips", url: "https://www.fundingpips.com/" },
                { position: 3, name: "The5ers", url: "https://the5ers.com/" },
                { position: 4, name: "FundedNext", url: "https://fundednext.com/" },
                { position: 5, name: "FTMO", url: "https://ftmo.com/" },
                { position: 6, name: "Blueberry Funded", url: "https://blueberryfunded.com/" },
              ].map((item) => ({
                "@type": "ListItem",
                position: item.position,
                name: item.name,
                url: item.url,
              })),
            },
          ]
        : []),
      ...faqPage,
    ],
  };
  return (
    <div className={local.page}>
      <SiteHeader />
      <main>
        <nav className={local.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>→</span>
          <Link href="/insights">Insights</Link>
          <span aria-hidden>→</span>
          <span aria-current="page">{post.category}</span>
        </nav>
        <header className={local.header}>
          <p>
            {post.category} / {post.reading_time} MIN READ
          </p>
          <h1>{post.title}</h1>
          <div>
            {byline ? (
              <Link href={authorPath(byline.slug)}>
                {byline.name}
                <br />
                <span>{byline.role}</span>
              </Link>
            ) : (
              <p>
                MARKOS Editorial Team
                <br />
                <span>Trading education</span>
              </p>
            )}
            <p>
              {post.published_at && (
                <time dateTime={post.published_at}>
                  Published{" "}
                  {new Date(post.published_at).toLocaleDateString("en-IN")}
                </time>
              )}
              <br />
              <time dateTime={post.updated_at}>
                Updated {new Date(post.updated_at).toLocaleDateString("en-IN")}
              </time>
              {post.last_reviewed_at && (
                <>
                  <br />
                  <time dateTime={post.last_reviewed_at}>
                    {isAutomated ? "Sources checked " : "Reviewed "}
                    {new Date(post.last_reviewed_at).toLocaleDateString(
                      "en-IN",
                    )}
                  </time>
                </>
              )}
            </p>
          </div>
        </header>
        <div
          className={local.quickLeadBar}
          data-nosnippet
          aria-label="Quick article navigation and pre-funded access"
        >
          <FirstScreenBuyerBar
            slug={post.slug}
            calcClassName={local.quickLeadCalc}
            courseClassName={local.quickLeadCourse}
          />
          <a className={local.quickLeadCourse} href="#risk-calculator">
            $10K+ Lot Calc ↓
          </a>
          {faqSection ? (
            <a className={local.quickLeadCourse} href={`#${faqSection.id}`}>
              FAQs ↓
            </a>
          ) : null}
        </div>
        {sections.length >= 2 ? (
          <details className={local.mobileToc}>
            <summary>On this page ({sections.length} sections)</summary>
            <nav aria-label="Article table of contents">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.label}
                </a>
              ))}
            </nav>
          </details>
        ) : null}
        <div className={local.articleShell}>
          <article className={local.article}>
            {BLOG_CANONICAL_CONSOLIDATIONS[post.slug] ? (
              <p className={local.canonicalNote}>
                Primary updated guide for this topic:{" "}
                <Link
                  href={`/insights/${BLOG_CANONICAL_CONSOLIDATIONS[post.slug]}`}
                >
                  Read our main canonical handbook →
                </Link>
              </p>
            ) : null}
            {heroImage && (
              <div className={local.heroFrame}>
                <Image
                  className={local.hero}
                  src={heroImage}
                  alt={post.title}
                  width={1280}
                  height={720}
                  preload
                  sizes="(max-width: 1024px) 100vw, 52rem"
                />
              </div>
            )}
            <MarkdownArticle
              markdown={post.content_markdown}
              midArticleSlot={
                post.slug ===
                  "best-forex-broker-claude-codex-api-raw-spreads-2026" ||
                post.slug ===
                  "how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026" ||
                post.slug ===
                  "automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026" ? (
                  <>
                    <ForexBrokerMacroLab
                      slug={post.slug}
                      initialMode="broker-cost"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "paid-prop-firms-100k-200k-scaling-funded-passing-community-2026" ? (
                  <>
                    <ForexBrokerMacroLab
                      slug={post.slug}
                      initialMode="prop-drawdown"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026" ||
                  post.slug ===
                    "forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027" ? (
                  <>
                    <ForexBrokerMacroLab
                      slug={post.slug}
                      initialMode="macro-scorecard"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "multi-agent-ai-trading-team-claude-87-accuracy-56-agents-audit-2026" ? (
                  <>
                    <AiBotArchitectureLab
                      slug={post.slug}
                      initialMode="multi-agent-audit"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "automate-tradingview-24-7-no-vps-6-steps-5-free-quant-repos-2026" ? (
                  <>
                    <AiBotArchitectureLab
                      slug={post.slug}
                      initialMode="no-vps-planner"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "self-healing-ai-trading-bot-1989-ideas-claude-code-day-trader-2026" ? (
                  <>
                    <AiBotArchitectureLab
                      slug={post.slug}
                      initialMode="overfit-survivor-filter"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026" ||
                  post.slug ===
                    "forex-gold-futures-funded-trading-usa-canada-states-provinces-2027" ? (
                  <>
                    <PropTransparencyEvalLab
                      slug={post.slug}
                      initialTab="futures-compare"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "instant-funding-without-evaluations-fast-scaling-plans-2026" ? (
                  <>
                    <PropTransparencyEvalLab
                      slug={post.slug}
                      initialTab="instant-cost"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026" ||
                  post.slug ===
                    "paid-forex-trading-community-funded-account-buyers-guide-2026" ||
                  post.slug ===
                    "forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027" ||
                  post.slug ===
                    "top-10-prop-firms-funded-accounts-compared" ? (
                  <>
                    <PropTransparencyEvalLab
                      slug={post.slug}
                      initialTab="rule-audit"
                    />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026" ||
                  post.slug ===
                    "10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan" ? (
                  <>
                    <CourseRoadmapBuilderLab slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026" ? (
                  <>
                    <BuyerBudgetTool slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "trading-terms-forex-sessions-killzones-free-tradingview-tools-2027" ||
                  post.slug ===
                    "forex-gold-trading-guide-malayalam-kerala-2027" ? (
                  <>
                    <KillzonePaletteLab slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027" ||
                  post.slug ===
                    "one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy" ? (
                  <>
                    <CrtLiquidityLab slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027" ? (
                  <>
                    <AiTradingStackBuilder slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027" ? (
                  <>
                    <PropAlgoForensicLab slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                  "volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027" ? (
                  <>
                    <VolumeProfileFibLab slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027" ||
                  post.slug ===
                    "i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027" ? (
                  <>
                    <GoldLeverageRiskLab slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : post.slug ===
                    "which-funded-account-to-buy-forex-crypto-passing-service-guide-2026" ||
                  post.slug ===
                    "forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026" ? (
                  <>
                    <BuyerBudgetTool slug={post.slug} />
                    <FundedRiskCalculator
                      slug={post.slug}
                      category={post.category}
                      preset={brief.calculatorPreset}
                    />
                  </>
                ) : (
                  <FundedRiskCalculator
                    slug={post.slug}
                    category={post.category}
                    preset={brief.calculatorPreset}
                  />
                )
              }
            />
          </article>
          <aside
            className={local.stickyRail}
            aria-label="Article table of contents"
          >
            {sections.length >= 2 ? (
              <nav
                className={local.tocCard}
                aria-label="On this page navigation"
              >
                <span className={local.tocTitle}>ON THIS PAGE</span>
                <ol>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className={local.railNoteCard}>
              <span className={local.tocTitle}>{brief.kicker}</span>
              <p>{brief.proof}</p>
              <a className={local.railJumpLink} href="#desk-end-brief">
                Jump to Desk Checklist ↓
              </a>
            </div>
          </aside>
        </div>

        <EditorialEndBriefCard brief={brief} slug={post.slug} />
        <EditorialDeskCard brief={brief} slug={post.slug} />
        <aside
          className={local.trustPanel}
          data-nosnippet
          aria-label="Article standards"
        >
          <div>
            <span>METHOD</span>
            <p>{post.methodology}</p>
          </div>
          {!isAutomated && (
            <div>
              <span>HUMAN REVIEW</span>
              <p>{`Reviewed by ${post.reviewer_name}. ${post.reviewer_qualification}`}</p>
            </div>
          )}
          <div>
            <span>LIMITATIONS</span>
            <p>{post.limitations}</p>
          </div>
          <div>
            <span>DISCLOSURE</span>
            <p>{post.conflicts_disclosure}</p>
            <p>{AUTHOR_REGISTRATION_DISCLOSURE}</p>
          </div>
        </aside>
        <nav
          className={local.relatedLinks}
          aria-label="Related guides and global regional hubs"
        >
          <span>CORE PILLAR GUIDES &amp; GLOBAL HUBS:</span>
          <Link href="/insights/myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026">
            MyFundedFutures vs. Topstep (2026): Rules, Fees &amp; 90/10 Payout Audit
          </Link>
          <Link href="/insights/prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026">
            Which Prop Firms Publish All Rules + Hantec / RZR Funded Audit (2026)
          </Link>
          <Link href="/insights/instant-funding-without-evaluations-fast-scaling-plans-2026">
            Instant Funding Without Evaluations &amp; $4M Fast Scaling Plans (2026)
          </Link>
          <Link href="/insights/delta-exchange-india-xauusd-paxg-sebi-realtime-risk-brokers-2026">
            Delta Exchange India XAUUSD (PAXG) &amp; Real-Time Pre-Order F&amp;O Risk Brokers
          </Link>
          <Link href="/insights/paid-forex-trading-community-funded-account-buyers-guide-2026">
            Best Paid Forex Community &amp; Funded Account Buyer Checklist (2026)
          </Link>
          <Link href="/insights/best-forex-broker-claude-codex-api-raw-spreads-2026">
            Best Forex Brokers for Claude &amp; OpenAI Codex Bots (MCP &amp; Raw Spreads)
          </Link>
          <Link href="/insights/paid-prop-firms-100k-200k-scaling-funded-passing-community-2026">
            Paid Prop Firms ($100K-$200K) &amp; Funded Passing Communities (2026)
          </Link>
          <Link href="/insights/how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026">
            How to Trade Forex Fundamentals (Yield Spreads, COT &amp; Claude AI)
          </Link>
          <Link href="/insights/how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026">
            How AI Is Used in Trading: Claude Code vs. OpenAI Codex CLI (2026)
          </Link>
          <Link href="/insights/automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026">
            Automated Trading Bots in 9 Countries: Laws, Tax Edge &amp; Broker APIs
          </Link>
          <Link href="/insights/multi-agent-ai-trading-team-claude-87-accuracy-56-agents-audit-2026">
            10-Agent AI Trading Team &amp; 87% Claude / 56-Agent Audit (US &amp; GCC 2026)
          </Link>
          <Link href="/insights/automate-tradingview-24-7-no-vps-6-steps-5-free-quant-repos-2026">
            Automate TradingView 24/7 No VPS (6 Steps) &amp; 5 Free Quant Repos
          </Link>
          <Link href="/insights/self-healing-ai-trading-bot-1989-ideas-claude-code-day-trader-2026">
            Self-Healing AI Trading Bot &amp; 1,989 Strategy Stress-Test (Claude Code)
          </Link>
          <Link href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026">
            Best Forex Trading Course India, Bangalore &amp; Malayalam (60-Day Roadmap)
          </Link>
          <Link href="/insights/simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026">
            Simple Forex Strategy &amp; Wealth Math ($10K-$100K Scaling &amp; India Prices)
          </Link>
          <Link href="/services">
            MARKOS Services (Funded Passing, AI Bots &amp; Global Mentors)
          </Link>
          <Link href="/insights/5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027">
            5AM CRT, MSNR &amp; 6-Level Liquidity Map (FVG+OB, Bias &amp; Fakeouts)
          </Link>
          <Link href="/insights/trading-terms-forex-sessions-killzones-free-tradingview-tools-2027">
            Forex Sessions, Killzones, Trading Terms &amp; Free Tools (2027)
          </Link>
          <Link href="/insights/ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027">
            $130K AI Trading Desk on a Laptop (13 Open-Source GitHub Repos)
          </Link>
          <Link href="/insights/algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027">
            Algo Trading for Prop Firms Free (Grok &amp; Claude Bot Audit)
          </Link>
          <Link href="/funded-account-guide">
            Funded Account Guide (Rules &amp; Calculator)
          </Link>
          <Link href="/insights/funded-account-in-india-meaning-price-free-challenge-2026">
            Funded Account in India (₹2,500+ Price &amp; RBI Rules)
          </Link>
          <Link href="/insights/top-10-prop-firms-funded-accounts-compared">
            Best Funded Accounts: Top 10 Prop Firms (Dec 2026)
          </Link>
          <Link href="/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext">
            Prop Firms India Rules (8-Firm Audit)
          </Link>
          <Link href="/insights/how-to-trade-xauusd-for-beginners">
            How to Trade XAUUSD (Gold) in India
          </Link>
          <Link href="/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist">
            FundingPips Rules &amp; 2-Step 5K Checklist
          </Link>
          <Link href="/insights/forex-insights-live-funded-account-how-it-works-kannada-tamil-telugu-hindi-2026">
            Forex Insights Live &amp; How Funded Accounts Work (5 Languages)
          </Link>
          <Link href="/insights/prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026">
            Prop Firm Passing Strategy: 5K Math, CPI, Bots &amp; FundedNext
          </Link>
          <Link href="/insights/how-to-link-funded-account-tradingview-mt5-tradovate">
            Link Funded Account to MT5 &amp; TradingView (Login Fixes)
          </Link>
          <Link href="/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026">
            Prop Firm Payout Tax India (ITR-3 &amp; e-FIRA)
          </Link>
          <Link href="/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026">
            Safest Prop Firms &amp; FTMO India Legal Check
          </Link>
          <Link href="/insights/ftmo-terms-guide-indian-traders-2026">
            FTMO Rules &amp; Swing Account Terms (2026)
          </Link>
          <Link href="/insights/consistency-rule-funded-account">
            Consistency Rule Formula (15% to 50% Caps)
          </Link>
          <Link href="/insights/instant-funding-tier-list-funded-account-guide-2026">
            Instant Funding Tier List (31 Plans A-F)
          </Link>
          <Link href="/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026">
            Broker-Backed Funding vs. Prop Firms
          </Link>
          <Link href="/get-funded">
            Get Funded &amp; Compare Partner Terms
          </Link>
          <Link href="/trading-community">
            Zero-Signal Forex Trading Community
          </Link>
          <Link href="/trading-education">
            12 Free Pre-Funded Modules &amp; Live Course Syllabus
          </Link>
          <Link href="/india">India Hub (All 28 States)</Link>
          <Link href="/kerala">Kerala Hub (Malayalam &amp; English)</Link>
          <Link href="/gcc/uae">Dubai &amp; GCC Hub</Link>
        </nav>
        <section className={local.evidence} aria-labelledby="evidence-title">
          <div>
            <p>ARTICLE RECORD</p>
            <h2 id="evidence-title">Evidence and accountability</h2>
            <p>
              {isAutomated
                ? "The primary and authoritative sources behind this article. Rules change, so verify current terms directly. Sources are not a guarantee of market outcomes."
                : "These links support the article's named authorship and review. They are evidence to inspect, not a guarantee of market outcomes."}
            </p>
          </div>
          <div className={local.evidenceGrid}>
            {author && (
              <>
                <article>
                  <span>AUTHOR EVIDENCE</span>
                  <h3>{author.name}</h3>
                  <p>{author.focus}</p>
                  {post.author_proof_url && (
                    <a
                      href={post.author_proof_url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Inspect supporting profile ↗
                    </a>
                  )}
                </article>
                <article>
                  <span>REVIEWER EVIDENCE</span>
                  <h3>{post.reviewer_name}</h3>
                  <p>{post.reviewer_qualification}</p>
                  {post.reviewer_proof_url && (
                    <a
                      href={post.reviewer_proof_url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Inspect reviewer evidence ↗
                    </a>
                  )}
                </article>
              </>
            )}
            <article className={local.sources}>
              <span>PRIMARY / AUTHORITATIVE SOURCES</span>
              <ol>
                {post.source_urls.map((source, index) => {
                  let safeHref: string | null = null;
                  let hostLabel = "reference";
                  try {
                    const parsed = new URL(source);
                    if (
                      parsed.protocol === "https:" ||
                      parsed.protocol === "http:"
                    ) {
                      safeHref = parsed.toString();
                      hostLabel = parsed.hostname;
                    }
                  } catch {
                    safeHref = null;
                  }
                  if (!safeHref) return null;
                  return (
                    <li key={source}>
                      <a href={safeHref} target="_blank" rel="noreferrer noopener">
                        Source {index + 1}: {hostLabel}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </article>
          </div>
        </section>
        <section
          className={local.accountability}
          aria-labelledby="accountability-title"
        >
          <div>
            <p>MARKOS / EDITORIAL ACCOUNTABILITY</p>
            <h2 id="accountability-title">SPOT AN ERROR OR OUTDATED RULE?</h2>
          </div>
          <p>
            Send the article URL, the exact statement, and a reliable source.
            MARKOS assesses correction reports and updates material errors when
            verified.
          </p>
          <div>
            <Link href="/contact">REPORT A CORRECTION ↗</Link>
            <Link href="/editorial-standards">
              READ OUR EDITORIAL STANDARDS ↗
            </Link>
          </div>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(jsonLd),
          }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

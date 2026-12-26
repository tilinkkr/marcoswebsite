import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/app/public-pages.module.css";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import { blogHeroImage, getBlogSummaries } from "@/lib/blogs";
import type { SearchableBlogItem } from "@/lib/blog-search";
import { isConsolidatedBlogSlug } from "@/lib/blog-sitemap";
import { absoluteUrl, safeJsonLd } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import local from "./insights.module.css";

export const revalidate = 300;
export const metadata: Metadata = {
  title: {
    absolute: "Funded Account Guides, Prop Rules & Forex Basics | MARKOS",
  },
  description:
    "2026 beginner-to-funded library: what a funded account is, real $29-$540 prop costs, legal India gold/forex brokers, risk math & verified payout audits.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Funded Account Guides, Prop Rules & Forex Basics | MARKOS",
    description:
      "2026 beginner-to-funded library: what a funded account is, real $29-$540 prop costs, legal India gold/forex brokers, risk math & verified payout audits.",
    url: "/insights",
    locale: "en_US",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Funded Account Guides, Prop Firm Rules & Forex Basics" }]
  },
};

const practicalGuides = [
  {
    category: "FUNDED ACCOUNT GUIDE",
    question: "What is a funded account, and what should I verify first?",
    answer:
      "Understand the account structure, evaluation rules, payout conditions and total costs before paying. A funded label is not a guarantee of live capital, a successful pass or a payout.",
    href: "/funded-account-guide",
    action: "READ THE FUNDED-ACCOUNT GUIDE",
  },
  {
    category: "EVALUATION CHECKLIST",
    question: "What should I check before paying for a prop-firm evaluation?",
    answer:
      "Read the current rules before the price: daily and total loss limits, how drawdown is calculated, payout conditions, prohibited strategies, data or reset fees, and what happens after a breach. Rules differ by provider, so verify them in the provider’s own terms and never treat an evaluation as guaranteed income.",
    href: "/faq",
    action: "REVIEW COMMON QUESTIONS",
  },
  {
    category: "RISK BASICS",
    question: "What is the difference between daily loss and maximum drawdown?",
    answer:
      "A daily loss limit usually caps losses within a defined trading day; maximum drawdown limits losses across a longer period or from a specified balance or equity peak. Providers define timing, open-position treatment and reset rules differently, check the exact calculation, not just the headline percentage.",
    href: "/faq#risk",
    action: "READ THE DRAWDOWN ANSWERS",
  },
  {
    category: "TRADE REVIEW",
    question: "How can I review a trading session without copying trades?",
    answer:
      "Compare the plan with the decisions actually made: market context, entry reason, invalidation, position risk, exit and any rule breaks. Judge the quality of the process separately from the result; one profitable trade does not prove a sound method, and one loss does not automatically disprove it.",
    href: "/method",
    action: "SEE THE MARKOS METHOD",
  },
  {
    category: "INDICATOR EDUCATION",
    question: "Do trading indicators tell you when to buy or sell?",
    answer:
      "An indicator transforms price or volume data into a view that may help describe conditions; it cannot know what happens next or remove risk. Learn its inputs, lag and failure modes, test it in context, and define risk independently rather than treating an indicator as a guaranteed signal.",
    href: "/indicators",
    action: "EXPLORE INDICATOR TOOLS",
  },
] as const;

const indiaSearchGuides = [
  {
    question: "What is forex trading in India, and how does it work?",
    answer:
      "Forex trading is the exchange or trading of currency instruments. For Indian residents, the instrument, purpose, authorised counterparty and trading venue matter; an overseas app offering a familiar currency pair is not automatically permitted. Start by checking the RBI’s current guidance and the recognised exchange or authorised provider.",
    href: "https://rbi.org.in/Scripts/FAQDisplay.aspx?Id=146",
    label: "RBI FOREX FAQ",
  },
  {
    question: "Which forex pairs can Indian residents trade?",
    answer:
      "There is no safe shortcut such as assuming every major pair on an international platform is available to Indian residents. RBI guidance says permitted electronic forex transactions must use RBI-authorised electronic platforms or recognised exchanges, subject to applicable terms. Check the current contract specifications and rules with the exchange and an authorised intermediary.",
    href: "https://rbi.org.in/Scripts/FAQDisplay.aspx?Id=146",
    label: "CHECK RBI GUIDANCE",
  },
  {
    question: "Futures vs forex: what is the difference for a beginner?",
    answer:
      "A futures contract is an exchange-traded, standardised agreement; ‘forex’ can refer to several different products, venues and counterparties. Compare contract size, expiry, margin, trading hours, costs, liquidity and the rules that apply to your location. The label alone does not tell you which is suitable.",
    href: "https://www.nseindia.com/static/products-services/currency-derivatives-contract-specification-inr",
    label: "EXPLORE EXCHANGE MARKETS",
  },
  {
    question: "Is crypto trading legal in India?",
    answer:
      "Avoid a one-word legal answer: crypto assets, payment use, exchange services, tax treatment and cross-border activity raise different questions. The RBI cautions users about risks, and the Income Tax Department publishes separate virtual-digital-asset tax guidance. Neither tax rules nor an app’s availability by itself confirms that a particular activity is authorised or suitable; check current official requirements and qualified advice.",
    href: "https://www.incometax.gov.in/iec/foportal/help/FileITR-2Online-FAQ",
    label: "INCOME TAX DEPT: ITR-2 FILING FAQ",
  },
  {
    question: "How do I verify a broker in India?",
    answer:
      "Check the exact legal entity, registration details, exchange membership and product permission on the regulator or exchange’s own records. Do not rely on an app-store listing, influencer endorsement, search ad or a broker’s claim that it is ‘not banned’. RBI’s forex alert list is explicitly not exhaustive, so absence from that list is not proof of authorisation.",
    href: "https://rbi.org.in/Scripts/FAQDisplay.aspx?Id=146",
    label: "RBI AUTHORISATION CHECKS",
  },
] as const;

// Explicit priority ordering so core global & GSC winners always stay pinned above the fold.
const TOP_RANKED_SLUGS: readonly string[] = [
  "top-10-prop-firms-funded-accounts-compared",
  "i-only-trade-xauusd-gold-cheat-sheet-ict-ema-5-strategies-2027",
  "one-candle-real-move-4h-1h-5m-timeframe-liquidity-trap-2027-strategy",
  "forex-basics-fundamentals-explained-like-12-15-news-data-3-pairs-2027",
  "10-trading-skills-before-2027-rules-at-28-vs-18-psychology-60-day-plan",
  "forex-gold-trading-guide-malayalam-kerala-2027",
  "forex-xauusd-funded-trading-gcc-uae-saudi-qatar-arabic-english-2027",
  "forex-gold-futures-funded-trading-usa-canada-states-provinces-2027",
  "myfundedfutures-vs-topstep-futures-prop-firm-evaluation-2026",
  "prop-firms-publish-all-rules-before-you-buy-hantec-rzr-audit-2026",
  "instant-funding-without-evaluations-fast-scaling-plans-2026",
  "delta-exchange-india-xauusd-paxg-sebi-realtime-risk-brokers-2026",
  "paid-forex-trading-community-funded-account-buyers-guide-2026",
  "best-forex-broker-claude-codex-api-raw-spreads-2026",
  "paid-prop-firms-100k-200k-scaling-funded-passing-community-2026",
  "how-to-trade-forex-fundamentals-central-banks-yield-spreads-ai-2026",
  "how-ai-is-used-in-trading-claude-code-vs-openai-codex-2026",
  "automated-trading-bots-by-country-usa-uk-uae-australia-canada-2026",
  "multi-agent-ai-trading-team-claude-87-accuracy-56-agents-audit-2026",
  "automate-tradingview-24-7-no-vps-6-steps-5-free-quant-repos-2026",
  "self-healing-ai-trading-bot-1989-ideas-claude-code-day-trader-2026",
  "best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026",
  "simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026",
  "5am-crt-msnr-6-level-liquidity-map-daily-bias-fakeouts-xauusd-2027",
  "trading-terms-forex-sessions-killzones-free-tradingview-tools-2027",
  "ai-trading-desk-laptop-13-github-repos-self-improving-bot-2027",
  "algo-trading-prop-firms-free-grok-bots-claude-9000-strategies-audit-2027",
  "forex-insights-live-funded-account-how-it-works-kannada-tamil-telugu-hindi-2026",
  "prop-firm-passing-strategy-cpi-one-trade-ea-bot-umar-punjabi-fundednext-2026",
  "funded-account-in-india-meaning-price-free-challenge-2026",
  "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
  "how-to-trade-xauusd-for-beginners",
  "fundingpips-rules-explained-challenge-rewards-pdf-checklist",
  "prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026",
  "volume-profile-lvn-vs-fvg-orb-retest-fibonacci-liquidity-ict-2027",
  "forex-basics-spread-bid-ask-100-gold-leverage-psychology-india-gcc-2027",
  "how-to-pass-100k-funded-account-coaching-kerala-india-2026",
  "forex-trading-mentor-courses-youtube-vs-live-coaching-1000-capital-2026",
  "best-global-forex-crypto-trading-communities-gcc-india-kerala-2026",
  "which-funded-account-to-buy-forex-crypto-passing-service-guide-2026",
  "safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026",
  "best-funded-account-brokers-prop-firms-vs-forex-brokers-2026",
  "best-forex-pairs-to-trade-eurusd-gbpusd-usdjpy-gbpjpy-xauusd-2026",
  "instant-funding-tier-list-funded-account-guide-2026",
  "forex-trading-community-groups-signals-mentor-india-2026",
  "consistency-rule-funded-account",
  "ftmo-terms-guide-indian-traders-2026",
  "how-to-use-claude-ai-for-xauusd-trading",
  "automatic-stock-trading-with-claude",
  "free-funded-accounts-india",
  "kerala-forex-trading-malayalam-tax-mt5-community-guide-2026",
  "funded-firm-3-0-review-shark-funded-strike-60-second-payout-india-2026",
  "trading-platforms-india-beginners",
  "alpha-capital-rules-eligibility-payout-guide-2026",
  "best-forex-funded-account-india-uk-usa-kerala-reddit-2026",
  "is-funded-account-a-scam",
  "funded-account-payout-rejection-reasons",
  "wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026",
  "us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026",
  "nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026",
  "nasdaq-23-hour-trading-hours-december-2026-ist-gcc-mnq-guide",
  "nasdaq-mnq-futures-funded-account-india-gcc-usa-2026",
  "pass-funded-account-in-3-days-3-trades-8-accounts-strategy-2026",
  "funded-account-malayalam-guide-challenge-passing-kerala-2026",
  "daily-google-meet-live-trading-stream-funded-account-community",
  "best-futures-prop-firms-2026-chronos-funding-topstep-rules-payouts",
];
const TOP_RANKED_INDEX = new Map(
  TOP_RANKED_SLUGS.map((slug, idx) => [slug, idx]),
);

export default async function InsightsPage() {
  const allPosts = await getBlogSummaries();
  const topPosts: typeof allPosts = [];
  const otherPosts: typeof allPosts = [];
  for (const post of allPosts) {
    if (isConsolidatedBlogSlug(post.slug)) continue;
    if (TOP_RANKED_INDEX.has(post.slug)) {
      topPosts.push(post);
    } else {
      otherPosts.push(post);
    }
  }
  topPosts.sort(
    (a, b) =>
      (TOP_RANKED_INDEX.get(a.slug) ?? 999) -
      (TOP_RANKED_INDEX.get(b.slug) ?? 999),
  );
  const posts = [...topPosts, ...otherPosts];
  const featured =
    posts.find((x) => x.slug === "top-10-prop-firms-funded-accounts-compared") ??
    posts.find((x) => x.featured) ??
    posts[0];
  const searchablePosts: SearchableBlogItem[] = posts.map((post, index) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: Array.isArray(post.tags)
      ? post.tags.filter((tag) => !/^campaign-day-\d{2}$/i.test(tag))
      : [],
    authorName:
      post.publication_mode === "automated" ? "MARKOS" : post.author_name,
    readingTime: post.reading_time,
    updatedAt: post.updated_at,
    heroImage: blogHeroImage(post),
    featured: post.featured,
    rankIndex: index,
  }));
  const insightsFaqs = [
    ...practicalGuides.map((g) => ({ q: g.question, a: g.answer })),
    ...indiaSearchGuides.map((g) => ({ q: g.question, a: g.answer })),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/insights")}#collection`,
        name: "MARKOS Funded Account, Prop Firm & Forex Trading Guides",
        description:
          "Evidence-led global and regional research guides covering what a funded account is, real $29-$540 prop costs, funded account brokers, major forex pairs, and drawdown risk math.",
        url: absoluteUrl("/insights"),
        inLanguage: "en",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: post.title,
            url: absoluteUrl(`/insights/${post.slug}`),
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/insights")}#faq`,
        mainEntity: insightsFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>MARKOS / INSIGHTS · 2026 RESEARCH LIBRARY</p>
          <h1 className={styles.title}>
            FUNDED ACCOUNT, PROP FIRM{" "}
            <br />
            &amp; FOREX GUIDES.
          </h1>
          <p className={styles.lede}>
            Evidence-led global and regional guides to best funded accounts,
            funded account brokers, major forex pairs (EURUSD, GBPUSD, USDJPY,
            XAUUSD), and prop-firm drawdown rules. Understand the terms, define
            your 0.5% risk cap, and never chase blind tips.
          </p>
          <div className={local.principles} aria-label="Editorial principles">
            <span>PROCESS OVER IMPULSE</span>
            <span>PRIMARY SOURCES</span>
            <span>NO GUARANTEED RETURNS</span>
          </div>
          <div className={local.intentLinks} aria-label="Explore MARKOS">
            <Link href="/trading-community">
              UNDERSTAND THE COMMUNITY <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/trading-education">
              SEE EDUCATION TOPICS <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
        <section
          className={`${styles.section} ${posts.length === 0 ? local.noPosts : ""}`}
        >
          {posts.length > 0 ? (
            <InsightsExplorer
              posts={searchablePosts}
              featuredSlug={featured?.slug ?? null}
              featuredSlot={
                featured ? (
                  <Link
                    className={local.featured}
                    href={`/insights/${featured.slug}`}
                  >
                    <div className={local.featuredCopy}>
                      <span className={local.kicker}>
                        {featured.category} / FEATURED GUIDE
                      </span>
                      <h2>{featured.title}</h2>
                      <p>{featured.excerpt}</p>
                      <div className={local.metaRow}>
                        <small>
                          BY{" "}
                          {(featured.publication_mode === "automated"
                            ? "MARKOS"
                            : featured.author_name
                          ).toUpperCase()}{" "}
                          · {featured.reading_time} MIN READ ·{" "}
                          {new Date(featured.updated_at).toLocaleDateString(
                            "en-IN",
                          )}
                        </small>
                        <span className={local.readCue}>READ FULL GUIDE ↗</span>
                      </div>
                    </div>
                    {blogHeroImage(featured) && (
                      <div className={local.featuredMedia}>
                        <Image
                          src={blogHeroImage(featured) as string}
                          alt={featured.title}
                          width={1600}
                          height={900}
                          preload
                          sizes="(max-width: 767px) 100vw, 48vw"
                        />
                      </div>
                    )}
                  </Link>
                ) : null
              }
              partnerSlot={
                FEATURED_PARTNER ? (
                  <aside
                    className={local.partnerStrip}
                    aria-label="Start your funded account via MARKOS partner link"
                  >
                    <div>
                      <span className={local.partnerEyebrow}>
                        VERIFIED FUNDED ACCOUNT PARTNER · INDIA · KERALA · GCC ·
                        UK · USA
                      </span>
                      <h2>
                        Ready to take your funded account? Use the official
                        MARKOS partner link + live mentor desk.
                      </h2>
                      <p>
                        Start your {FEATURED_PARTNER.name} challenge through our
                        verified link, then message our mentors on WhatsApp (+91
                        91875 87488) to build your 0.5% risk plan before placing
                        your first trade.
                      </p>
                      <small>
                        Partner disclosure: MARKOS may earn a commission on
                        partner links at zero extra cost to you. Always read the
                        prop firm&apos;s written rules first.
                      </small>
                    </div>
                    <div className={local.partnerButtons}>
                      <a
                        className={local.partnerPrimary}
                        href={FEATURED_PARTNER.url}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                      >
                        START FUNDED ACCOUNT (
                        {FEATURED_PARTNER.name.toUpperCase()}) ↗
                      </a>
                      <WhatsAppLink
                        className={local.partnerWhatsapp}
                        href={getWhatsAppUrl(
                          "Hi MARKOS, I'm on your Insights page and want your live strategy checklist and funded-account mentor desk details.",
                        )}
                        placement="insights-hub-strip"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <WhatsAppIcon size={16} />
                        <span>GET STRATEGY ON WHATSAPP</span>
                      </WhatsAppLink>
                    </div>
                  </aside>
                ) : null
              }
            />
          ) : null}

          <section className={local.guideHub} aria-labelledby="guide-title">
            <header>
              <div>
                <span>MARKOS FIELD NOTES / INDIA</span>
                <h2 id="guide-title">PRACTICAL ANSWERS. CLEAR RISK.</h2>
              </div>
              <p>
                Start with the question, understand the limits, then verify the
                current rules that apply to you. These educational guides are
                written for Indian traders, not as personalised financial advice.
              </p>
            </header>
            <div className={local.guideGrid}>
              {practicalGuides.map((guide, index) => (
                <article className={local.guideCard} key={guide.category}>
                  <div className={local.guideTopline}>
                    <span>{guide.category}</span>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{guide.question}</h3>
                  <p>{guide.answer}</p>
                  <Link href={guide.href}>
                    {guide.action} <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
            <aside className={local.indiaContext}>
              <div>
                <span>INDIA / INVESTOR CONTEXT</span>
                <h3>
                  Good market information starts with the right questions.
                </h3>
              </div>
              <p>
                SEBI&apos;s 2025 Investor Survey reports that market insights
                were an information need for 81% of surveyed investors; risk
                factors were named by 35%. These are survey findings, not
                keyword-volume data or a prediction of returns. Use them as a
                reminder to examine both opportunity and downside.
              </p>
              <a
                href="https://www.sebi.gov.in/sebi_data/commondocs/jan-2026/Investor%20Survey%202025%20Main%20Report.pdf"
                target="_blank"
                rel="noreferrer"
              >
                READ SEBI&apos;S INVESTOR SURVEY{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </aside>
          </section>

          <section
            className={local.guideHub}
            aria-labelledby="india-guide-title"
          >
            <header>
              <div>
                <span>INDIA / SEARCH QUESTIONS</span>
                <h2 id="india-guide-title">
                  FOREX, FUTURES &amp; MARKET RULES
                </h2>
              </div>
              <p>
                Straight answers to common beginner questions, with official
                sources for rules that can change. Search suggestions show
                possible questions, not verified search volume or legal advice.
              </p>
            </header>
            <div className={local.guideGrid}>
              {indiaSearchGuides.map((guide) => (
                <article className={local.guideCard} key={guide.question}>
                  <div className={local.guideTopline}>
                    <span>INDIA / BEGINNER GUIDE</span>
                  </div>
                  <h3>{guide.question}</h3>
                  <p>{guide.answer}</p>
                  <a href={guide.href} target="_blank" rel="noreferrer">
                    {guide.label} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
            <p>
              Compare global written rules directly on our{" "}
              <Link href="/insights/top-10-prop-firms-funded-accounts-compared">
                Best Funded Accounts &amp; Top 10 Prop Firms (2026) comparison
              </Link>{" "}
              and{" "}
              <Link href="/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026">
                Best Funded Account Brokers guide
              </Link>{" "}
              before risking any evaluation fee.
            </p>
          </section>

          <aside
            className={local.editorialNote}
            aria-label="Editorial standard"
          >
            <span>OUR STANDARD</span>
            <p>
              MARKOS separates fact, interpretation, educational examples, and
              opinion. Nothing here is personalised investment, legal, or tax
              advice. Verify current rules with the relevant regulator,
              exchange, provider, or qualified professional.
            </p>
            <div>
              <Link href="/risk-disclosure">READ THE RISK DISCLOSURE →</Link>
              <Link href="/editorial-standards">
                AUTHORSHIP &amp; CORRECTIONS →
              </Link>
            </div>
          </aside>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

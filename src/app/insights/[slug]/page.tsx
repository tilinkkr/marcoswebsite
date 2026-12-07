import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { FundedRiskCalculator } from "@/components/insights/FundedRiskCalculator";
import {
  extractArticleSections,
  MarkdownArticle,
} from "@/components/insights/MarkdownArticle";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import {
  AUTHOR_REGISTRATION_DISCLOSURE,
  authorPath,
  bylineSlugForPost,
  getAuthor,
} from "@/lib/authors";
import { blogHeroImage, getBlog, getBlogSummaries } from "@/lib/blogs";
import {
  BLOG_CANONICAL_CONSOLIDATIONS,
  blogCanonicalUrl,
} from "@/lib/blog-sitemap";
import { extractFaqs } from "@/lib/faq";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getConciergeContext } from "@/lib/whatsapp-context";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import local from "./article.module.css";

// Cache rendered article HTML at the edge (ISR) instead of uncached SSR.
export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await getBlogSummaries();
  return posts.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlog((await params).slug);
  if (!post) return {};
  const socialImage = post.og_image ?? blogHeroImage(post);
  const canonical = blogCanonicalUrl(post);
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
      locale: "en_IN",
      ...(socialImage
        ? {
            images: [
              {
                url: absoluteUrl(socialImage),
                width: 1280,
                height: 720,
                alt: post.title,
              },
            ],
          }
        : {}),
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
      ...(socialImage
        ? {
            images: [
              {
                url: absoluteUrl(socialImage),
                width: 1280,
                height: 720,
                alt: post.title,
              },
            ],
          }
        : {}),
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
  const railContext = getConciergeContext(
    `/insights/${post.slug}`,
    post.title,
  );
  const faqPage = faqs.length
    ? [
        {
          "@type": "FAQPage",
          "@id": `${articleUrl}#faq`,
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
          ...cleanedTags.map((tag) => ({ "@type": "Thing", name: tag })),
        ],
        ...(post.source_urls.length ? { citation: post.source_urls } : {}),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "article p:first-of-type"],
        },
        articleSection: post.category,
        inLanguage:
          post.category === "KERALA & MALAYALAM" ? ["en-IN", "ml-IN"] : "en-IN",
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
          aria-label="Quick article navigation and free WhatsApp desk"
        >
          <WhatsAppLink
            className={local.quickLeadWa}
            href={getWhatsAppUrl(
              `Hi MARKOS, I am reading "${post.seo_title}". Can you send the free 0.5% prop-safe lot sheet and check my target prop firm rules?`,
            )}
            placement={`article-top-bar:${post.slug}`}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={16} />
            <span>Free 0.5% Lot Sheet &amp; Rule Check (WhatsApp)</span>
          </WhatsAppLink>
          <a className={local.quickLeadCalc} href="#risk-calculator">
            Free Lot-Size Calculator ↓
          </a>
          {faqSection ? (
            <a className={local.quickLeadCourse} href={`#${faqSection.id}`}>
              Jump to FAQs ↓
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
                <FundedRiskCalculator
                  slug={post.slug}
                  category={post.category}
                />
              }
              preFaqSlot={
                <aside
                  className={local.preFaqStrip}
                  aria-label="Free 60-second prop firm rule check on WhatsApp"
                >
                  <div>
                    <span className={local.preFaqEyebrow}>
                      FREE 60-SECOND RULE CHECK · ZERO PAID SIGNALS
                    </span>
                    <h3>
                      Don&apos;t lose ₹2,500 to ₹9,000 on a hidden prop-firm
                      trap
                    </h3>
                    <p>
                      Send your target prop firm and account size on WhatsApp.
                      Our desk checks daily equity reset, consistency caps, and
                      payout rails free in English or Malayalam.
                    </p>
                  </div>
                  <WhatsAppLink
                    className={local.preFaqCta}
                    href={getWhatsAppUrl(
                      `Hi MARKOS, before I pay for a funded challenge, can you do a free 60-second rule check on my target prop firm (daily drawdown, consistency & payout rail)?`,
                    )}
                    placement={`article-prefaq:${post.slug}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon size={17} />
                    <span>Check My Prop Firm Free</span>
                  </WhatsAppLink>
                </aside>
              }
            />
          </article>
          <aside
            className={local.stickyRail}
            aria-label="Article sections and live WhatsApp desk"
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

            <div className={local.railCardWa}>
              <span className={local.railBadge}>
                <span className={local.railDot} aria-hidden />
                LIVE DESK · EN / ML
              </span>
              <h2>Ask a mentor free</h2>
              <p>Quick rule check or daily Google Meet access on WhatsApp.</p>
              <div className={local.railQuestionList}>
                {railContext.questions.slice(0, 2).map((item, idx) => (
                  <WhatsAppLink
                    key={item.label}
                    className={local.railQuestionChip}
                    href={getWhatsAppUrl(item.message)}
                    placement={`article-rail-q${idx + 1}:${post.slug}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden>↗</span>
                  </WhatsAppLink>
                ))}
              </div>
              <WhatsAppLink
                className={local.railGlassWa}
                href={getWhatsAppUrl(railContext.defaultMessage)}
                placement={`article-rail:${post.slug}`}
                data-whatsapp-primary
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={16} />
                <span>Chat on WhatsApp</span>
              </WhatsAppLink>
            </div>

            {FEATURED_PARTNER ? (
              <div className={local.railCardPartner}>
                <span className={local.railBadgeRed}>
                  VERIFIED PARTNER
                </span>
                <h3>Start via {FEATURED_PARTNER.name}</h3>
                <p>
                  Open your challenge cleanly, then verify drawdown rules with
                  our desk.
                </p>
                <a
                  className={local.railRedBtn}
                  href={FEATURED_PARTNER.url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                >
                  OPEN {FEATURED_PARTNER.name.toUpperCase()} ↗
                </a>
                <small>
                  Disclosed affiliate link · zero extra cost to you.
                </small>
              </div>
            ) : null}
          </aside>
        </div>

        <section
          className={local.whatsappBanner}
          aria-labelledby="article-whatsapp-title"
        >
          <div>
            <p className={local.whatsappEyebrow}>
              MARKOS LIVE DESK · KERALA, BENGALURU, MUMBAI &amp; GCC
            </p>
            <h2 id="article-whatsapp-title">
              Want a mentor to verify your prop-firm rules &amp; lot size free?
            </h2>
            <p>
              Message our desk on WhatsApp (+91 91875 87488) for a free 0.5%
              risk sheet, hidden-rule check, or daily Google Meet timings (EN /
              ML), or open a clean evaluation via our verified{" "}
              {FEATURED_PARTNER?.name ?? "partner"} link.
            </p>
          </div>
          <div className={local.whatsappActions}>
            <WhatsAppLink
              className={local.whatsappPrimary}
              href={getWhatsAppUrl(
                `Hi MARKOS, I finished reading "${post.seo_title}". Please send the free 0.5% prop-safe lot sheet and share your daily Google Meet desk timings.`,
              )}
              placement={`article:${post.slug}`}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={18} />
              <span>GET FREE LOT SHEET ON WHATSAPP</span>
            </WhatsAppLink>
            {FEATURED_PARTNER ? (
              <a
                className={local.partnerBannerPrimary}
                href={FEATURED_PARTNER.url}
                target="_blank"
                rel="sponsored noopener noreferrer"
              >
                START FUNDED ACCOUNT ({FEATURED_PARTNER.name.toUpperCase()}) ↗
              </a>
            ) : null}
          </div>
        </section>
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
          aria-label="Related guides and global city hubs"
        >
          <span>POPULAR GUIDES &amp; REGIONAL HUBS:</span>
          <Link href="/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026">
            Wall Street 23/5: Nasdaq &amp; NYSE Arca FAQ
          </Link>
          <Link href="/insights/us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026">
            23/5 Nasdaq Prop Firm Rules &amp; 5 Tips
          </Link>
          <Link href="/insights/nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026">
            Nasdaq Futures Live (NQ/MNQ Chart &amp; Stream)
          </Link>
          <Link href="/insights/how-to-use-claude-ai-for-xauusd-trading">
            Use Claude AI for XAUUSD &amp; Funded Trading
          </Link>
          <Link href="/insights/funded-account-kaise-buy-kare-upi-binance-usdt-inr-no-bank-freeze-2026">
            Buy Funded Account (UPI/No Bank Freeze)
          </Link>
          <Link href="/insights/funded-firm-3-0-review-shark-funded-strike-60-second-payout-india-2026">
            Funded Firm 3.0, Shark Strike &amp; 60s Payouts
          </Link>
          <Link href="/insights/smc-strategy-to-get-funded-xauusd-3-step-south-india-guide-2026">
            3-Step SMC XAUUSD Strategy
          </Link>
          <Link href="/insights/why-you-keep-failing-funded-accounts-got-funded-single-account-payouts-2026">
            Why You Keep Failing &amp; Consistent Payouts
          </Link>
          <Link href="/insights/forex-trading-beginners-full-course-malayalam-india-funded-vs-broker-2026">
            Forex Beginners Full Course
          </Link>
          <Link href="/insights/funded-account-malayalam-guide-challenge-passing-kerala-2026">
            Funded Account Malayalam Guide
          </Link>
          <Link href="/insights/best-forex-funded-account-india-uk-usa-kerala-reddit-2026">
            Funded Account Company List
          </Link>
          <Link href="/kerala">Best Forex Community in Kerala</Link>
          <Link href="/trading-community">Best Trading Group in Kerala</Link>
          <Link href="/trading-education">Best Course for Trading in Kerala</Link>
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
                {post.source_urls.map((source, index) => (
                  <li key={source}>
                    <a href={source} target="_blank" rel="noreferrer noopener">
                      Source {index + 1}: {new URL(source).hostname}
                    </a>
                  </li>
                ))}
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

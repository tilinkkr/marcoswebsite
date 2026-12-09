import type { Metadata } from "next";
import { ArrowUpRight, Play, Radio } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import styles from "@/app/public-pages.module.css";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { absoluteUrl, safeJsonLd } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import local from "./social.module.css";

const YOUTUBE_CHANNEL_URL = "https://youtube.com/@topctraderr";
const INSTAGRAM_URL = "https://www.instagram.com/topctrader";

function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

type ProofVideo = {
  id: string;
  title: string;
  url: string;
  embedUrl: string;
  thumbnail: string;
  badge: string;
  isLive: boolean;
  meta: string;
  summary: string;
  uploadDate: string;
};

const PROOF_VIDEOS: readonly ProofVideo[] = [
  {
    id: "aZNTPMO4vkY",
    title: "MNQ Futures Live Trading | New York Session Live Market Analysis",
    url: "https://www.youtube.com/live/aZNTPMO4vkY",
    embedUrl: "https://www.youtube.com/embed/aZNTPMO4vkY",
    thumbnail: "/images/social/yt-aZNTPMO4vkY.jpg",
    badge: "LIVE NY SESSION",
    isLive: true,
    meta: "MNQ FUTURES · LIVE STREAM · TOPCTRADER",
    summary:
      "Real-time New York session NASDAQ (MNQ) futures market analysis, key liquidity levels, and disciplined execution commentary.",
    uploadDate: "2026-12-01T14:30:00Z",
  },
  {
    id: "aClIV1hsVSg",
    title: "Tradovate Tutorial for Beginners: Easy Setup & Quick Access (Malayalam)",
    url: "https://youtu.be/aClIV1hsVSg",
    embedUrl: "https://www.youtube.com/embed/aClIV1hsVSg",
    thumbnail: "/images/social/yt-aClIV1hsVSg.jpg",
    badge: "MALAYALAM GUIDE",
    isLive: false,
    meta: "TRADOVATE SETUP · FUTURES · MALAYALAM",
    summary:
      "Step-by-step Malayalam walkthrough showing Kerala and GCC futures beginners how to configure Tradovate cleanly before trade #1.",
    uploadDate: "2026-11-28T10:00:00Z",
  },
  {
    id: "dPEALCNsuoU",
    title: "How to Connect Your Trading Account to TradingView in 3 Minutes (Malayalam)",
    url: "https://youtu.be/dPEALCNsuoU",
    embedUrl: "https://www.youtube.com/embed/dPEALCNsuoU",
    thumbnail: "/images/social/yt-dPEALCNsuoU.jpg",
    badge: "MALAYALAM GUIDE",
    isLive: false,
    meta: "TRADINGVIEW LINK · 3-MIN SETUP · MALAYALAM",
    summary:
      "Quick 3-minute Malayalam tutorial to connect your funded or futures trading account directly to TradingView charts for clean execution.",
    uploadDate: "2026-11-25T10:00:00Z",
  },
];

export const metadata: Metadata = {
  title: {
    absolute: "Official Social Channels & Live Trading Video Proof | MARKOS",
  },
  description:
    "Watch verified MARKOS & Topctrader live MNQ futures sessions, Tradovate & TradingView Malayalam tutorials on YouTube (@topctraderr) and Instagram (@topctrader).",
  alternates: { canonical: "/social" },
  openGraph: {
    title: "Official Social Channels & Live Trading Video Proof | MARKOS",
    description:
      "Watch real MNQ futures New York session live streams and Malayalam Tradovate/TradingView tutorials from our desk.",
    url: "/social",
    images: [
      {
        url: "/images/social/yt-aZNTPMO4vkY.jpg",
        width: 1280,
        height: 720,
        alt: "MARKOS & Topctrader Live MNQ Futures New York Session Stream",
      },
    ],
  },
};

export default function SocialPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl("/social#page"),
        url: absoluteUrl("/social"),
        name: "MARKOS Official Social Channels & Live Trading Video Proof",
        description:
          "Verified YouTube live streams, Malayalam Tradovate and TradingView setup tutorials, and official Instagram handle for MARKOS.",
        inLanguage: "en",
        isPartOf: { "@id": absoluteUrl("/#website") },
        about: { "@id": absoluteUrl("/#organization") },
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
            name: "Social & Video Proof",
            item: absoluteUrl("/social"),
          },
        ],
      },
      ...PROOF_VIDEOS.map((video) => ({
        "@type": "VideoObject",
        name: video.title,
        description: video.summary,
        thumbnailUrl: [absoluteUrl(video.thumbnail)],
        uploadDate: video.uploadDate,
        contentUrl: video.url,
        embedUrl: video.embedUrl,
        publisher: { "@id": absoluteUrl("/#organization") },
      })),
    ],
  };

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>MARKOS / SOCIAL &amp; VIDEO PROOF</p>
          <h1 className={styles.title}>
            WATCH THE DESK.
            <br />
            VERIFY THE WORK.
          </h1>
          <p className={styles.lede}>
            No edited profit screenshots. Watch our live New York session MNQ
            futures streams, Malayalam Tradovate and TradingView setup guides,
            and daily market breakdowns across our verified YouTube and
            Instagram channels.
          </p>

          <div className={local.heroActions}>
            <a
              className={local.ytBtn}
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <YouTubeIcon size={16} />
              <span>YouTube (@topctraderr)</span>
              <ArrowUpRight size={14} aria-hidden />
            </a>
            <a
              className={local.igBtn}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={15} />
              <span>Instagram (@topctrader)</span>
              <ArrowUpRight size={14} aria-hidden />
            </a>
            <WhatsAppLink
              className={local.waBtn}
              href={getWhatsAppUrl(
                "Hi MARKOS, I watched your videos on the Social page and want to ask about your live trading desk and Malayalam classes.",
              )}
              placement="social-hero"
            >
              <WhatsAppIcon size={15} />
              <span>Ask on WhatsApp</span>
            </WhatsAppLink>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>OFFICIAL CHANNELS</p>
            <h2>Verified Social Handles</h2>
          </div>
          <div className={local.channelGrid}>
            <a
              className={local.channelCard}
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={local.channelHead}>
                <span className={`${local.platformTag} ${local.platformTagYt}`}>
                  <YouTubeIcon size={14} />
                  YOUTUBE CHANNEL
                </span>
                <span className={local.handleBadge}>@topctraderr</span>
              </div>
              <h2>Live MNQ Futures &amp; Malayalam Setup Tutorials</h2>
              <p>
                Full New York session live streams, Tradovate onboarding, and
                TradingView execution guides recorded directly from our desk.
              </p>
              <span className={local.channelCta}>
                OPEN YOUTUBE CHANNEL <ArrowUpRight size={13} aria-hidden />
              </span>
            </a>

            <a
              className={local.channelCard}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className={local.channelHead}>
                <span className={local.platformTag}>
                  <InstagramIcon size={14} />
                  INSTAGRAM
                </span>
                <span className={local.handleBadge}>@topctrader</span>
              </div>
              <h2>Daily Desk Clips, Funded Account Reels &amp; Risk Proof</h2>
              <p>
                Short Malayalam and English funded account reels, real forex
                execution breakdowns, drawdown discipline, and honest
                behind-the-scenes desk clips (zero fake payout certificates).
              </p>
              <span className={local.channelCta}>
                FOLLOW ON INSTAGRAM <ArrowUpRight size={13} aria-hidden />
              </span>
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>VIDEO PROOF GALLERY</p>
            <h2>Live Streams &amp; Malayalam Tutorials</h2>
          </div>
          <div className={local.videoGrid}>
            {PROOF_VIDEOS.map((video) => (
              <a
                key={video.id}
                className={local.videoCard}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={local.thumbWrap}>
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={1280}
                    height={720}
                    className={local.thumbImg}
                    sizes="(max-width: 767px) 100vw, (max-width: 960px) 50vw, 33vw"
                  />
                  <span className={local.thumbShade} aria-hidden />
                  <span
                    className={`${local.videoBadge} ${
                      video.isLive ? local.badgeLive : local.badgeGuide
                    }`}
                  >
                    {video.isLive ? <Radio size={11} aria-hidden /> : null}
                    {video.badge}
                  </span>
                  <span className={local.playCircle} aria-hidden>
                    <Play size={15} fill="currentColor" />
                  </span>
                </div>
                <div className={local.videoBody}>
                  <span className={local.videoMeta}>{video.meta}</span>
                  <h3>{video.title}</h3>
                  <p>{video.summary}</p>
                  <div className={local.videoFooter}>
                    <span>WATCH ON YOUTUBE</span>
                    <ArrowUpRight size={14} aria-hidden />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={local.proofStrip}>
            <div className={local.proofStripCopy}>
              <p className={styles.label}>LIVE GOOGLE MEET DESK</p>
              <h2>Want to watch our next New York session live with Q&amp;A?</h2>
              <p>
                Message our Kerala &amp; GCC mentors on WhatsApp (+91 91875
                87488) to ask for today&apos;s weekday live stream timing, our{" "}
                <Link href="/insights/nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026">
                  Nasdaq futures live today (NQ/MNQ real-time chart &amp; stream
                  guide)
                </Link>
                , our{" "}
                <Link href="/insights/us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026">
                  23/5 Nasdaq prop-firm rules &amp; 5 tips
                </Link>
                , our{" "}
                <Link href="/insights/nasdaq-mnq-futures-funded-account-india-gcc-usa-2026">
                  MNQ futures &amp; Order Flow playbook
                </Link>
                , or our{" "}
                <Link href="/insights/how-to-link-funded-account-tradingview-mt5-tradovate">
                  written Tradovate &amp; TradingView setup guide
                </Link>
                .
              </p>
            </div>
            <WhatsAppLink
              className={local.waBtn}
              href={getWhatsAppUrl(
                "Hi MARKOS, I watched your YouTube videos and want to join the next live session or ask a question about Tradovate / TradingView setup.",
              )}
              placement="social-footer-cta"
            >
              <WhatsAppIcon size={15} />
              <span>Chat on WhatsApp</span>
            </WhatsAppLink>
          </div>
          <p className={styles.legal}>
            Educational market analysis and platform tutorials only, not
            SEBI-registered investment advice. Trading futures, forex, and
            funded evaluations involves real risk of loss.
          </p>
        </section>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
    </div>
  );
}

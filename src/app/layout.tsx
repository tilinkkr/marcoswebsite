import type { Metadata } from "next";

import { SiteTelemetryBridge } from "@/components/analytics/SiteTelemetryBridge";
import { LenisProvider } from "@/components/animations/lenis-provider";
import { CookieConsentBanner } from "@/components/layout/CookieConsentBanner";
import { CourseAccessSheet } from "@/components/layout/CourseAccessSheet";
import { MobileThumbNav } from "@/components/layout/MobileThumbNav";
import { RouteBackButton } from "@/components/layout/RouteBackButton";
import { RouteProgressBar } from "@/components/layout/RouteProgressBar";
import { WhatsAppConcierge } from "@/components/layout/WhatsAppConcierge";
import { ibmPlexMono, ibmPlexSans, manrope, spaceGrotesk } from "@/lib/fonts";
import { safeJsonLd, SITE_NAME, SITE_URL } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MARKOS | Funded Accounts & Daily Live Trading Desk",
    template: "%s | MARKOS",
  },
  description:
    "MARKOS: $10K-$100K funded account buyer guides, paid live forex courses (India, Bangalore, Kerala & GCC), 12 free pre-funded modules & 0.5% risk desk.",
  applicationName: "MARKOS",
  metadataBase: new URL(SITE_URL),
  category: "finance",
  icons: {
    icon: [
      { url: "/images/brand/markos-logo-google.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "MARKOS",
    "best funded accounts",
    "funded account broker",
    "forex trading community",
    "major forex pairs EURUSD GBPUSD XAUUSD",
    "prop firm rules 2026",
    "daily live Google Meet trading desk",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: ["en_GB", "en_AU", "en_CA", "en_IN"],
    images: [
      {
        url: "/images/brand/markos-og.jpg",
        width: 1200,
        height: 630,
        alt: "MARKOS Funded Account & Daily Live Trading Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/brand/markos-og.jpg"],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/images/brand/markos-logo.png`,
        contentUrl: `${SITE_URL}/images/brand/markos-logo.png`,
        width: 900,
        height: 299,
        caption: "MARKOS Official Trading Community Logo",
      },
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/markos-logo-google.png`,
        width: 512,
        height: 512,
        caption: "MARKOS Emblem",
      },
      // Spellings people search for (Search Console): markos, marcos,
      // team markos, markos market.
      alternateName: [
        "Markos",
        "Marcos",
        "Team MARKOS",
        "MARKOS Market",
        "MARKOS Trading Community",
        "MARKOS Kerala",
        "MARKOS Funded Account Community",
      ],
      description:
        "MARKOS is a Kerala-founded forex, gold (XAUUSD), NASDAQ (MNQ) and funded-account trading education community serving traders across India, the GCC, UK, USA, Canada and Australia with weekday Google Meet live streams and disciplined risk management.",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      member: [
        { "@id": `${SITE_URL}/team/authors/rahul-raja#person` },
        { "@id": `${SITE_URL}/team/authors/linu-babu#person` },
        { "@id": `${SITE_URL}/team/authors/tilin-bijoy#person` },
        { "@id": `${SITE_URL}/team/authors/sahal#person` },
      ],
      areaServed: [
        { "@type": "City", name: "Kochi" },
        { "@type": "City", name: "Ernakulam" },
        { "@type": "City", name: "Kozhikode" },
        { "@type": "City", name: "Malappuram" },
        { "@type": "City", name: "Thrissur" },
        { "@type": "City", name: "Thiruvananthapuram" },
        { "@type": "City", name: "Kannur" },
        { "@type": "City", name: "Kollam" },
        { "@type": "State", name: "Kerala" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "City", name: "Mumbai" },
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Pune" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Kolkata" },
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Kuwait" },
        { "@type": "Country", name: "Oman" },
        { "@type": "Country", name: "Bahrain" },
        { "@type": "City", name: "Dubai" },
        { "@type": "City", name: "Abu Dhabi" },
        { "@type": "City", name: "Riyadh" },
        { "@type": "City", name: "Doha" },
        { "@type": "City", name: "Kuwait City" },
        { "@type": "City", name: "Muscat" },
        { "@type": "City", name: "Manama" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "City", name: "London" },
        { "@type": "City", name: "Birmingham" },
        { "@type": "City", name: "Manchester" },
        { "@type": "City", name: "Leicester" },
        { "@type": "Country", name: "Germany" },
        { "@type": "City", name: "Berlin" },
        { "@type": "City", name: "Munich" },
        { "@type": "City", name: "Frankfurt" },
        { "@type": "Country", name: "Ireland" },
        { "@type": "City", name: "Dublin" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Australia" },
        { "@type": "City", name: "Melbourne" },
        { "@type": "City", name: "Sydney" },
        { "@type": "City", name: "Perth" },
        { "@type": "Country", name: "Canada" },
        { "@type": "City", name: "Toronto" },
        { "@type": "City", name: "Brampton" },
        { "@type": "City", name: "Vancouver" },
        { "@type": "Country", name: "New Zealand" },
        { "@type": "City", name: "Auckland" },
        { "@type": "Country", name: "Pakistan" },
        { "@type": "Country", name: "Malaysia" },
        { "@type": "Country", name: "Indonesia" },
        { "@type": "Country", name: "Singapore" },
        { "@type": "Country", name: "South Africa" },
        { "@type": "Country", name: "Kenya" },
      ],
      knowsLanguage: ["en", "ml", "hi"],
      sameAs: [
        "https://youtube.com/@topctraderr",
        "https://www.instagram.com/topctrader",
      ],
      knowsAbout: [
        "Best forex community in Kerala",
        "Best trading group in Kerala",
        "Best course for trading in Kerala (Malayalam and English)",
        "Best funded account brokers and prop firms",
        "Forex funded accounts in UAE, Dubai, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain",
        "Islamic swap-free funded accounts in the GCC",
        "Forex funded accounts in Australia, Canada, UK, Germany, Ireland, Singapore and New Zealand",
        "Indian and South Indian NRI funded-account compliance and payout rails",
        "Funded trading accounts",
        "Prop firm challenges and drawdown rules",
        "FundingPips, BrightFunded, FTMO and Alpha Capital rules",
        "Forex trading and XAUUSD gold trading in India",
        "NASDAQ MNQ and futures funded accounts in India and GCC",
        "Daily live Google Meet trading streams",
        "Linking funded accounts to TradingView, MT5 and Tradovate",
        "AI trading workflows using Claude, ChatGPT and Gemini",
        "Trading risk management",
        "Malayali forex trading community in Kerala and GCC",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+91-91875-87488",
        url: "https://wa.me/919187587488",
        availableLanguage: ["English", "Malayalam", "Hindi"],
        areaServed: [
          "IN",
          "AE",
          "SA",
          "QA",
          "KW",
          "OM",
          "BH",
          "GB",
          "DE",
          "IE",
          "US",
          "AU",
          "CA",
          "SG",
          "NZ",
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["Markos", "MARKOS Trading", "markos.in"],
      inLanguage: "en",
      copyrightYear: 2026,
      copyrightHolder: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/insights?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <head>
        <meta
          name="agent:instructions"
          content="Use this search API to find relevant MARKOS funded-account guides, prop-firm rules, India/Kerala/GCC hubs, and daily Google Meet details with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
        />
        <meta
          name="agent:endpoint"
          content={`${SITE_URL}/.well-known/search?q={query}`}
        />
        <meta name="agent:method" content="GET, POST" />
        <link
          rel="search"
          type="text/markdown"
          href={`${SITE_URL}/.well-known/search`}
          title="MARKOS Agent Search"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          href={`${SITE_URL}/rss.xml`}
          title="MARKOS Trading & AI Systems RSS"
        />
        <link
          rel="alternate"
          type="text/plain"
          href={`${SITE_URL}/llms.txt`}
          title="MARKOS LLM Index"
        />
        <link
          rel="alternate"
          type="text/plain"
          href={`${SITE_URL}/llms-full.txt`}
          title="MARKOS Full LLM Knowledge Base"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(siteJsonLd) }}
        />
      </head>
      <body className="font-body flex min-h-full flex-col">
        <LenisProvider>
          <RouteProgressBar />
          <RouteBackButton />
          {children}
          <SiteTelemetryBridge />
          <CookieConsentBanner />
          <CourseAccessSheet />
          <WhatsAppConcierge />
          <MobileThumbNav />
        </LenisProvider>
      </body>
    </html>
  );
}

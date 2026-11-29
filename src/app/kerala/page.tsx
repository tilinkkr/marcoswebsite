import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "../marketing.module.css";
import local from "../gcc/gcc.module.css";

const title = "Forex Trading Kerala & Malayalam WhatsApp Group";
const description =
  "Join MARKOS, Kerala's verified Malayalam & English forex WhatsApp group for Ernakulam, Malappuram, Kozhikode, Trivandrum & GCC traders. Live desk.";

export const metadata: Metadata = {
  title: { absolute: `${title} | MARKOS` },
  description,
  alternates: { canonical: "/kerala" },
  openGraph: {
    title: `${title} | MARKOS`,
    description,
    url: "/kerala",
    images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Kerala Trading Community" }],
  },
};

const districts = [
  {
    name: "Ernakulam & Kochi",
    href: "/india/kochi",
    note: "IT professionals and desk traders across Kakkanad, Infopark, Edappally and Marine Drive joining evening London-NY Google Meet sessions.",
  },
  {
    name: "Malappuram & Kozhikode",
    href: "/join",
    note: "Active Malabar & Gulf-corridor traders across Malappuram (Mallapuram), Perinthalmanna, Manjeri, Tirur and Calicut studying XAUUSD & prop-firm rules cleanly.",
  },
  {
    name: "Thrissur, Kannur & Palakkad",
    href: "/trading-education",
    note: "Structured Malayalam & English evening classes focused on 0.5% risk discipline, drawdown rules and journaling without Telegram signal hype.",
  },
  {
    name: "Thiruvananthapuram & Kollam",
    href: "/insights/funded-account-malayalam-guide-challenge-passing-kerala-2026",
    note: "Technopark engineers and full-time learners preparing step-by-step for funded account challenges in their own name.",
  },
] as const;

const faqs = [
  {
    q: "How do I join a genuine forex trading WhatsApp group in Kerala?",
    a: "Instead of posting public invite links that attract spam bots and fake signal sellers, MARKOS verifies every member through one direct WhatsApp message (+91 91875 87488). Our team explains the weekday Google Meet desk, Malayalam and English support, and membership details before adding you.",
  },
  {
    q: "Should I join a forex trading Mallu Telegram group or channel link?",
    a: "Be very careful with open Mallu forex Telegram groups and channels. Kerala Cyber Cell regularly warns about fake Telegram signal rooms asking for UPI deposits, account-management logins, or guaranteed daily returns. If you want peer accountability, verify the mentors by name and attend live screen-share reviews rather than blind Telegram calls.",
  },
  {
    q: "Is there a forex trading group for Ernakulam, Malappuram and Kozhikode traders?",
    a: "Yes. MARKOS is an active Indian and Kerala trading community with members across Ernakulam (Kochi), Malappuram, Kozhikode, Thrissur, Thiruvananthapuram, Kannur and Kollam, plus Malayalis working in Dubai, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain.",
  },
  {
    q: "Where can I learn a forex trading Malayalam course or live class?",
    a: "Visit our dedicated Trading Education page (/trading-education) for our structured Malayalam and English class format, or message +91 91875 87488 on WhatsApp to ask about the current weekday Google Meet schedule.",
  },
  {
    q: "Is there a funded account group in Kerala that helps pass challenges?",
    a: "Avoid any group offering paid account-passing services where someone logs into your account: prop firms detect IP/device sharing and cancel payouts. MARKOS is a live funded-account study group in Kerala where you learn 0.25% to 0.5% risk discipline and pass your evaluation honestly in your own name.",
  },
  {
    q: "Is forex trading legal in Kerala and India in 2026?",
    a: "Indian residents may trade regulated MCX Gold / GoldM futures and permitted INR currency pairs through SEBI-registered Indian brokers under RBI FEMA rules. Offshore retail margin apps sit outside SEBI oversight and many appear on the RBI Alert List. Simulated prop-firm evaluations are non-SEBI private evaluations; verify live country terms and consult a CA.",
  },
  {
    q: "Who teaches inside the MARKOS Kerala trading community?",
    a: "Rahul Raja (10+ years of live trading experience) leads trading mentorship and daily Google Meet reviews, Linu Babu handles prop-firm rule audits and operations, and Sahal leads technical tools and AI workflows. None is registered with SEBI as an investment adviser; MARKOS is strictly education and community.",
  },
];

export default function KeralaPage() {
  const whatsapp = getWhatsAppUrl(
    "Hi MARKOS, I'm from Kerala and want to join your Malayalam & English forex / funded-account WhatsApp community.",
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/kerala")}#webpage`,
        url: absoluteUrl("/kerala"),
        name: title,
        inLanguage: ["en", "ml"],
        about: [
          { "@type": "State", name: "Kerala" },
          { "@type": "City", name: "Ernakulam" },
          { "@type": "City", name: "Malappuram" },
          { "@type": "City", name: "Kozhikode" },
          { "@type": "Thing", name: "Forex trading community" },
          { "@type": "Thing", name: "Funded trading account" },
        ],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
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
            name: "Kerala Trading Community",
            item: absoluteUrl("/kerala"),
          },
        ],
      },
    ],
  };

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>
              MARKOS / KERALA &amp; MALAYALAM TRADING COMMUNITY
            </p>
            <h1>
              Forex trading community &amp; WhatsApp group in Kerala (Malayalam)
            </h1>
            <p className={styles.lede}>
              MARKOS is a transparent Kerala-based forex, gold (XAUUSD) and
              funded-account community serving Indian and Malayali traders across
              Ernakulam (Kochi), Malappuram, Kozhikode, Thrissur,
              Thiruvananthapuram, Kannur and the GCC. No fake Telegram signals:
              just daily live Google Meet reviews and 0.5% risk discipline.
            </p>
            <div className={local.ctaBand}>
              <WhatsAppLink
                className={local.whatsapp}
                href={whatsapp}
                placement="kerala-hero"
                target="_blank"
                rel="noreferrer"
                data-whatsapp-primary
              >
                <WhatsAppIcon size={17} />
                <span>Join Kerala WhatsApp Group (Free to Ask)</span>
              </WhatsAppLink>
              <Link className={styles.action} href="/trading-education">
                MALAYALAM COURSE &amp; CLASSES →
              </Link>
              {FEATURED_PARTNER ? (
                <a
                  className={styles.action}
                  href={FEATURED_PARTNER.url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                >
                  START FUNDED ACCOUNT ({FEATURED_PARTNER.name.toUpperCase()}) ↗
                </a>
              ) : null}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={local.malayalam} lang="ml">
            <span className={styles.label}>മലയാളത്തിൽ</span>
            <p>
              കേരളത്തിൽ വിശ്വസനീയമായ ഒരു ഫോറെക്സ് ട്രേഡിംഗ് WhatsApp ഗ്രൂപ്പും
              ഫണ്ടഡ് അക്കൗണ്ട് കമ്മ്യൂണിറ്റിയും തേടുകയാണോ? എറണാകുളം, മലപ്പുറം,
              കോഴിക്കോട്, തൃശൂർ, തിരുവനന്തപുരം തുടങ്ങി കേരളത്തിലെയും ഗൾഫിലെയും
              മലയാളി ട്രേഡർമാർക്കായി MARKOS ദിവസേന ലൈവ് Google Meet
              സെഷനുകളും 0.5% റിസ്ക് മാനേജ്മെന്റ് പരിശീലനവും നൽകുന്നു.
              വ്യാജ ടെലിഗ്രാം സിഗ്നലുകൾ ഒഴിവാക്കി ശരിയായ രീതിയിൽ പഠിക്കാൻ
              WhatsApp-ൽ മെസ്സേജ് ചെയ്യുക.
            </p>
          </div>

          <div className={styles.sectionHeader}>
            <p className={styles.label}>ACROSS KERALA DISTRICTS</p>
            <h2>
              Forex traders across Ernakulam, Malappuram, Kozhikode &amp;
              Trivandrum
            </h2>
          </div>
          <div className={local.countryGrid}>
            {districts.map((item) => (
              <Link key={item.name} className={local.countryCard} href={item.href}>
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>
              MALLU TELEGRAM GROUPS VS VERIFIED WHATSAPP COMMUNITY
            </p>
            <h2>
              Why we verify members on WhatsApp instead of posting public
              Telegram links
            </h2>
          </div>
          <p>
            Many Kerala traders first search for a{" "}
            <strong>forex trading Mallu Telegram group</strong>, a{" "}
            <strong>Telegram channel link</strong>, or an open{" "}
            <strong>forex trading group WhatsApp link</strong>. Public invite
            links get flooded by bots, fake account-recovery agents, and
            unregulated signal sellers that Kerala Cyber Cell regularly warns
            against. At MARKOS, every Indian and Malayali trader speaks directly
            with our real team on WhatsApp (+91 91875 87488) first, checks our
            weekday Google Meet schedule (6:30 PM to 9:30 PM IST), and joins a
            clean, moderated peer room.
          </p>
          <ul className={local.links}>
            <li>
              <Link href="/insights/funded-account-malayalam-guide-challenge-passing-kerala-2026">
                Funded Account Malayalam Guide [2026]: Challenge &amp; Safe
                Passing Rules
              </Link>
            </li>
            <li>
              <Link href="/insights/best-forex-funded-account-india-uk-usa-kerala-reddit-2026">
                Funded Account Company List [2026]: Best Prop Firms for India
                &amp; Kerala
              </Link>
            </li>
            <li>
              <Link href="/trading-education">
                Forex Trading Malayalam Course &amp; Live Classes (Syllabus &amp;
                Timings)
              </Link>
            </li>
            <li>
              <Link href="/insights/how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms">
                How to Trade XAUUSD (Gold) Legally in India: SEBI Apps &amp;
                FEMA Check
              </Link>
            </li>
            <li>
              <Link href="/india/kochi">
                Ernakulam &amp; Kochi Funded Trading Group Page
              </Link>
            </li>
            <li>
              <Link href="/gcc">
                Malayali Forex &amp; Funded-Account Traders in Dubai &amp; the
                GCC
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.label}>FUNDED ACCOUNT GROUP IN KERALA</p>
            <h2>Read this before paying any passing group in Kerala</h2>
          </div>
          <ul className={styles.benefits}>
            <li>
              Prop firms ban third-party login sharing and IP switching: paid
              &quot;passing groups&quot; get your funded payout rejected.
            </li>
            <li>
              Never send evaluation credentials, PAN/Aadhaar, or personal UPI
              &quot;release fees&quot; to anonymous Telegram admins.
            </li>
            <li>
              The only skill that survives after passing is 0.25% to 0.5% risk
              sizing, written invalidation, and daily loss discipline.
            </li>
            <li>
              On the MARKOS weekday Google Meet desk, you practice live market
              structure in English and Malayalam and pass in your own name.
            </li>
          </ul>

          <div className={local.faq}>
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <div className={local.ctaBand}>
            <WhatsAppLink
              className={local.whatsapp}
              href={whatsapp}
              placement="kerala-faq"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={17} />
              <span>Get the Verified MARKOS WhatsApp Group Access</span>
            </WhatsAppLink>
            <Link className={styles.action} href="/join">
              EXPLORE $100 FOUNDING PASS →
            </Link>
          </div>
          <p className={styles.legal}>
            Education and community only, not financial, legal or tax advice.
            MARKOS is not SEBI-registered. Trading carries substantial risk of
            loss; no challenge pass, payout or profit is promised.
          </p>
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

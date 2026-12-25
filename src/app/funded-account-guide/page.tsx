import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/app/public-pages.module.css";
import { FundedRiskCalculator } from "@/components/insights/FundedRiskCalculator";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { absoluteUrl, safeJsonLd, SITE_URL } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import local from "./funded-account-guide.module.css";

const PAGE_URL = absoluteUrl("/funded-account-guide");
const HERO_IMAGE = "/images/insights/funded-account-meaning-india-2026.jpg";
const PUBLISHED_AT = "2026-11-17T09:00:00.000Z";
const MODIFIED_AT = "2026-12-25T18:00:00.000Z";

const DEFINED_TERM_TEXT =
  "A funded account is a proprietary trading firm account stage unlocked after passing a written risk-and-profit evaluation (or buying an instant tier). Most retail funded stages remain simulated accounts that pay verified contractual 80% to 90% profit-split rewards when traders obey daily drawdown, max loss, and consistency rules.";

export const metadata: Metadata = {
  title: {
    absolute: "What Is a Funded Account? 2026 Cost ($29+), Rules & Truth",
  },
  description:
    "New to funded accounts? See what a funded account really is, exact $5K-$100K costs ($29-$540), static vs trailing traps, payout proof & free calculator.",
  alternates: { canonical: "/funded-account-guide" },
  openGraph: {
    title: "What Is a Funded Account? 2026 Cost ($29+), Rules & Truth",
    description:
      "New to funded accounts? See what a funded account really is, exact $5K-$100K costs ($29-$540), static vs trailing traps, payout proof & free calculator.",
    url: "/funded-account-guide",
    type: "article",
    locale: "en_US",
    publishedTime: PUBLISHED_AT,
    modifiedTime: MODIFIED_AT,
    authors: ["Linu Babu"],
    images: [
      {
        url: absoluteUrl(HERO_IMAGE),
        width: 1280,
        height: 720,
        alt: "What is a funded account: 2026 costs, drawdown rules, and payout calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is a Funded Account? 2026 Cost ($29+), Rules & Truth",
    description:
      "New to funded accounts? See what a funded account really is, exact $5K-$100K costs ($29-$540), static vs trailing traps, payout proof & free calculator.",
    images: [
      {
        url: absoluteUrl(HERO_IMAGE),
        width: 1280,
        height: 720,
        alt: "Funded account rules, drawdown mechanics, and evaluation guide",
      },
    ],
  },
};

const accountModels = [
  [
    "2-Step Static Evaluation",
    "$29-$540 (₹2,500-₹46,000)",
    "8% Phase 1 / 5% Phase 2",
    "5% Daily / 10% Static Max",
    "Usually none on standard tiers",
    "Disciplined forex, XAUUSD & beginner prop traders",
  ],
  [
    "1-Step Evaluation",
    "$45-$600 (₹3,800-₹51,000)",
    "10% single phase",
    "3%-4% Daily / 6% Trailing or Static",
    "Often 20%-40% best-day cap",
    "Experienced traders avoiding Phase 2 wait times",
  ],
  [
    "Instant / Direct Funding",
    "$95-$1,800+ (₹8,000-₹1.5L+)",
    "No eval target (5%-10% payout buffer)",
    "3%-4% Daily / 5%-6% Tight Trailing",
    "Strict 15%-25% consistency cap",
    "Small-test veterans; poor math for most beginners",
  ],
  [
    "CME Futures Evaluation",
    "$49-$165/mo + activation",
    "6% ($3,000 on $50K)",
    "EOD Trailing ($2,000 on $50K)",
    "30%-50% best-day + 5 winning days",
    "NASDAQ (MNQ/NQ) & Gold (MGC) futures traders",
  ],
  [
    "Broker-Backed Capital",
    "$0 eval ($500 live deposit) or $35+",
    "Live Edge Score / 8%-10% tier",
    "6%-10% Quarantine / Static",
    "Score or consistency-based",
    "Traders prioritizing regulated broker execution feeds",
  ],
] as const;

const drawdownTable = [
  [
    "Balance-Based Daily Loss (5%)",
    "Resets at server midnight on starting day balance; floating swings below the line still breach.",
    "$500 max daily drop from day start",
    "$2,500 max daily drop from day start",
    "Hard stop trading at -1.5% (-$150 / -$750)",
  ],
  [
    "Equity-Based Daily Loss (4%-5%)",
    "Calculates from the higher of starting balance or starting equity at rollover (punishes open overnight profit).",
    "Start $10,400 equity -> breach at $9,880",
    "Start $52,000 equity -> breach at $49,400",
    "Close open winners before server rollover",
  ],
  [
    "Static Max Drawdown (8%-10%)",
    "Fixed dollar floor locked below initial balance (never trails upward as you earn profit).",
    "Locked floor at $9,000",
    "Locked floor at $45,000",
    "0.25%-0.50% risk per trade (20-loss runway)",
  ],
  [
    "End-of-Day (EOD) Trailing",
    "Floor rises only after closing-bell realized gains, typically locking at initial balance once in profit.",
    "Day close $10,300 -> floor trails up $300",
    "Day close $51,000 -> floor trails up $1,000",
    "Lock gains cleanly; avoid late-day tilt",
  ],
  [
    "Intraday Trailing Equity",
    "Floor trails your highest unrealized open profit tick-by-tick; a normal pullback can fail a winning trade.",
    "Peak +$400 then pull back -> floor stays raised",
    "Peak +$1,500 then pull back -> floor stays raised",
    "Avoid on first funded account; scale out fast",
  ],
] as const;

const costBreakdown = [
  [
    "$5,000",
    "$29-$59 (₹2,500-₹5,000)",
    "Reset fee, swap/commission, payout min ($50-$100)",
    "$25 / trade (0.5%)",
    "$75 / day (1.5%)",
  ],
  [
    "$10,000",
    "$55-$109 (₹4,700-₹9,300)",
    "Card 2%-3.5% FX markup, news SL slippage",
    "$50 / trade (0.5%)",
    "$150 / day (1.5%)",
  ],
  [
    "$25,000",
    "$139-$249 (₹11,800-₹21,200)",
    "Inactivity breach (14-30d), platform add-ons",
    "$125 / trade (0.5%)",
    "$375 / day (1.5%)",
  ],
  [
    "$50,000",
    "$249-$349 (₹21,200-₹29,700) or $49/mo futures",
    "Futures activation ($125-$149), CME data fee",
    "$250 / trade (0.5%)",
    "$750 / day (1.5%)",
  ],
  [
    "$100,000",
    "$439-$599 (₹37,300-₹51,000)",
    "Consistency profit lock, weekend hold rules",
    "$500 / trade (0.5%)",
    "$1,500 / day (1.5%)",
  ],
] as const;

const comparison = [
  [
    "Account model",
    "Verify whether evaluation and funded stages are simulated or live, and exact reward-contract wording.",
  ],
  [
    "Loss rules",
    "Confirm daily and max drawdown formulas (balance vs equity, static vs trailing, floating P&L, and reset clock).",
  ],
  [
    "Completion",
    "Check minimum trading days, best-day consistency caps (15%-50%), inactivity limits (14-30d), and review windows.",
  ],
  [
    "Payout terms",
    "Audit first-payout wait days, profit split (80%-90%), payout caps, KYC timing, and written dispute routes.",
  ],
  [
    "Total cost",
    "Sum challenge fee, resets, activation fees, raw spread + commission per lot, and card FX markup before paying.",
  ],
  [
    "Country eligibility",
    "Verify live acceptance for your exact country (India, UAE/GCC, UK, US, EU, AU, CA) and working local payout rails.",
  ],
] as const;

const payoutRails = [
  [
    "Riseworks (Rise) -> Local Bank Wire",
    "1-3 business days after firm approval",
    "Passport/PAN KYC, contractor contract, bank e-FIRA/FIRC",
    "Cleanest documented audit trail for India & global traders",
  ],
  [
    "Direct SWIFT / SEPA / ACH / Wise",
    "1-4 business days",
    "Exact matching legal name, invoice + purpose code",
    "Low compliance friction; verify local bank inward wire fees",
  ],
  [
    "Regulated Broker Withdrawal",
    "1-2 business days",
    "Standard broker KYC + funding source match",
    "Strongest transparency (e.g., broker-backed capital tracks)",
  ],
  [
    "Audited USDC / Crypto Wallet",
    "Minutes to 24 hours",
    "On-chain hash + exchange compliance records",
    "Triggering 30% VDA tax in India if converted carelessly",
  ],
  [
    "Informal P2P USDT -> Personal UPI/IMPS",
    "Immediate (HIGH RISK)",
    "Unverified third-party counterparty funds",
    "Severe cyber-cell bank freeze risk (BNSS Sec 106) - AVOID",
  ],
] as const;

const questions = [
  {
    question: "What is a funded account and how does it work?",
    answer:
      "A funded account is a proprietary trading firm evaluation model where you prove risk discipline on a $5,000 to $200,000 simulated or live-backed account by hitting a written profit target without breaking daily or maximum loss limits. Once funded, you keep 80% to 90% of verified contractual profits while capping personal loss to the challenge fee.",
  },
  {
    question: "Are funded accounts legit or SEBI-registered in India?",
    answer:
      "Established international prop firms (BrightFunded, FTMO, FundingPips, The5ers, Alpha Capital, FundedNext) are private skill-evaluation businesses, NOT SEBI-registered Indian brokers. No online challenge-fee prop firm is SEBI-regulated; Indian residents must verify live country eligibility, use compliant bank-wire payout rails like Riseworks, and consult a Chartered Accountant on FEMA and ITR-3 reporting.",
  },
  {
    question: "What is the real pass rate for a funded account challenge?",
    answer:
      "Published industry audits show roughly 5% to 14% of evaluation attempts pass Phase 1 and Phase 2, around 7% of unique buyers ever reach Payout #1, and roughly 78% of mechanical failures happen from breaching the daily drawdown cap. Risking 0.25% to 0.50% per trade rather than 2% dramatically raises survival odds.",
  },
  {
    question: "Can you pass a funded account in 3 days or buy a passing service?",
    answer:
      "Rushing a 3-day pass usually trips minimum trading days, 20% to 40% consistency caps, or daily equity limits. Paid third-party passing services ($150 to $300) are a major payout trap: firms detect IP, device, MAC, and copy-trade clusters at Payout #1, banning the account and forfeiting both your evaluation fee and passing fee.",
  },
  {
    question: "What is the difference between static drawdown and trailing drawdown?",
    answer:
      "Static maximum drawdown locks your breach floor at a fixed dollar level below starting balance (such as $9,000 on a $10,000 account), so earned profit expands your safety cushion. Trailing drawdown moves your breach floor upward with your highest closed (EOD) or open unrealized (intraday) peak, punishing normal pullbacks.",
  },
  {
    question: "What does the consistency rule mean in a funded account?",
    answer:
      "A consistency rule caps how much of your total payout profit may come from any single trading day (typically 15% to 40%). If one big XAUUSD candle generates 60% of your profit on a 30% cap plan, withdrawals remain paused until additional steady sessions dilute that best day below 30%.",
  },
  {
    question: "Can I get a free funded account with no deposit?",
    answer:
      "Genuine free routes are strictly limited to official monthly prop-firm demo trading competitions (where top leaderboard winners receive challenge vouchers) and free 14-day practice trials. Never pay personal UPI release fees, activation charges, or KYC deposits to Telegram strangers promising an instant free funded account.",
  },
  {
    question: "Why do prop firms reject or delay funded-account payouts?",
    answer:
      "Most payout rejections stem from quantifiable rule breaks: exceeding a consistency cap, opening or closing SL/TP orders inside +/-2 to +/-5 minute high-impact news windows, third-party copy trading or VPN/IP anomalies, exceeding max lot/margin rules, or mismatched KYC/Riseworks legal names. Always request the exact contract clause in writing.",
  },
] as const;

export default function FundedAccountGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}#article`,
        headline: "Funded Account Guide (2026): Rules, Costs, Drawdown & Payouts",
        description: metadata.description,
        mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
        url: PAGE_URL,
        datePublished: PUBLISHED_AT,
        dateModified: MODIFIED_AT,
        inLanguage: "en",
        image: {
          "@type": "ImageObject",
          url: absoluteUrl(HERO_IMAGE),
          width: 1280,
          height: 720,
        },
        author: {
          "@type": "Person",
          "@id": `${absoluteUrl("/team/authors/linu-babu")}#person`,
          name: "Linu Babu",
          jobTitle: "Chief Financial Officer & Prop-Firm Compliance Lead",
          url: absoluteUrl("/team/authors/linu-babu"),
          worksFor: { "@id": `${SITE_URL}/#organization` },
        },
        reviewedBy: {
          "@type": "Person",
          "@id": `${absoluteUrl("/team/authors/rahul-raja")}#person`,
          name: "Rahul Raja",
          jobTitle: "Chief Operating Officer & Lead Trading Mentor",
          url: absoluteUrl("/team/authors/rahul-raja"),
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#funded-account-definition"],
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "DefinedTerm",
        "@id": `${PAGE_URL}#defined-term`,
        name: "Funded Account",
        alternateName: ["Funded Trading Account", "Prop Firm Funded Account"],
        description: DEFINED_TERM_TEXT,
        url: PAGE_URL,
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
            name: "Funded Account Guide",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: questions.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main className={styles.main}>
        <section className={[styles.hero, local.hero].join(" ")}>
          <p className={styles.eyebrow}>
            MARKOS / COMPLETE FUNDED ACCOUNT RULEBOOK (2026)
          </p>
          <h1 className={styles.title}>
            Funded Account Guide (2026): Rules, Costs, Drawdown &amp; Payouts
          </h1>
          <p className={styles.lede}>
            Compare how funded trading accounts actually work in 2026: 2-step vs
            1-step vs instant rules, static vs trailing drawdown formulas,
            USD/INR fees, payout rails, and our free 0.5% lot-size calculator.
            Educational research only, not a guarantee of passing or payout.
          </p>
          <p className={local.bylineMeta}>
            Last reviewed: December 21, 2026 · Written by{" "}
            <Link href="/team/authors/linu-babu">Linu Babu (CFO)</Link> ·
            Reviewed by{" "}
            <Link href="/team/authors/rahul-raja">
              Rahul Raja (COO &amp; Lead Trader)
            </Link>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <WhatsAppLink
              className={styles.cta}
              href={getWhatsAppUrl(
                "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K FUNDED GUIDE] Confirmed: funding my own $10K+ evaluation. Share the Free 12-Module Pre-Funded Course & broker rule sanity check.",
              )}
              placement="funded-guide-hero"
              intentTag="guide-qual-10k-check"
              target="_blank"
              rel="noreferrer"
            >
              VERIFY $10K-$100K RULES + 12 FREE MODULES (WHATSAPP) ↗
            </WhatsAppLink>
            <a className={styles.cta} href="#risk-calculator">
              $10K-$100K DRAWDOWN &amp; LOT CALCULATOR ↓
            </a>
          </div>
        </section>

        <section className={[styles.section, local.content].join(" ")}>
          <div className={local.heroMedia}>
            <Image
              src={HERO_IMAGE}
              alt="Funded account rules, drawdown mechanics, and evaluation guide"
              width={1280}
              height={720}
              preload
              sizes="(max-width: 1024px) 100vw, 68rem"
              className={local.heroImg}
            />
          </div>

          <div id="funded-account-definition" className={local.defBox}>
            <span className={local.defLabel}>
              DIRECT DEFINITION · FUNDED TRADING ACCOUNT (2026)
            </span>
            <p>{DEFINED_TERM_TEXT}</p>
          </div>

          <p className={styles.sectionLabel}>01 / DEFINITION &amp; REALITY</p>
          <h2 className={styles.sectionTitle}>
            What Is a Funded Trading Account? (2026 Definition &amp; Reality)
          </h2>
          <div className={styles.prose}>
            <p>
              In retail proprietary trading, a funded account lets you trade a
              notional $5,000 to $200,000 balance without depositing personal
              margin. Industry audits across major CFD and futures firms show
              that only 5% to 14% of evaluation attempts pass both phases,
              roughly 7% of unique buyers reach Payout #1, and nearly 78% of
              mechanical failures occur from hitting the daily loss cap rather
              than running out of overall drawdown.
            </p>
            <p>
              Both FTMO&apos;s official Futures FAQ and FundedNext&apos;s CFD
              Challenge Terms explicitly confirm that evaluation and initial
              funded stages operate on simulated demo accounts where verified
              rewards are paid contractually upon rule compliance. Read the
              written agreement before buying, and size your risk at 0.25% to
              0.50% per trade using the calculator below.
            </p>
          </div>

          <FundedRiskCalculator
            slug="funded-account-guide"
            category="FUNDED ACCOUNTS"
          />

          <section className={local.compare} aria-labelledby="models-title">
            <p className={styles.sectionLabel}>02 / ACCOUNT MODELS</p>
            <h2 id="models-title" className={local.subheading}>
              Funded Account Models Compared: 2-Step vs. 1-Step vs. Instant vs.
              Broker-Backed
            </h2>
            <p className={local.intro}>
              Every funding model trades off upfront price against drawdown room
              and payout restrictions. Compare exact 2026 baselines below before
              choosing a structure.
            </p>
            <div className={local.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">MODEL</th>
                    <th scope="col">TYPICAL FEE (USD / INR)</th>
                    <th scope="col">PROFIT TARGET</th>
                    <th scope="col">DRAWDOWN TYPE</th>
                    <th scope="col">CONSISTENCY CAP</th>
                    <th scope="col">BEST FIT</th>
                  </tr>
                </thead>
                <tbody>
                  {accountModels.map(
                    ([model, fee, target, dd, consistency, fit]) => (
                      <tr key={model}>
                        <th scope="row">{model}</th>
                        <td>{fee}</td>
                        <td>{target}</td>
                        <td>{dd}</td>
                        <td>{consistency}</td>
                        <td>{fit}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className={local.compare} aria-labelledby="drawdown-title">
            <p className={styles.sectionLabel}>03 / DRAWDOWN MATH</p>
            <h2 id="drawdown-title" className={local.subheading}>
              Static vs. Trailing Drawdown &amp; Daily Equity Loss Formulas
            </h2>
            <p className={local.intro}>
              Headline percentages hide how quickly a firm liquidates open
              trades. Verify which of these five formulas governs your account
              before Trade #1.
            </p>
            <div className={local.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">DRAWDOWN RULE</th>
                    <th scope="col">HOW IT CALCULATES</th>
                    <th scope="col">$10K BREACH EXAMPLE</th>
                    <th scope="col">$50K BREACH EXAMPLE</th>
                    <th scope="col">SAFE MARKOS LIMIT</th>
                  </tr>
                </thead>
                <tbody>
                  {drawdownTable.map(
                    ([rule, calc, ex10, ex50, safeLimit]) => (
                      <tr key={rule}>
                        <th scope="row">{rule}</th>
                        <td>{calc}</td>
                        <td>{ex10}</td>
                        <td>{ex50}</td>
                        <td>{safeLimit}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className={local.compare} aria-labelledby="costs-title">
            <p className={styles.sectionLabel}>
              04 / COSTS &amp; CONTRACT AUDIT
            </p>
            <h2 id="costs-title" className={local.subheading}>
              Funded Account Cost Breakdown &amp; 6-Point Pre-Buy Contract Audit
            </h2>
            <p className={local.intro}>
              Budget for total cost-to-payout, not just the cheapest checkout
              banner. Keep risk fixed at 0.5% per trade and cap daily loss at
              1.5% across every tier below.
            </p>
            <div className={local.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">ACCOUNT SIZE</th>
                    <th scope="col">TYPICAL 2-STEP FEE (USD / INR)</th>
                    <th scope="col">HIDDEN FEES TO AUDIT</th>
                    <th scope="col">0.5% MAX RISK / TRADE</th>
                    <th scope="col">DAILY 1.5% STOP CAP</th>
                  </tr>
                </thead>
                <tbody>
                  {costBreakdown.map(([size, fee, hidden, risk, daily]) => (
                    <tr key={size}>
                      <th scope="row">{size}</th>
                      <td>{fee}</td>
                      <td>{hidden}</td>
                      <td>{risk}</td>
                      <td>{daily}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={[local.tableWrap, local.tableSpacer].join(" ")}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">CONTRACT CHECK</th>
                    <th scope="col">WHAT TO VERIFY IN WRITING BEFORE PAYING</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([label, detail]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={local.note}>
              Provider terms change frequently. Save PDF copies of the live
              agreement at checkout and verify primary official documents below:
            </p>
            <ul className={local.sources}>
              <li>
                <a
                  href="https://ftmo.com/en/futures/faq/ftr-who-is-an-ftmo-trader-and-how-do-i-become-one/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FTMO Futures FAQ: simulated account stages and objectives ↗
                </a>
              </li>
              <li>
                <a
                  href="https://fundednext.com/terms-of-service"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FundedNext: current Terms of Service ↗
                </a>
              </li>
              <li>
                <a
                  href="https://fundednext.com/api_docs/cfd-challenge-terms"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FundedNext: CFD Challenge Terms ↗
                </a>
              </li>
            </ul>
          </section>

          <section className={local.payout} aria-labelledby="payout-title">
            <p className={styles.sectionLabel}>
              05 / PAYOUT RAILS &amp; DISPUTES
            </p>
            <h2 id="payout-title" className={local.subheading}>
              How Prop-Firm Payouts Work &amp; Why Withdrawals Get Rejected
            </h2>
            <p className={local.intro}>
              Choosing the right withdrawal rail matters as much as passing
              Phase 1, especially for Indian and global traders needing clean
              tax documentation.
            </p>
            <div className={local.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">PAYOUT RAIL</th>
                    <th scope="col">SETTLEMENT WINDOW</th>
                    <th scope="col">KYC &amp; DOCUMENTATION</th>
                    <th scope="col">INDIA &amp; GLOBAL COMPLIANCE RISK</th>
                  </tr>
                </thead>
                <tbody>
                  {payoutRails.map(([rail, speed, docs, risk]) => (
                    <tr key={rail}>
                      <th scope="row">{rail}</th>
                      <td>{speed}</td>
                      <td>{docs}</td>
                      <td>{risk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={local.callout}>
              <span>IF A PAYOUT IS DELAYED OR REJECTED</span>
              <p>
                Never rely on anonymous Telegram rumors. Follow this 5-step
                written escalation audit directly inside the firm&apos;s
                official ticket channel:
              </p>
            </div>
            <ol>
              <li>
                Save the request timestamp, account ID, full trade history CSV,
                and dashboard status screenshot.
              </li>
              <li>
                Ask support to quote the exact contract clause and trade ticket
                ID behind the review or denial.
              </li>
              <li>
                Cross-check against the signed agreement version, consistency
                formula, and +/-2 to +/-5 minute news buffer.
              </li>
              <li>
                Keep all replies in official support tickets; never share login
                passwords, 2FA codes, or remote desk access.
              </li>
              <li>
                Escalate through the provider&apos;s written dispute process and
                seek independent professional guidance where material funds are
                involved.
              </li>
            </ol>
          </section>

          <section id="quick-answers" className={local.answers}>
            <p className={styles.sectionLabel}>06 / DIRECT FAQS</p>
            <h2 className={local.subheading}>
              Frequently Asked Questions About Funded Accounts
            </h2>
            {questions.map(({ question, answer }, index) => (
              <article className={local.answer} key={question}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              </article>
            ))}
          </section>

          <section
            className={local.relatedGuides}
            aria-labelledby="related-guides-title"
          >
            <p className={styles.sectionLabel}>07 / DEEP-DIVE PILLARS</p>
            <h2 id="related-guides-title" className={local.subheading}>
              Deep-Dive Funded Account Guides
            </h2>
            <p className={local.intro}>
              Continue to our six focused, dated 2026 audits for India pricing,
              top-10 firm scores, rulebooks, payouts, and tax documentation.
            </p>
            <ul>
              <li>
                <Link href="/insights/simple-forex-trading-strategy-wealth-math-market-analysis-funded-scaling-2026">
                  Simple Forex Strategy &amp; Realistic Wealth Math (2026): $10K-$100K Scaling, Market Analysis &amp; India Prices
                </Link>
              </li>
              <li>
                <Link href="/insights/best-forex-trading-course-india-bangalore-malayalam-60-day-roadmap-2026">
                  Best Forex Trading Course in India, Bangalore &amp; Malayalam (2026): 60-Day Beginner Roadmap
                </Link>
              </li>
              <li>
                <Link href="/insights/funded-account-in-india-meaning-price-free-challenge-2026">
                  Funded Account Price in India (2026): $10K-$100K USD/INR Fees, RBI/SEBI Doubts &amp; Top 10 Firms
                </Link>
              </li>
              <li>
                <Link href="/insights/top-10-prop-firms-funded-accounts-compared">
                  Best Funded Accounts (Dec 2026): Top 10 Forex, Gold &amp;
                  Futures Firms Scored
                </Link>
              </li>
              <li>
                <Link href="/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext">
                  Prop Firms India Rules (2026): 8-Firm Drawdown, Consistency
                  &amp; Legal Audit
                </Link>
              </li>
              <li>
                <Link href="/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist">
                  FundingPips Rules (2026): 2-Step 5K Dollar Math &amp; Master
                  Payout Checklist
                </Link>
              </li>
              <li>
                <Link href="/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026">
                  Prop Firm Payout Tax in India: ITR-3, ₹12L Rebate &amp;
                  Riseworks e-FIRA
                </Link>
              </li>
              <li>
                <Link href="/get-funded">
                  Get a Funded Account: Budget Split Tool &amp; Verified Partner
                  Links
                </Link>
              </li>
            </ul>
          </section>

          <aside
            className={local.whatsapp}
            data-nosnippet
            aria-labelledby="whatsapp-title"
          >
            <div>
              <p className={styles.sectionLabel}>MARKOS / RULE AUDIT DESK</p>
              <h2 id="whatsapp-title">
                WANT A 2-MINUTE RULE CHECK BEFORE YOU PAY A CHALLENGE FEE?
              </h2>
              <p>
                Ask our desk on WhatsApp to verify a firm&apos;s drawdown
                formula, consistency cap, or India payout rail before checkout.
                Educational guidance only; we do not sell signals, run passing
                services, or guarantee passes or payouts.
              </p>
            </div>
            <WhatsAppLink
              href={getWhatsAppUrl(
                "Hi MARKOS desk, I read your 2026 Funded Account Guide and want a quick 2-minute rule and drawdown sanity check before paying a challenge fee. [Ref: GUIDE-MAIN]",
              )}
              placement="funded-account-guide"
              intentTag="guide-rule-audit"
              captionVariant="guide-bottom"
              data-whatsapp-primary
              target="_blank"
              rel="noopener noreferrer"
            >
              CHECK MY PROP-FIRM RULES ON WHATSAPP{" "}
              <span aria-hidden="true">↗</span>
            </WhatsAppLink>
          </aside>

          <p className={local.related} data-nosnippet>
            Continue with our <Link href="/faq">prop-firm rules FAQ</Link>,{" "}
            <Link href="/risk-disclosure">risk disclosure</Link>,{" "}
            <Link href="/editorial-standards">editorial standards</Link> or{" "}
            <Link href="/insights">full insights library</Link>. MARKOS is an
            educational trading community, not a SEBI-registered adviser or CA
            firm.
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

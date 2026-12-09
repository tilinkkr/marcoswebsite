import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/app/public-pages.module.css";
import { FundedRiskCalculator } from "@/components/insights/FundedRiskCalculator";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { absoluteUrl, safeJsonLd } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import local from "./funded-account-guide.module.css";

export const metadata: Metadata = {
  title: "Funded Account Guide: Rules, Payouts & India Check",
  description:
    "Are funded accounts legit in India? Use our free lot-size & drawdown calculator + compare FTMO, FundingPips, BrightFunded rules, SEBI check & payouts.",
  alternates: { canonical: "/funded-account-guide" },
  openGraph: {
    title: "Funded Account Guide: Rules, Payouts & India Check | MARKOS",
    description:
      "Clear 2026 guide to funded-account evaluations, prop firms India rules, consistency limits, payout requests, and pre-purchase checks.",
    url: "/funded-account-guide",
    type: "article", images: [{ url: "/images/brand/markos-og.jpg", width: 1200, height: 630, alt: "MARKOS Funded Account & Trading Community" }]
  },
};

const questions = [
  {
    question: "What is a funded account?",
    answer:
      "It is a provider-defined account or programme stage after an evaluation, or sometimes an instant-access purchase. The phrase does not prove that trades use live capital: some providers describe funded stages as simulated and rewards as conditional on their terms. Read the exact contract for the product you are considering.",
  },
  {
    question: "Can I pass a funded-account challenge in 3 days?",
    answer:
      "Only if that exact programme's current rules permit completion in that time, and meeting a target does not guarantee approval. Check minimum trading days, consistency rules, review timing and all loss limits. Do not increase risk or force trades to meet an arbitrary deadline.",
  },
  {
    question: "Why can a prop-firm payout request be rejected or delayed?",
    answer:
      "There is no universal reason or provider-wide process. Depending on the contract, a review may involve rule compliance, identity or payment verification, eligibility timing, or missing information. Ask support to identify the exact clause and account event in writing, then compare it with the version of the terms that applied to your account.",
  },
  {
    question: "How do I choose between CFD prop firms?",
    answer:
      "Compare the specific programme, not a headline rating: simulated or live structure, instruments, total fee and recurring costs, drawdown calculation, minimum days, prohibited practices, payout conditions, country eligibility, dispute process and how changes to terms are handled. No checklist can establish that a firm is the safest or guarantee a payout.",
  },
  {
    question: "Do the rules change after I pass the evaluation?",
    answer:
      "They can. Treat the funded stage as a separate agreement and read it before accepting. Re-check drawdown, payout timing and eligibility, consistency rules, permitted strategies, identity checks and account termination provisions rather than assuming evaluation rules carry over unchanged.",
  },
  {
    question: "Funded account kya hota hai, and can I get a funded account free?",
    answer:
      "In simple terms, a funded account lets you trade prop-firm capital after passing drawdown and profit rules, earning an 80%–90% profit split on verified rewards. Legitimate free routes are limited to official monthly prop-firm trading competitions and free practice trials, never pay personal UPI 'release fees' to strangers.",
  },
  {
    question: "How do I link a funded account to TradingView, MT5, or Tradovate?",
    answer:
      "For MetaTrader 5 (MT5), use File -> Login to Trade Account with your firm's exact server name and master password. For Tradovate and TradingView, log into trader.tradovate.com first to sign CME data agreements, then connect inside TradingView's Trading Panel under the Demo environment.",
  },
  {
    question: "Are funded accounts legit or SEBI-registered in India?",
    answer:
      "Established offshore prop firms (FTMO, BrightFunded, FundingPips, The5ers, Alpha Capital) are legitimate skill-evaluation businesses that pay verified rewards, NOT SEBI-registered Indian brokers. No online challenge-fee prop firm is SEBI-registered; Indian residents should verify live country eligibility and consult a Chartered Accountant on FEMA and income tax reporting.",
  },
  {
    question: "What does the consistency rule mean in funded accounts?",
    answer:
      "A consistency rule caps how much of your total profit can come from a single trading day (commonly 20% to 40%). If one big XAUUSD candle makes 60% of your total profit, payouts remain locked until you earn additional steady days so your best day drops below the cap.",
  },
  {
    question: "Which is the best funded account for forex traders in India in 2026?",
    answer:
      "Forex traders in India typically compare established 2-step static-drawdown CFD prop firms with transparent Riseworks.io payout rails, such as BrightFunded, FTMO (verify live India availability), FundingPips, The5ers, Alpha Capital Group, and FundedNext. Always verify current daily loss formulas, spreads on XAUUSD/EURUSD, and country eligibility before paying.",
  },
  {
    question: "Are $1, $10, or free funded account challenges legit in India?",
    answer:
      "Legitimate free routes are official monthly prop-firm trading competitions and free 14-day practice trials. Occasional $1 to $10 promotional mini-challenges exist, but check the fine print for tight trailing drawdowns or post-pass activation fees. Never pay personal UPI release fees to strangers claiming to unlock a free funded account.",
  },
  {
    question: "How do Riseworks.io prop-firm payouts work for Indian forex traders?",
    answer:
      "Rise (Riseworks.io) is the primary contractor payroll and payout rail used by major forex and futures prop firms. Once your prop firm approves a reward and you pass Rise KYC with matching legal ID, you can withdraw directly to your Indian bank account via international wire and keep invoices/FIRC records for your Chartered Accountant.",
  },
] as const;

const comparison = [
  [
    "Account model",
    "Is the evaluation/funded stage simulated, live, or described differently by product?",
  ],
  [
    "Loss rules",
    "How are daily and total drawdown calculated, including floating P&L, fees and reset time?",
  ],
  [
    "Completion",
    "Are there minimum trading days, consistency conditions, time limits or review periods?",
  ],
  [
    "Payout",
    "What conditions, timing, verification steps and documented appeal/support route apply?",
  ],
  [
    "Total cost",
    "Include evaluation, subscription, reset, platform/data and payment fees, not just the entry price.",
  ],
  [
    "Availability",
    "Confirm the exact product accepts your country and the payment/payout route works for you.",
  ],
] as const;

export default function FundedAccountGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Funded Accounts: Rules, Payouts and Prop-Firm Checks",
        description: metadata.description,
        mainEntityOfPage: absoluteUrl("/funded-account-guide"),
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          name: "MARKOS",
          url: absoluteUrl("/"),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/funded-account-guide")}#faq`,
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
          <p className={styles.eyebrow}>MARKOS / FUNDED-ACCOUNT FIELD GUIDE</p>
          <h1 className={styles.title}>
            FUNDED ACCOUNTS.{" "}
            <br />
            READ THE RULES.
          </h1>
          <p className={styles.lede}>
            What a funded account means, how evaluations work, why payout
            requests need careful checking, and how to compare global prop-firm
            and broker-backed terms before you pay. Not a promise of passing or
            payout.
          </p>
          <a className={styles.cta} href="#quick-answers">
            START WITH THE DIRECT ANSWERS ↓
          </a>
        </section>

        <section className={[styles.section, local.content].join(" ")}>
          <p className={styles.sectionLabel}>THE SHORT ANSWER</p>
          <h2 className={styles.sectionTitle}>
            A “FUNDED” LABEL IS NOT THE CONTRACT.
          </h2>
          <div className={styles.prose}>
            <p>
              A funded account is a provider&apos;s name for a programme stage
              with its own rules. It may follow a paid evaluation or be offered
              as instant access. The account can be simulated, and any reward
              may depend on continued compliance, checks and provider-specific
              terms. Confirm the exact product, legal entity and agreement
              before spending money.
            </p>
            <p>
              There is no reliable shortcut that makes everyone pass in three
              days. A payout is not guaranteed by reaching a displayed target,
              and “safest prop firm” is not a meaningful conclusion without a
              defined measure and independently verifiable evidence. Start with
              written rules and costs; do not risk money you cannot afford to
              lose.
            </p>
          </div>

          <FundedRiskCalculator
            slug="funded-account-guide"
            category="FUNDED ACCOUNTS"
          />

          <div className={local.callout}>
            <span>THE MARKOS CHECK</span>
            <p>
              Before purchase, save a copy of the current terms, product rules,
              checkout price and payout policy. If the sales page and contract
              appear to conflict, ask the provider for written clarification
              before paying.
            </p>
          </div>

          <section id="quick-answers" className={local.answers}>
            <p className={styles.sectionLabel}>QUESTIONS TRADERS ASK</p>
            <h2 className={local.subheading}>
              CLEAR ANSWERS BEFORE YOU COMMIT.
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

          <section className={local.compare} aria-labelledby="compare-title">
            <p className={styles.sectionLabel}>CFD PROP-FIRM COMPARISON</p>
            <h2 id="compare-title" className={local.subheading}>
              COMPARE THE RULES, NOT THE SALES CLAIM.
            </h2>
            <p className={local.intro}>
              Use this checklist for any CFD evaluation or funded programme.
              Products from one provider may also have different terms. This is
              a research framework, not a “top” list or endorsement.
            </p>
            <div className={local.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">CHECK</th>
                    <th scope="col">WHAT TO VERIFY IN WRITING</th>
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
              Provider terms change. The examples below illustrate why the
              product-specific documents matter; they are not recommendations
              and should be rechecked at the time of purchase.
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
            <p className={styles.sectionLabel}>IF A PAYOUT IS REJECTED</p>
            <h2 id="payout-title" className={local.subheading}>
              GET THE SPECIFIC CLAUSE, NOT A GUESS.
            </h2>
            <ol>
              <li>
                Save the request date, account ID, dashboard status and provider
                response.
              </li>
              <li>
                Ask which exact clause and account activity the decision refers
                to.
              </li>
              <li>
                Check the contract version, payout window, verification requests
                and any stated deadlines.
              </li>
              <li>
                Keep communication in the provider&apos;s official support
                channel; avoid sharing passwords or one-time codes.
              </li>
              <li>
                If the explanation remains unclear, use the documented complaint
                or dispute process and seek qualified advice where appropriate.
              </li>
            </ol>
            <p>
              A forum post or screenshot can flag a question, but it does not
              establish what happened in another trader&apos;s case or prove a
              provider-wide pattern. Avoid assuming every rejected request has
              the same cause.
            </p>
          </section>

          <section
            className={local.relatedGuides}
            aria-labelledby="related-guides-title"
          >
            <p className={styles.sectionLabel}>CONTINUE YOUR RESEARCH</p>
            <h2 id="related-guides-title" className={local.subheading}>
              MORE PROP-FIRM CHECKS, FROM THE SOURCE
            </h2>
            <p className={local.intro}>
              Use these focused guides to compare written rules and verify
              claims. They are research starting points, not provider rankings
              or endorsements.
            </p>
            <ul>
              <li>
                <Link href="/insights/top-10-prop-firms-funded-accounts-compared">
                  Best funded accounts &amp; top 10 prop firms compared globally (2026)
                </Link>
              </li>
              <li>
                <Link href="/insights/which-funded-account-to-buy-forex-crypto-passing-service-guide-2026">
                  Which funded account to buy in 2026? Funded vs forex vs crypto &amp; passing service audit
                </Link>
              </li>
              <li>
                <Link href="/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026">
                  Best funded account brokers (2026): regulated broker-backed funding vs. prop firms
                </Link>
              </li>
              <li>
                <Link href="/insights/best-forex-pairs-to-trade-eurusd-gbpusd-usdjpy-gbpjpy-xauusd-2026">
                  Best forex pairs to trade (2026): EURUSD, GBPUSD, USDJPY, GBPJPY &amp; XAUUSD spreads &amp; sessions
                </Link>
              </li>
              <li>
                <Link href="/insights/consistency-rule-funded-account">
                  Consistency rule in funded accounts (2026): 15%-50% formula &amp; payout safety
                </Link>
              </li>
              <li>
                <Link href="/insights/forex-trading-community-groups-signals-mentor-india-2026">
                  Forex trading community, groups, signals &amp; mentor in India (2026): legal &amp; scam audit
                </Link>
              </li>
              <li>
                <Link href="/trading-community">
                  MARKOS forex trading community India: signals vs. mentorship comparison &amp; live IST desk
                </Link>
              </li>
              <li>
                <Link href="/insights/instant-funding-tier-list-funded-account-guide-2026">
                  Instant funding tier list (31 plans ranked A-F), real pass rates, AI agent rules &amp; 5 myths (2026)
                </Link>
              </li>
              <li>
                <Link href="/insights/kerala-forex-trading-malayalam-tax-mt5-community-guide-2026">
                  Kerala forex trading in Malayalam (2026): tax niyamangal, SEBI apps, MT5 &amp; scam-free communities
                </Link>
              </li>
              <li>
                <Link href="/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist">
                  FundingPips rules explained (Master Account PDF checklist &amp; weekly payouts)
                </Link>
              </li>
              <li>
                <Link href="/insights/safest-prop-firms-and-payouts-in-india-ftmo-legal-guide-2026">
                  Best legal funded account in India: FTMO, Blueberry Funded &amp; Riseworks.io check
                </Link>
              </li>
              <li>
                <Link href="/insights/funded-account-in-india-meaning-price-free-challenge-2026">
                  Funded account meaning, ₹2,500+ price, $1/$10 &amp; free funded challenges (2026)
                </Link>
              </li>
              <li>
                <Link href="/insights/free-funded-accounts-india">
                  Free funded accounts in India: real competitions vs fake UPI scams
                </Link>
              </li>
              <li>
                <Link href="/insights/funded-firm-3-0-review-shark-funded-strike-60-second-payout-india-2026">
                  Funded Firm 3.0 &amp; Shark Funded Strike Account audit (India legal &amp; payout check)
                </Link>
              </li>
              <li>
                <Link href="/insights/how-to-trade-xauusd-for-beginners">
                  How to trade XAUUSD (Gold) in India legally: risk &amp; beginner blueprint
                </Link>
              </li>
              <li>
                <Link href="/insights/ftmo-terms-guide-indian-traders-2026">
                  FTMO terms guide for Indian forex traders (2026 rules &amp; legality)
                </Link>
              </li>
              <li>
                <Link href="/insights/is-funded-account-a-scam">
                  Are funded accounts legit or a scam? Honest payout &amp; rule audit
                </Link>
              </li>
              <li>
                <Link href="/insights/best-forex-funded-account-india-uk-usa-kerala-reddit-2026">
                  Funded account company list (2026): best forex &amp; gold prop firms for India &amp; GCC
                </Link>
              </li>
              <li>
                <Link href="/insights/prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext">
                  Prop firms India rules audit: FTMO, FundingPips, Alpha Capital, Goat &amp; Blueberry
                </Link>
              </li>
              <li>
                <Link href="/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026">
                  Prop firm payout tax in India (2026): ITR filing, Riseworks.io, FIRC &amp; bank safety
                </Link>
              </li>
              <li>
                <Link href="/insights/nasdaq-mnq-futures-funded-account-india-gcc-usa-2026">
                  NASDAQ (MNQ) &amp; Order Flow futures funded accounts: Volume Profile &amp; 50K risk math
                </Link>
              </li>
              <li>
                <Link href="/insights/us-stock-market-23-5-5-tips-nasdaq-funded-account-prop-firm-2026">
                  US Stock Market 23/5 (Dec 6): 5 trading tips &amp; Nasdaq prop firm flatten rules
                </Link>
              </li>
              <li>
                <Link href="/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026">
                  Wall Street 23/5 Hub: Nasdaq &amp; NYSE Arca FAQ, NVDA, TSLA, AAPL &amp; QQQ ETF
                </Link>
              </li>
              <li>
                <Link href="/insights/nasdaq-futures-live-today-nq-mnq-chart-marketwatch-stream-2026">
                  Nasdaq Futures Live Today (NQ &amp; MNQ): Real-time chart vs MarketWatch delay &amp; live stream
                </Link>
              </li>
              <li>
                <Link href="/insights/pass-funded-account-in-3-days-3-trades-8-accounts-strategy-2026">
                  Can you pass a funded account in 3 days? Honest XAUUSD risk &amp; consistency math
                </Link>
              </li>
              <li>
                <Link href="/insights/daily-google-meet-live-trading-stream-funded-account-community">
                  Join MARKOS: funded trading community &amp; daily Google Meet live desk
                </Link>
              </li>
            </ul>
          </section>

          <aside className={local.whatsapp} aria-labelledby="whatsapp-title">
            <div>
              <p className={styles.sectionLabel}>MARKOS / EDUCATION</p>
              <h2 id="whatsapp-title">
                WANT TO UNDERSTAND THE PROCESS BEFORE YOU CHOOSE?
              </h2>
              <p>
                Ask what MARKOS membership and trading education include. We can
                explain our learning format; we do not select a firm for you or
                promise a pass, payout or financial result.
              </p>
            </div>
            <WhatsAppLink
              href={getWhatsAppUrl(
                "Hi MARKOS, I read your funded-account guide. Could you explain what your trading education covers for understanding prop-firm rules?",
              )}
              placement="funded-account-guide"
              data-whatsapp-primary
              target="_blank"
              rel="noopener noreferrer"
            >
              ASK ABOUT MARKOS EDUCATION <span aria-hidden="true">↗</span>
            </WhatsAppLink>
          </aside>

          <p className={local.related}>
            Continue with our <Link href="/faq">prop-firm rules FAQ</Link>,{" "}
            <Link href="/risk-disclosure">risk disclosure</Link> or{" "}
            <Link href="/insights">trading guides for India</Link>. Information
            here is general education, not financial, legal or tax advice.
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

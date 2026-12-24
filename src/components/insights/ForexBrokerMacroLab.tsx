"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

export type BrokerMacroLabMode =
  | "broker-cost"
  | "prop-drawdown"
  | "macro-scorecard";

type CountryBrokerKey =
  | "usa"
  | "uk"
  | "uae"
  | "saudi"
  | "australia"
  | "canada"
  | "singapore"
  | "germany"
  | "india-nri";

const COUNTRY_BROKER_SPECS: Record<
  CountryBrokerKey,
  {
    label: string;
    regulator: string;
    topBrokers: string;
    apiStack: string;
    eurusdAllIn: number;
    xauusdAllIn: string;
    edgeNote: string;
  }
> = {
  usa: {
    label: "USA (CFTC / NFA)",
    regulator: "CFTC / NFA (50:1 FX, FIFO; CME Futures bypass FIFO & PDT)",
    topBrokers: "OANDA US, FOREX.com, tastyfx + CME Tradovate / Rithmic",
    apiStack: "OANDA v20 REST (Linux) or Tradovate/IBKR CME Futures API",
    eurusdAllIn: 9.5,
    xauusdAllIn: "CME GC / MGC Futures (no US retail spot XAU CFD)",
    edgeNote:
      "IBKR blocks non-ECP (<$10M) US retail spot FX. Use FIFO-native OANDA v20 or CME Futures for Claude/Codex bots.",
  },
  uk: {
    label: "UK (FCA)",
    regulator: "FCA (30:1 retail, FSCS £85K; 0% CGT on Spread Betting)",
    topBrokers: "Pepperstone UK, IG UK, CMC Markets FX Active, IBKR UK",
    apiStack: "cTrader Remote MCP (Pepperstone), IG REST, IBKR Official MCP",
    eurusdAllIn: 7.0,
    xauusdAllIn: "~$0.12 raw + $6-$7 RT (or tax-free Spread Betting)",
    edgeNote:
      "HUGE UK edge: HMRC exempts personal Spread Betting bots (Pepperstone MT5/cTrader & IG REST) from UK CGT; IBKR CFDs are taxable.",
  },
  uae: {
    label: "UAE / Dubai (DFSA / CMA)",
    regulator: "DFSA (DIFC), FSRA (ADGM) & UAE CMA (reconstituted Jan 2026)",
    topBrokers: "Pepperstone DFSA, IC Markets, FP Markets, Saxo MENA, IBKR",
    apiStack: "Spotware cTrader MCP, IBKR Official MCP, Saxo OpenAPI",
    eurusdAllIn: 7.0,
    xauusdAllIn: "~$0.09-$0.12 raw + $6-$7 RT",
    edgeNote:
      "0% personal tax. IC Markets & FP Markets offer true Raw ECN Islamic tiers; Pepperstone swap-free uses Standard spreads.",
  },
  saudi: {
    label: "Saudi Arabia (GCC)",
    regulator: "Saudi CMA perimeter + strict Sharia Riba-free verification",
    topBrokers: "Tier-1 DFSA/FCA-regulated Sharia swap-free ECN desks",
    apiStack: "cTrader Remote MCP / Cloudflare Webhook + Pre-Rollover Guard",
    eurusdAllIn: 7.5,
    xauusdAllIn: "~$0.10 raw + $6-$7 RT + verified admin schedule",
    edgeNote:
      "Always enforce automated pre-rollover flattening before 5:00 PM ET (12:00 AM AST) so bots never incur hidden overnight admin fees.",
  },
  australia: {
    label: "Australia (ASIC)",
    regulator: "ASIC (1:30 retail; Wholesale Pro up to 1:500 via AUD $2.5M/$250K)",
    topBrokers: "IC Markets, Pepperstone, FP Markets, CMC Markets, IBKR AU",
    apiStack: "cTrader Official MCP, IBKR Official MCP, Equinix NY4/LD4",
    eurusdAllIn: 6.8,
    xauusdAllIn: "~$0.08-$0.12 raw + $6-$7 RT",
    edgeNote:
      "Australia hosts the deepest raw-spread ECN cTrader MCP roster globally. Note: Saxo Australia rebranded to Totality.",
  },
  canada: {
    label: "Canada (CIRO)",
    regulator: "CIRO (formerly IIROC) + CIPF protection; strict Ontario OSC",
    topBrokers: "OANDA Canada, Interactive Brokers Canada, CMC Markets CA",
    apiStack: "OANDA v20 REST, IBKR Official MCP / TWS Socket",
    eurusdAllIn: 8.5,
    xauusdAllIn: "OANDA Core / IBKR CME GC Futures",
    edgeNote:
      "Small licensed FX pool makes OANDA v20 REST & IBKR CME Futures the cleanest Canadian automated trading rails.",
  },
  singapore: {
    label: "Singapore (MAS)",
    regulator: "MAS CMS (20:1 retail; AI SGD $2M/$300K) + 0% CGT (non-biz)",
    topBrokers: "Interactive Brokers SG, OANDA SG, IG Asia, Saxo SG, CMC SG",
    apiStack: "IBKR Official MCP, OANDA v20 REST, Saxo OpenAPI, Equinix SG1",
    eurusdAllIn: 7.5,
    xauusdAllIn: "IBKR Spot / OANDA Core / Saxo VIP",
    edgeNote:
      "Developer-dense APAC hub: pair MAS-regulated REST/MCP APIs with Equinix SG1 / AWS ap-southeast-1 low latency.",
  },
  germany: {
    label: "Germany (BaFin)",
    regulator: "BaFin + EU MiFID II Art. 17 (EUR 20K loss cap REPEALED!)",
    topBrokers: "Pepperstone GmbH, CMC Markets Germany, IG Europe, IBKR IE",
    apiStack: "cTrader Remote MCP, IBKR Official MCP, BaFin-local MT5/API",
    eurusdAllIn: 7.0,
    xauusdAllIn: "~$0.12 raw + $6-$7 RT",
    edgeNote:
      "Major 2026 win: Jahressteuergesetz 2024 retroactively repealed the EUR 20,000 derivative loss-offset cap for German algo traders.",
  },
  "india-nri": {
    label: "India NRI (Overseas)",
    regulator: "Country-of-residence regulated broker using overseas income",
    topBrokers: "DFSA UAE, FCA UK, MAS SG, ASIC AU or CFTC/NFA US entities",
    apiStack: "cTrader MCP, IBKR Official MCP, or OANDA v20 REST",
    eurusdAllIn: 7.2,
    xauusdAllIn: "~$0.09-$0.14 raw + $6-$7 RT",
    edgeNote:
      "Never remit Indian LRS funds for offshore margin FX. NRIs living abroad legally fund local regulated brokers with overseas income.",
  },
};

const PAID_PROP_TIERS = [
  {
    key: "ftmo100",
    label: "FTMO $100K (2-Step)",
    feeUsd: 590,
    realDrawdownUsd: 10000,
    consistencyPct: 100,
    scalingCeiling: "$2M+ (+25%/4mo)",
    usOk: "Yes (FTMO x OANDA US FIFO)",
  },
  {
    key: "the5ers100",
    label: "The5ers $100K High Stakes",
    feeUsd: 495,
    realDrawdownUsd: 10000,
    consistencyPct: 100,
    scalingCeiling: "$500K + $10K/mo salary ($4M Bootcamp)",
    usOk: "Verify checkout tier",
  },
  {
    key: "bright100",
    label: "BrightFunded $100K",
    feeUsd: 495,
    realDrawdownUsd: 10000,
    consistencyPct: 100,
    scalingCeiling: "Unlimited (+30%/4mo, up to 100%)",
    usOk: "No (US & UAE MT5 restricted)",
  },
  {
    key: "fundednext200",
    label: "FundedNext $200K Stellar",
    feeUsd: 999,
    realDrawdownUsd: 20000,
    consistencyPct: 100,
    scalingCeiling: "$4M (+40%/4mo, up to 95%)",
    usOk: "Yes (Match-Trader / Futures)",
  },
  {
    key: "topstep150",
    label: "Topstep $150K Futures",
    feeUsd: 348,
    realDrawdownUsd: 4500,
    consistencyPct: 50,
    scalingCeiling: "Live Funded Account (LFA)",
    usOk: "Yes (US & Canada Flagship)",
  },
  {
    key: "tradeify150",
    label: "Tradeify $150K Growth",
    feeUsd: 269,
    realDrawdownUsd: 4500,
    consistencyPct: 35,
    scalingCeiling: "Multi-Account Buffer Scaling",
    usOk: "Yes (US & Global Futures)",
  },
] as const;

export function ForexBrokerMacroLab({
  slug,
  initialMode = "broker-cost",
}: {
  slug: string;
  initialMode?: BrokerMacroLabMode;
}) {
  const [tab, setTab] = useState<BrokerMacroLabMode>(initialMode);

  // Tab 1: Broker Cost & Claude/Codex MCP Matcher
  const [country, setCountry] = useState<CountryBrokerKey>("usa");
  const [monthlyLots, setMonthlyLots] = useState(50);

  // Tab 2: Paid Prop Real Drawdown Cost & Consistency
  const [propKey, setPropKey] =
    useState<(typeof PAID_PROP_TIERS)[number]["key"]>("ftmo100");
  const [riskPerTradePct, setRiskPerTradePct] = useState(0.5);

  // Tab 3: Forex Fundamentals ("Fundas") Scorecard
  const [cbScore, setCbScore] = useState<-2 | -1 | 0 | 1 | 2>(2);
  const [yieldScore, setYieldScore] = useState<-2 | -1 | 0 | 1 | 2>(1);
  const [cpiScore, setCpiScore] = useState<-2 | -1 | 0 | 1 | 2>(1);
  const [cotCrowded, setCotCrowded] = useState(false);

  const broker = COUNTRY_BROKER_SPECS[country];
  const rawMonthlyCost = Math.round(broker.eurusdAllIn * monthlyLots);
  const standardMonthlyCost = Math.round(14.0 * monthlyLots);
  const annualSavings = Math.max(0, (standardMonthlyCost - rawMonthlyCost) * 12);

  const prop =
    PAID_PROP_TIERS.find((p) => p.key === propKey) ?? PAID_PROP_TIERS[0];
  const costPer1kDrawdown = (prop.feeUsd / (prop.realDrawdownUsd / 1000)).toFixed(
    1,
  );
  const riskUsd = Math.round((prop.realDrawdownUsd / 10) * (riskPerTradePct / 1));
  const consecutiveLossesToBreach = Math.floor(
    prop.realDrawdownUsd / Math.max(1, riskUsd),
  );

  const totalMacroScore = cbScore + yieldScore + cpiScore + (cotCrowded ? -1 : 0);
  const macroBias =
    totalMacroScore >= 3
      ? "STRONG BULLISH USD / BASE DIVERGENCE"
      : totalMacroScore >= 1
        ? "MODERATE BULLISH BIAS"
        : totalMacroScore <= -3
          ? "STRONG BEARISH DIVERGENCE"
          : totalMacroScore <= -1
            ? "MODERATE BEARISH BIAS"
            : "NEUTRAL / RANGE REGIME";

  const isBotTab = tab === "broker-cost";
  const waMessage =
    tab === "broker-cost"
      ? `Hi MARKOS Desk, I ran the 2026 Broker & Claude/Codex API Matcher for ${broker.label} (${monthlyLots} lots/mo, est. $${annualSavings}/yr ECN savings). Please share details on the $100 10-Day Trading Bot Trial (vs $11,000 full build) & regulated broker setup.`
      : tab === "prop-drawdown"
        ? `Hi MARKOS Desk, I audited ${prop.label} ($${costPer1kDrawdown} per $1K real drawdown, ${consecutiveLossesToBreach} consecutive losses buffer at ${riskPerTradePct}% risk). I want to join your $100K-$200K Funded Scaling Desk & get the 12 Free Pre-Funded Modules.`
        : `Hi MARKOS Desk, I scored a ${totalMacroScore >= 0 ? "+" : ""}${totalMacroScore} Forex Fundamentals bias (${macroBias}). Please share your DIY TradingView Yield-Spread + Claude Macro Scorecard & weekday live desk timings.`;

  return (
    <section
      className={styles.card}
      aria-label="Interactive Broker API, Paid Prop Drawdown and Forex Fundamentals Lab"
    >
      <div className={styles.headerRow}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          HIGH-TICKET TRADER DECISION LAB
        </span>
        <span className={styles.subTag}>GLOBAL GEO · BROKERS · PROP · FUNDAS</span>
      </div>

      <h3 className={styles.title}>
        ECN Broker &amp; Claude/Codex API Cost, Paid Prop Drawdown &amp; Fundas
        Scorecard
      </h3>
      <p className={styles.desc}>
        Calculate real annual raw-ECN savings across 9 countries, compare paid
        prop firms by true cost per $1,000 of drawdown, or score a live forex
        fundamentals bias before deploying capital.
      </p>

      <div className={styles.tabs} role="tablist" aria-label="Decision tools">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "broker-cost"}
          onClick={() => setTab("broker-cost")}
          className={`${styles.tabBtn} ${tab === "broker-cost" ? styles.tabActive : ""}`}
        >
          1. 9-Country Broker &amp; API Cost
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "prop-drawdown"}
          onClick={() => setTab("prop-drawdown")}
          className={`${styles.tabBtn} ${tab === "prop-drawdown" ? styles.tabActive : ""}`}
        >
          2. $100K-$200K Real Drawdown Cost
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "macro-scorecard"}
          onClick={() => setTab("macro-scorecard")}
          className={`${styles.tabBtn} ${tab === "macro-scorecard" ? styles.tabActive : ""}`}
        >
          3. Forex Fundas Scorecard
        </button>
      </div>

      {tab === "broker-cost" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Select Country / Jurisdiction</span>
              <div className={styles.pills}>
                {(Object.keys(COUNTRY_BROKER_SPECS) as CountryBrokerKey[]).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCountry(key)}
                      className={`${styles.pill} ${country === key ? styles.pillActive : ""}`}
                    >
                      {COUNTRY_BROKER_SPECS[key].label.split(" (")[0]}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Monthly Volume (Std Lots)</span>
              <div className={styles.pills}>
                {[10, 50, 150, 400].map((lots) => (
                  <button
                    key={lots}
                    type="button"
                    onClick={() => setMonthlyLots(lots)}
                    className={`${styles.pill} ${monthlyLots === lots ? styles.pillActive : ""}`}
                  >
                    {lots} lots/mo
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div className={`${styles.metric} ${styles.metricHighlight}`}>
              <span>Raw ECN Cost / Lot</span>
              <strong>${broker.eurusdAllIn.toFixed(2)}</strong>
              <small>EUR/USD raw spread + RT comm</small>
            </div>
            <div className={styles.metric}>
              <span>Annual ECN Savings</span>
              <strong>${annualSavings.toLocaleString()}/yr</strong>
              <small>Saved vs 1.4-pip standard acct</small>
            </div>
            <div className={styles.metric}>
              <span>Claude / Codex Rail</span>
              <strong>MCP / REST</strong>
              <small>{broker.apiStack}</small>
            </div>
            <div className={styles.metric}>
              <span>Gold (XAUUSD) Rail</span>
              <strong>Audited</strong>
              <small>{broker.xauusdAllIn}</small>
            </div>
          </div>

          <div className={styles.verdictBox}>
            <span className={styles.verdictTitle}>
              {broker.label.toUpperCase()} · {broker.regulator}
            </span>
            <p>
              <strong>Top Regulated Shortlist:</strong> {broker.topBrokers}.{" "}
              {broker.edgeNote}
            </p>
          </div>
        </>
      ) : null}

      {tab === "prop-drawdown" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Paid Prop Account Tier</span>
              <div className={styles.pills}>
                {PAID_PROP_TIERS.map((tier) => (
                  <button
                    key={tier.key}
                    type="button"
                    onClick={() => setPropKey(tier.key)}
                    className={`${styles.pill} ${propKey === tier.key ? styles.pillActive : ""}`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Risk Per Trade (% of Balance)</span>
              <div className={styles.pills}>
                {[0.25, 0.5, 1.0].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setRiskPerTradePct(pct)}
                    className={`${styles.pill} ${riskPerTradePct === pct ? styles.pillActive : ""}`}
                  >
                    {pct}% risk
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div className={`${styles.metric} ${styles.metricHighlight}`}>
              <span>Cost / $1K Real DD</span>
              <strong>${costPer1kDrawdown}</strong>
              <small>
                ${prop.feeUsd} fee / ${prop.realDrawdownUsd.toLocaleString()} DD
              </small>
            </div>
            <div className={styles.metric}>
              <span>Loss Streak Buffer</span>
              <strong>{consecutiveLossesToBreach} trades</strong>
              <small>At ${riskUsd} risk/trade before max DD</small>
            </div>
            <div className={styles.metric}>
              <span>Scaling Ceiling</span>
              <strong>Verified</strong>
              <small>{prop.scalingCeiling}</small>
            </div>
            <div className={styles.metric}>
              <span>US Availability</span>
              <strong>{prop.usOk.startsWith("Yes") ? "US Open" : "Check Geo"}</strong>
              <small>{prop.usOk}</small>
            </div>
          </div>

          <div className={styles.verdictBox}>
            <span className={styles.verdictTitle}>
              FUNDED RETENTION RULE ({prop.label.toUpperCase()})
            </span>
            <p>
              Real tradable capital is ${prop.realDrawdownUsd.toLocaleString()}{" "}
              (not the marketing headline). Keeping risk at {riskPerTradePct}%
              gives you a {consecutiveLossesToBreach}-loss survival cushion and
              protects against{" "}
              {prop.consistencyPct < 100
                ? `${prop.consistencyPct}% best-day consistency recalculations.`
                : "daily drawdown locks across payout cycles 1 through 5."}
            </p>
          </div>
        </>
      ) : null}

      {tab === "macro-scorecard" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Central Bank Divergence</span>
              <div className={styles.pills}>
                {([-2, -1, 0, 1, 2] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setCbScore(v)}
                    className={`${styles.pill} ${cbScore === v ? styles.pillActive : ""}`}
                  >
                    {v > 0 ? `+${v} Hawk` : v < 0 ? `${v} Dove` : "0 Flat"}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>2Y Yield Spread (US02Y-DE02Y)</span>
              <div className={styles.pills}>
                {([-2, 0, 1, 2] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setYieldScore(v)}
                    className={`${styles.pill} ${yieldScore === v ? styles.pillActive : ""}`}
                  >
                    {v > 0 ? `+${v} Rising` : v < 0 ? `${v} Falling` : "0 Flat"}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>CPI / NFP Surprise + Revisions</span>
              <div className={styles.pills}>
                {([-2, 0, 1, 2] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setCpiScore(v)}
                    className={`${styles.pill} ${cpiScore === v ? styles.pillActive : ""}`}
                  >
                    {v > 0 ? `+${v} Hot` : v < 0 ? `${v} Cool` : "0 Inline"}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>CFTC TFF COT Crowding Check</span>
              <div className={styles.pills}>
                <button
                  type="button"
                  onClick={() => setCotCrowded(false)}
                  className={`${styles.pill} ${!cotCrowded ? styles.pillActive : ""}`}
                >
                  Room to Run
                </button>
                <button
                  type="button"
                  onClick={() => setCotCrowded(true)}
                  className={`${styles.pill} ${cotCrowded ? styles.pillDanger : ""}`}
                >
                  Extreme Crowded (-1)
                </button>
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div
              className={`${styles.metric} ${Math.abs(totalMacroScore) >= 2 ? styles.metricHighlight : ""}`}
            >
              <span>Net Fundas Score</span>
              <strong>
                {totalMacroScore > 0 ? `+${totalMacroScore}` : totalMacroScore} /
                6
              </strong>
              <small>{macroBias}</small>
            </div>
            <div className={styles.metric}>
              <span>TradingView Formula</span>
              <strong>US02Y-DE02Y</strong>
              <small>Or US10Y-JP10Y for USD/JPY</small>
            </div>
            <div className={styles.metric}>
              <span>Prop News Guard</span>
              <strong>+/- 5 Min</strong>
              <small>Skip initial 60s spread spike</small>
            </div>
            <div className={styles.metric}>
              <span>AI Automation Hook</span>
              <strong>Claude / Codex</strong>
              <small>Score FOMC/CPI to typed JSON</small>
            </div>
          </div>

          <div className={styles.verdictBox}>
            <span className={styles.verdictTitle}>
              EXECUTION FILTER: {macroBias}
            </span>
            <p>
              Only take London or New York liquidity-sweep entries aligned with
              your net macro score ({totalMacroScore > 0 ? `+${totalMacroScore}` : totalMacroScore}).
              {cotCrowded
                ? " Caution: CFTC Leveraged Funds positioning is crowded; tighten trailing stops against squeeze reversals."
                : " Positioning is uncrowded, supporting multi-session post-news continuation pullbacks."}
            </p>
          </div>
        </>
      ) : null}

      <div className={styles.ctaWrap}>
        <WhatsAppLink
          href={getWhatsAppUrl(waMessage)}
          placement={`broker-macro-lab:${slug}`}
          intentTag={`lab-${tab}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.waCta}
        >
          <WhatsAppIcon size={17} aria-hidden />
          <span>
            {isBotTab
              ? "Try Our Broker-Ready Trading Bot 10 Days ($100 vs $11,000)"
              : "Get Free 12-Module Prep & Live Desk Access on WhatsApp"}
          </span>
        </WhatsAppLink>
        <p className={styles.trustLine}>
          INDEPENDENT EDUCATIONAL DESK · TIER-1 REGULATED CHECKS · ZERO
          GUARANTEED PROFITS
        </p>
      </div>
    </section>
  );
}

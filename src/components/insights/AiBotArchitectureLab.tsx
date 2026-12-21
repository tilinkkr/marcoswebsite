"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

export type AiBotLabMode =
  | "multi-agent-audit"
  | "no-vps-planner"
  | "overfit-survivor-filter";

type RegionKey =
  | "us-futures"
  | "us-fx"
  | "us-equities"
  | "gcc-uae"
  | "gcc-ksa";

const REGION_SPECS: Record<
  RegionKey,
  {
    label: string;
    regulator: string;
    bestRail: string;
    webhookEdge: string;
    latencyMs: string;
    guardrail: string;
  }
> = {
  "us-futures": {
    label: "US CME Futures (NQ/ES/GC)",
    regulator: "CFTC / CME Group (bypasses FIFO & $25K PDT)",
    bestRail: "Tradovate REST/WebSocket, Rithmic R|API+, or TopstepX",
    webhookEdge: "Cloudflare Worker / AWS us-east-1 -> CME Aurora",
    latencyMs: "18-35 ms edge-to-broker",
    guardrail:
      "Hard session flatten before 4:59 PM ET + exchange order-rate throttle + daily loss kill switch.",
  },
  "us-fx": {
    label: "US Spot Forex (CFTC/NFA)",
    regulator: "CFTC / NFA Rule 2-43(b) FIFO + 50:1 max leverage",
    bestRail: "OANDA v20 API, FOREX.com, or tastyfx (NFA 0509630)",
    webhookEdge: "Cloudflare Worker -> NY4 broker REST endpoint",
    latencyMs: "22-45 ms edge-to-NY4",
    guardrail:
      "FIFO-only net-position execution (no grid/hedging EAs); note IBKR blocks non-ECP (<$10M) retail spot FX.",
  },
  "us-equities": {
    label: "US Equities & Options",
    regulator: "SEC / FINRA ($25K PDT rule on margin accounts)",
    bestRail: "Alpaca Trading API, IBKR Gateway, or TradersPost",
    webhookEdge: "Cloudflare Worker / AWS us-east-1 -> US equity API",
    latencyMs: "15-32 ms edge-to-broker",
    guardrail:
      "Encode rolling 5-day PDT counter if equity < $25,000 + pre-market/after-hours spread filter.",
  },
  "gcc-uae": {
    label: "UAE / Dubai & Abu Dhabi (GCC)",
    regulator: "DFSA (DIFC) / ADGM FSRA / VARA (5:1 crypto derv cap)",
    bestRail: "Pepperstone DFSA, Equiti, IBKR, MetaApi, Binance VARA",
    webhookEdge: "Cloudflare edge / AWS us-east-1 (skips 100ms GCC RTT)",
    latencyMs: "24-48 ms via edge relay",
    guardrail:
      "Auto-flatten before 5:00 PM ET (1:00 AM GST) for Sharia swap-free compliance + IANA NY/London clocks (no DST drift).",
  },
  "gcc-ksa": {
    label: "Saudi Arabia, Qatar, Kuwait & Bahrain",
    regulator: "CMA Saudi / QFCRA / CBB (Sun-Thu local + 24/5 global)",
    bestRail: "IBKR Global, Saxo, MetaApi MT5, PickMyTrade Futures",
    webhookEdge: "Cloudflare Worker + SQS ACK (<200ms vs 3s TV limit)",
    latencyMs: "26-52 ms via edge relay",
    guardrail:
      "Respect CMA order-to-trade ratios + swap-free pre-rollover close (12:00 AM AST) + IANA timezone anchoring.",
  },
};

export function AiBotArchitectureLab({
  slug,
  initialMode = "multi-agent-audit",
}: {
  slug: string;
  initialMode?: AiBotLabMode;
}) {
  const [tab, setTab] = useState<AiBotLabMode>(initialMode);

  // Tab 1: Multi-Agent EV, Token Drag & $3K/mo Capital Audit
  const [winRate, setWinRate] = useState(87);
  const [rewardRatio, setRewardRatio] = useState(0.15);
  const [agentCount, setAgentCount] = useState<5 | 10 | 56>(10);
  const [targetMonthlyUsd, setTargetMonthlyUsd] = useState(3000);

  // Tab 2: US & GCC No-VPS Planner
  const [region, setRegion] = useState<RegionKey>("us-futures");
  const [stackMode, setStackMode] = useState<"nocode" | "serverless">(
    "serverless",
  );

  // Tab 3: 1,989 Strategy Survival & Self-Healing Filter
  const [ideasTested, setIdeasTested] = useState(1989);
  const [inSampleSharpe, setInSampleSharpe] = useState(2.4);
  const [frictionBps, setFrictionBps] = useState(8);

  // Calculations for Tab 1
  const lossRate = 100 - winRate;
  const evPer100Risk =
    (winRate / 100) * (100 * rewardRatio) - (lossRate / 100) * 100;
  const estTokenCostMonth =
    agentCount === 5 ? 65 : agentCount === 10 ? 145 : 1380;
  const capitalNeededConservative = Math.round(targetMonthlyUsd / 0.02);
  const evHealthy = evPer100Risk > 8;

  // Calculations for Tab 2
  const regionSpec = REGION_SPECS[region];
  const relayCost =
    stackMode === "serverless"
      ? "$0-$5/mo (Cloudflare Workers free tier + SQS)"
      : "$49-$99/mo (PickMyTrade / TradersPost / PineConnector Edge)";

  // Calculations for Tab 3
  const expectedFalsePositives = Math.max(
    1,
    Math.round(ideasTested * 0.048),
  );
  const frictionAdjustedSharpe = Math.max(
    0,
    Number((inSampleSharpe - frictionBps * 0.065 - Math.log10(ideasTested) * 0.36).toFixed(2)),
  );
  const estimatedSurvivors = Math.max(
    1,
    Math.round(ideasTested * (frictionAdjustedSharpe >= 1.1 ? 0.005 : 0.0015)),
  );
  const survivalPass = frictionAdjustedSharpe >= 1.05;

  const waMessage =
    tab === "multi-agent-audit"
      ? `Hi MARKOS Engineering Desk, I tested the AI Bot Expectancy Lab (${winRate}% win rate, ${rewardRatio}R, ${agentCount} agents) and want the 10-Day Trading Bot Starter Trial ($100 instead of $11,000 custom desk build). Region: ___.`
      : tab === "no-vps-planner"
        ? `Hi MARKOS Engineering Desk, I planned a ${stackMode === "serverless" ? "Cloudflare Serverless" : "No-Code Bridge"} TradingView 24/7 No-VPS bot for ${regionSpec.label}. Please share details for the 10-Day Trading Bot Trial ($100 vs $11,000 full build).`
        : `Hi MARKOS Engineering Desk, I ran the ${ideasTested}-Idea Overfitting & Self-Healing Filter (DSR-adjusted Sharpe ${frictionAdjustedSharpe}). I want to test your deterministic bot on the 10-Day Starter Trial ($100 vs $11,000 custom build).`;

  return (
    <section
      className={styles.card}
      aria-label="Interactive AI Trading Bot Engineering Lab"
    >
      <div className={styles.headerRow}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          INTERACTIVE QUANT ENGINEERING LAB
        </span>
        <span className={styles.subTag}>US &amp; GCC BOT ARCHITECTURE · 2026</span>
      </div>

      <h3 className={styles.title}>
        AI Trading Bot Expectancy, No-VPS Latency &amp; 1,989-Idea Filter
      </h3>
      <p className={styles.desc}>
        Stress-test viral AI bot claims, configure a compliant US or GCC
        zero-VPS TradingView stack, or calculate real strategy survival rates
        before risking live capital.
      </p>

      <div className={styles.tabs} role="tablist" aria-label="Lab modules">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "multi-agent-audit"}
          onClick={() => setTab("multi-agent-audit")}
          className={`${styles.tabBtn} ${tab === "multi-agent-audit" ? styles.tabActive : ""}`}
        >
          1. 87% Bot &amp; Agent Cost
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "no-vps-planner"}
          onClick={() => setTab("no-vps-planner")}
          className={`${styles.tabBtn} ${tab === "no-vps-planner" ? styles.tabActive : ""}`}
        >
          2. US &amp; GCC No-VPS Stack
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "overfit-survivor-filter"}
          onClick={() => setTab("overfit-survivor-filter")}
          className={`${styles.tabBtn} ${tab === "overfit-survivor-filter" ? styles.tabActive : ""}`}
        >
          3. 1,989-Idea Overfit Filter
        </button>
      </div>

      {tab === "multi-agent-audit" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Claimed Win Rate (%)</span>
              <div className={styles.pills}>
                {[45, 55, 70, 87].map((wr) => (
                  <button
                    key={wr}
                    type="button"
                    onClick={() => {
                      setWinRate(wr);
                      if (wr === 87) setRewardRatio(0.12);
                      if (wr === 45) setRewardRatio(2.2);
                      if (wr === 55) setRewardRatio(1.5);
                      if (wr === 70) setRewardRatio(0.65);
                    }}
                    className={`${styles.pill} ${winRate === wr ? styles.pillActive : ""}`}
                  >
                    {wr}%
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Avg Reward-to-Risk (R:R)</span>
              <div className={styles.pills}>
                {[0.12, 0.5, 1.5, 2.2].map((rr) => (
                  <button
                    key={rr}
                    type="button"
                    onClick={() => setRewardRatio(rr)}
                    className={`${styles.pill} ${rewardRatio === rr ? styles.pillActive : ""}`}
                  >
                    1 : {rr}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>AI Agent Swarm Size</span>
              <div className={styles.pills}>
                {([5, 10, 56] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setAgentCount(n)}
                    className={`${styles.pill} ${agentCount === n ? styles.pillActive : ""}`}
                  >
                    {n} Agents
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Monthly Goal Benchmark</span>
              <div className={styles.pills}>
                {[1000, 3000, 7000].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setTargetMonthlyUsd(goal)}
                    className={`${styles.pill} ${targetMonthlyUsd === goal ? styles.pillActive : ""}`}
                  >
                    ${goal.toLocaleString()}/mo
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div
              className={`${styles.metric} ${evHealthy ? styles.metricHighlight : styles.metricWarn}`}
            >
              <span>Expectancy / $100 Risk</span>
              <strong>
                {evPer100Risk >= 0 ? "+" : "-"}$
                {Math.abs(evPer100Risk).toFixed(2)}
              </strong>
              <small>
                {evHealthy ? "Positive live EV" : "Negative / Fragile EV"}
              </small>
            </div>
            <div className={styles.metric}>
              <span>Est. LLM API Drag</span>
              <strong>${estTokenCostMonth}/mo</strong>
              <small>Intraday polling for {agentCount} agents</small>
            </div>
            <div className={styles.metric}>
              <span>Capital at 2%/Mo Net</span>
              <strong>${capitalNeededConservative.toLocaleString()}</strong>
              <small>Realistic base for ${targetMonthlyUsd.toLocaleString()}/mo</small>
            </div>
            <div className={styles.metric}>
              <span>Recommended Risk Layer</span>
              <strong>External Code</strong>
              <small>Never enforce stops inside LLM prompts</small>
            </div>
          </div>

          <div
            className={`${styles.verdictBox} ${evHealthy ? "" : styles.verdictDanger}`}
          >
            <span className={styles.verdictTitle}>
              {evHealthy
                ? "MATHEMATICAL PASS: POSITIVE EXPECTANCY PROFILE"
                : "TRAP ALERT: HIGH WIN RATE WITH NEGATIVE OR FRAGILE EV"}
            </span>
            <p>
              {evHealthy
                ? `At ${winRate}% accuracy and 1:${rewardRatio} reward-to-risk, your raw expectancy is +$${evPer100Risk.toFixed(2)} per $100 risked. Pair a ${agentCount}-agent research layer with a deterministic Python/Rust execution engine and keep LLM token drag (~$${estTokenCostMonth}/mo) well below expected gross edge.`
                : `An ${winRate}% win rate with a ${rewardRatio}R payoff yields ${evPer100Risk >= 0 ? "+" : "-"}$${Math.abs(evPer100Risk).toFixed(2)} per $100 risked before spread and slippage. Wide stops inflate headline accuracy while one CPI/FOMC candle erases weeks of micro-wins.`}
            </p>
          </div>
        </>
      ) : null}

      {tab === "no-vps-planner" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Target Region &amp; Market</span>
              <div className={styles.pills}>
                {(Object.keys(REGION_SPECS) as RegionKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRegion(key)}
                    className={`${styles.pill} ${region === key ? styles.pillActive : ""}`}
                  >
                    {REGION_SPECS[key].label.split(" (")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Zero-VPS Relay Architecture</span>
              <div className={styles.pills}>
                <button
                  type="button"
                  onClick={() => setStackMode("serverless")}
                  className={`${styles.pill} ${stackMode === "serverless" ? styles.pillActive : ""}`}
                >
                  Cloudflare Worker / SQS
                </button>
                <button
                  type="button"
                  onClick={() => setStackMode("nocode")}
                  className={`${styles.pill} ${stackMode === "nocode" ? styles.pillActive : ""}`}
                >
                  No-Code Bridge (6 Steps)
                </button>
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div className={`${styles.metric} ${styles.metricHighlight}`}>
              <span>Compliance Scope</span>
              <strong>{region.startsWith("us") ? "US CFTC / SEC" : "GCC / Swap-Free"}</strong>
              <small>{regionSpec.regulator}</small>
            </div>
            <div className={styles.metric}>
              <span>Primary Broker Rails</span>
              <strong>API / Webhook</strong>
              <small>{regionSpec.bestRail}</small>
            </div>
            <div className={styles.metric}>
              <span>Edge Latency Target</span>
              <strong>{regionSpec.latencyMs}</strong>
              <small>{regionSpec.webhookEdge}</small>
            </div>
            <div className={styles.metric}>
              <span>Monthly Infra Cost</span>
              <strong>{stackMode === "serverless" ? "$0-$5/mo" : "$49-$99/mo"}</strong>
              <small>{relayCost}</small>
            </div>
          </div>

          <div className={styles.verdictBox}>
            <span className={styles.verdictTitle}>
              DEPLOY GUARDRAIL ({regionSpec.label.toUpperCase()})
            </span>
            <p>
              {regionSpec.guardrail} Always allowlist TradingView&apos;s 4 static
              IPv4 senders (52.89.214.238, 34.212.75.30, 54.218.53.128,
              52.32.178.7) and return HTTP 200 OK inside 3 seconds via an async
              queue.
            </p>
          </div>
        </>
      ) : null}

      {tab === "overfit-survivor-filter" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Total Strategy Ideas Tested</span>
              <div className={styles.pills}>
                {[50, 500, 1989, 9000].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setIdeasTested(count)}
                    className={`${styles.pill} ${ideasTested === count ? styles.pillActive : ""}`}
                  >
                    {count.toLocaleString()} ideas
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Raw In-Sample Sharpe</span>
              <div className={styles.pills}>
                {[1.4, 2.0, 2.4, 3.2].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setInSampleSharpe(s)}
                    className={`${styles.pill} ${inSampleSharpe === s ? styles.pillActive : ""}`}
                  >
                    {s.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Round-Trip Slippage + Spread</span>
              <div className={styles.pills}>
                {[3, 8, 15, 25].map((bps) => (
                  <button
                    key={bps}
                    type="button"
                    onClick={() => setFrictionBps(bps)}
                    className={`${styles.pill} ${frictionBps === bps ? styles.pillActive : ""}`}
                  >
                    {bps} bps
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div className={styles.metric}>
              <span>False Positives (Noise)</span>
              <strong>~{expectedFalsePositives}</strong>
              <small>Spurious winners at 5% chance</small>
            </div>
            <div
              className={`${styles.metric} ${survivalPass ? styles.metricHighlight : styles.metricWarn}`}
            >
              <span>DSR + Friction Sharpe</span>
              <strong>{frictionAdjustedSharpe.toFixed(2)}</strong>
              <small>After multiple-testing haircut</small>
            </div>
            <div className={styles.metric}>
              <span>True OOS Survivors</span>
              <strong>~{estimatedSurvivors}</strong>
              <small>
                {((estimatedSurvivors / ideasTested) * 100).toFixed(2)}% of{" "}
                {ideasTested.toLocaleString()}
              </small>
            </div>
            <div className={styles.metric}>
              <span>Self-Healing Mode</span>
              <strong>Sandbox PR Only</strong>
              <small>Never mutate live risk code</small>
            </div>
          </div>

          <div
            className={`${styles.verdictBox} ${survivalPass ? "" : styles.verdictWait}`}
          >
            <span className={styles.verdictTitle}>
              {survivalPass
                ? "SURVIVAL GATE CLEARED: READY FOR 14-DAY SHADOW PAPER INCUBATION"
                : "OVERFIT WARNING: HIGH PROBABILITY OF BACKTEST OVERFITTING (PBO)"}
            </span>
            <p>
              {survivalPass
                ? `After penalizing for ${ideasTested.toLocaleString()} trials and ${frictionBps} bps execution friction, an estimated ~${estimatedSurvivors} structural setups survive. Route live self-healing strictly through signed Git rollback + Docker walk-forward PRs.`
                : `Testing ${ideasTested.toLocaleString()} variations creates ~${expectedFalsePositives} lucky backtests by pure noise. At ${frictionBps} bps round-trip friction, net Sharpe collapses to ${frictionAdjustedSharpe.toFixed(2)}. Simplify to 2-3 structural factors and validate via CSCV (PBO < 0.05).`}
            </p>
          </div>
        </>
      ) : null}

      <div className={styles.ctaWrap}>
        <WhatsAppLink
          href={getWhatsAppUrl(waMessage)}
          placement={`ai-bot-lab:${slug}`}
          intentTag={`lab-${tab}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.waCta}
        >
          <WhatsAppIcon size={17} aria-hidden />
          <span>
            Try Our Trading Bot 10 Days ($100 vs $11,000 Custom Desk)
          </span>
        </WhatsAppLink>
        <p className={styles.trustLine}>
          TRANSPARENT SOFTWARE ACCESS · US &amp; GCC READY · DETERMINISTIC RISK
          CAPS · NO GUARANTEED PROFITS
        </p>
      </div>
    </section>
  );
}

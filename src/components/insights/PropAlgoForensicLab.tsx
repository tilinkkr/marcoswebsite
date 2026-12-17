"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

type AuditTab = "viral" | "prop-check" | "manual-vs-ai";

const VIRAL_CLAIMS = [
  {
    id: "grok-89",
    label: "6 Grok Bots ($89 -> $68K)",
    headline: "6 Grok Bots Turned $89 Into $68,000",
    riskTone: "danger" as const,
    realMath:
      "Classic survivorship bias + unverified paper/Polymarket rebate dashboards. In the verified real-money nof1.ai Alpha Arena Season 1 ($10K real capital), Grok 4 finished -45.38% and Claude Sonnet 4.5 finished -30.81%.",
    propBanRisk: "EXTREME (High-leverage bursts breach 5% daily loss immediately)",
  },
  {
    id: "grok-500k",
    label: "7 Grok Bots ($500K Bust)",
    headline: "7 Grok Bots Busted on $500K Trading Setup",
    riskTone: "danger" as const,
    realMath:
      "Demonstrates what actually happens when autonomous LLM prompts face volatility regime shifts without deterministic risk kill-switches: correlated over-leveraging wipes equity fast.",
    propBanRisk: "HIGH (Unthrottled LLM order sizing violates daily drawdown)",
  },
  {
    id: "strategies-9000",
    label: "9,000+ Strategies / 1,411%",
    headline: "Tested 9,000+ Strategies With Claude Code -> +1,411% Bot",
    riskTone: "wait" as const,
    realMath:
      "Bailey & Lopez de Prado Multiple-Testing Bias: running 9,000 parameter sweeps guarantees random noise produces Sharpe 2.5+ backtests whose Deflated Sharpe Ratio collapses near 0% out-of-sample, especially with TradingView's default 0% fee & 0-tick slippage.",
    propBanRisk: "MEDIUM-HIGH (Overfitted rules decay on Day 1 of live eval)",
  },
  {
    id: "claude-220k",
    label: "Claude $220K / 64d & $3K/mo",
    headline: "Claude Quant Bot Made $220K in 64 Days / $3K Monthly Fable Bot",
    riskTone: "wait" as const,
    realMath:
      "64-day trend snapshots exclude choppy regimes and live slippage. Earning $3,000/month requires $100K funded capital at a disciplined 3%/month; attempting it on a $5K account requires 60%/month (guaranteed blowup).",
    propBanRisk: "MEDIUM (Single big day breaches 15%-40% consistency caps)",
  },
  {
    id: "claude-hft",
    label: "Claude Code HFT Machine",
    headline: "Turn Claude Code Into an HFT Machine",
    riskTone: "danger" as const,
    realMath:
      "1,000,000x physics mismatch: real colocated HFT runs in 700 nanoseconds to 3 microseconds on FPGAs; frontier LLM APIs take 100ms to 2,000ms. Use Claude offline to write clean Rust/Python/MQL5 code, never millisecond scalping.",
    propBanRisk: "INSTANT BAN (FTMO, FundedNext, Topstep & Apex ban HFT)",
  },
] as const;

const MANUAL_AI_ROWS = [
  {
    metric: "Emotional Discipline",
    manual: "Prone to revenge trading after 2 losses",
    pureAi: "Zero emotion, follows code blindly",
    hybrid: "WINNER: Hard automated daily lockout protects human bias",
  },
  {
    metric: "Sudden CPI / Black-Swan Shocks",
    manual: "Can step aside & flatten instantly",
    pureAi: "Gets slipped hard unless coded with news locks",
    hybrid: "WINNER: Human macro veto + automated stop guard",
  },
  {
    metric: "Prop Firm Payout Approval",
    manual: "Highest (100% organic behavioral signature)",
    pureAi: "Risky if using shared/HFT/high-frequency EAs",
    hybrid: "WINNER: Personal-device execution + compliant risk panel",
  },
  {
    metric: "Consistency & Journal Audit",
    manual: "Often skips logging losing setups",
    pureAi: "100% logged, but struggles with regime shifts",
    hybrid: "WINNER: Automated Postgres log + offline Claude audit",
  },
] as const;

export function PropAlgoForensicLab({ slug }: { slug: string }) {
  const [tab, setTab] = useState<AuditTab>("viral");
  const [claimId, setClaimId] = useState<string>(VIRAL_CLAIMS[0].id);
  const [activeDim, setActiveDim] = useState<number>(0);

  // Prop compliance checker toggles
  const [ownCode, setOwnCode] = useState(true);
  const [holdOver2Min, setHoldOver2Min] = useState(true);
  const [hardDailyKill, setHardDailyKill] = useState(true);
  const [usesHftOrTick, setUsesHftOrTick] = useState(false);
  const [sharedPassBot, setSharedPassBot] = useState(false);

  const activeClaim =
    VIRAL_CLAIMS.find((c) => c.id === claimId) ?? VIRAL_CLAIMS[0];

  const complianceVerdict =
    usesHftOrTick || sharedPassBot
      ? {
          tone: "danger" as const,
          badge: "RED ALERT - HIGH PROP PAYOUT BAN PROBABILITY",
          detail:
            "HFT tick-scalping, latency arbitrage, and shared commercial/free 'challenge-passer' EAs trigger automated trade-cluster & server-spam bans across FTMO, FundedNext, Topstep, and Apex at payout review.",
        }
      : ownCode && holdOver2Min && hardDailyKill
        ? {
            tone: "ok" as const,
            badge: "GREEN - COMPLIANT FREE PROP-ALGO ARCHITECTURE",
            detail:
              "Personal non-shared logic + >2-minute average hold + hard daily equity kill-switch satisfies FTMO/The5ers custom EA rules (still verify FundedNext >=$50K manual-only and Topstep local-device no-VPS rules).",
          }
        : {
            tone: "wait" as const,
            badge: "AMBER - HARDEN RISK GUARD BEFORE EVALUATION",
            detail:
              "Add a deterministic daily equity kill-switch (lock out at -2.5% before a -5% breach) and ensure trade holds stay cleanly above 2 minutes so your fills never look like toxic tick scalping.",
          };

  const waHref = getWhatsAppUrl(
    `Hi MARKOS Desk, I ran the Prop Algo Forensic Lab (${complianceVerdict.badge}) and want help auditing my free prop-firm algo rules or getting the Free 12-Video Passing Course. [Ref: ${slug.slice(0, 28)}]`,
  );

  return (
    <section
      className={styles.wrap}
      aria-label="Interactive Prop Algo & Viral AI Bot Forensic Lab"
    >
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>
            INTERACTIVE JS LAB · VIRAL BOT AUDIT &amp; PROP COMPLIANCE
          </p>
          <h3 className={styles.title}>
            Forensic AI Bot Reality Checker &amp; Free Prop-Algo Auditor
          </h3>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Audit lab tab">
          {(
            [
              ["viral", "Viral Claims Audit"],
              ["prop-check", "Prop Algo Checker"],
              ["manual-vs-ai", "Manual vs AI"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? styles.tabActive : styles.tab}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "viral" && (
        <div>
          <div className={styles.presetRow}>
            {VIRAL_CLAIMS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={
                  claimId === c.id ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setClaimId(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div
            className={
              activeClaim.riskTone === "danger"
                ? styles.verdictDanger
                : styles.verdictWait
            }
          >
            <span className={styles.verdictBadge}>{activeClaim.headline}</span>
            <p className={styles.verdictCopy}>{activeClaim.realMath}</p>
            <p className={styles.verdictCopy} style={{ marginTop: "0.45rem" }}>
              <strong>Prop-Firm Payout Risk:</strong> {activeClaim.propBanRisk}
            </p>
          </div>
        </div>
      )}

      {tab === "prop-check" && (
        <div>
          <p className={styles.helperNote}>
            Toggle your bot&apos;s exact traits to test 2026 prop-firm payout
            compliance instantaneously:
          </p>
          <div className={styles.presetRow}>
            <button
              type="button"
              className={ownCode ? styles.presetActive : styles.presetBtn}
              onClick={() => setOwnCode((v) => !v)}
            >
              {ownCode ? "[ON]" : "[OFF]"} 100% Own Unique Code
            </button>
            <button
              type="button"
              className={holdOver2Min ? styles.presetActive : styles.presetBtn}
              onClick={() => setHoldOver2Min((v) => !v)}
            >
              {holdOver2Min ? "[ON]" : "[OFF]"} Avg Hold &gt; 2 Mins
            </button>
            <button
              type="button"
              className={hardDailyKill ? styles.presetActive : styles.presetBtn}
              onClick={() => setHardDailyKill((v) => !v)}
            >
              {hardDailyKill ? "[ON]" : "[OFF]"} Hard Daily Loss Kill-Switch
            </button>
            <button
              type="button"
              className={usesHftOrTick ? styles.presetActive : styles.presetBtn}
              onClick={() => setUsesHftOrTick((v) => !v)}
            >
              {usesHftOrTick ? "[ON]" : "[OFF]"} HFT / Tick-Scalping
            </button>
            <button
              type="button"
              className={sharedPassBot ? styles.presetActive : styles.presetBtn}
              onClick={() => setSharedPassBot((v) => !v)}
            >
              {sharedPassBot ? "[ON]" : "[OFF]"} Shared / Telegram Passer EA
            </button>
          </div>

          <div
            className={
              complianceVerdict.tone === "ok"
                ? styles.verdictOk
                : complianceVerdict.tone === "danger"
                  ? styles.verdictDanger
                  : styles.verdictWait
            }
          >
            <span className={styles.verdictBadge}>
              {complianceVerdict.badge}
            </span>
            <p className={styles.verdictCopy}>{complianceVerdict.detail}</p>
          </div>
        </div>
      )}

      {tab === "manual-vs-ai" && (
        <div>
          <div className={styles.presetRow}>
            {MANUAL_AI_ROWS.map((row, idx) => (
              <button
                key={row.metric}
                type="button"
                className={
                  activeDim === idx ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setActiveDim(idx)}
              >
                {row.metric}
              </button>
            ))}
          </div>
          {(() => {
            const row = MANUAL_AI_ROWS[activeDim] ?? MANUAL_AI_ROWS[0];
            return (
              <div className={styles.levelGrid}>
                <div className={styles.levelCard}>
                  <span className={styles.levelTag}>100% MANUAL TRADER</span>
                  <strong
                    className={styles.levelVal}
                    style={{ fontSize: "0.84rem" }}
                  >
                    {row.manual}
                  </strong>
                </div>
                <div className={styles.levelCard}>
                  <span className={styles.levelTag}>100% AUTONOMOUS AI</span>
                  <strong
                    className={styles.levelVal}
                    style={{ fontSize: "0.84rem" }}
                  >
                    {row.pureAi}
                  </strong>
                </div>
                <div className={styles.levelCardFocus}>
                  <span className={styles.levelTag}>HYBRID HUMAN + AI DESK</span>
                  <strong
                    className={styles.levelVal}
                    style={{ fontSize: "0.84rem" }}
                  >
                    {row.hybrid}
                  </strong>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      <div className={styles.footerBar}>
        <p className={styles.footerCopy}>
          Need a compliant personal MT5/Python risk guard or our Free 12-Video
          Funded Account Passing Course?
        </p>
        <WhatsAppLink
          href={waHref}
          placement={`lab-prop-algo:${slug}`}
          intentTag="prop-algo-forensic-lab"
          captionVariant="prop-algo-lab-v1"
          className={styles.waBtn}
        >
          <WhatsAppIcon size={16} aria-hidden />
          <span>Audit My Prop Algo / Free Course</span>
        </WhatsAppLink>
      </div>
    </section>
  );
}

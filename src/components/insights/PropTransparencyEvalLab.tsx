"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

export type TransparencyLabTab =
  | "futures-compare"
  | "instant-cost"
  | "rule-audit";

type FuturesSize = "50K" | "100K" | "150K";

const FUTURES_DATA: Record<
  FuturesSize,
  {
    mll: number;
    mffuBuffer: number;
    mffuBuilderPromo: number;
    mffuRapidPromo: number;
    mffuProPromo: number;
    topstepStdMonthly: number;
    topstepActivation: number;
    topstepNoActMonthly: number;
    topstepStdCap: number;
    topstepConsCap: number;
  }
> = {
  "50K": {
    mll: 2000,
    mffuBuffer: 2100,
    mffuBuilderPromo: 92,
    mffuRapidPromo: 125,
    mffuProPromo: 159,
    topstepStdMonthly: 49,
    topstepActivation: 149,
    topstepNoActMonthly: 95,
    topstepStdCap: 2000,
    topstepConsCap: 3000,
  },
  "100K": {
    mll: 3000,
    mffuBuffer: 3100,
    mffuBuilderPromo: 197,
    mffuRapidPromo: 249,
    mffuProPromo: 281,
    topstepStdMonthly: 99,
    topstepActivation: 149,
    topstepNoActMonthly: 149,
    topstepStdCap: 3000,
    topstepConsCap: 4000,
  },
  "150K": {
    mll: 4500,
    mffuBuffer: 4600,
    mffuBuilderPromo: 279,
    mffuRapidPromo: 324,
    mffuProPromo: 390,
    topstepStdMonthly: 199,
    topstepActivation: 149,
    topstepNoActMonthly: 229,
    topstepStdCap: 5000,
    topstepConsCap: 6000,
  },
};

type InstantModelKey =
  | "ftmo-2step-100k"
  | "ftmo-instant-100k"
  | "fundingpips-zero-100k"
  | "fundednext-instant-10k"
  | "the5ers-hyper-20k"
  | "rzr-enhanced-100k";

const INSTANT_MODELS: Record<
  InstantModelKey,
  {
    label: string;
    shortName: string;
    feeUsd: number;
    usableDdUsd: number;
    ddType: string;
    consistency: string;
    scalingCap: string;
    riskTier: "clean" | "caution" | "danger";
    verdict: string;
  }
> = {
  "ftmo-2step-100k": {
    label: "FTMO 2-Step Classic $100K (~EUR 540 / $585)",
    shortName: "FTMO 2-Step $100K",
    feeUsd: 585,
    usableDdUsd: 10000,
    ddType: "5% Daily / 10% Static",
    consistency: "None on Classic / Swing (100% fee refund on Payout #1)",
    scalingCap: "$2,000,000 (+25% / 4 mo)",
    riskTier: "clean",
    verdict:
      "Benchmark static efficiency (~$58.50 per $1K real drawdown) plus refundable fee and full $2M scaling. Note: ftmo.com/en is listed on the RBI Alert List for Indian residents.",
  },
  "ftmo-instant-100k": {
    label: "FTMO Instant $100K (~EUR 2,999 / $3,240)",
    shortName: "FTMO Instant $100K",
    feeUsd: 3240,
    usableDdUsd: 10000,
    ddType: "3% Daily / 10% Trailing",
    consistency: "Strict 30% single-day consistency cap (non-refundable)",
    scalingCap: "EXCLUDED from $2M Scaling",
    riskTier: "danger",
    verdict:
      "Costs ~5.5x more per $1K of drawdown than FTMO 2-Step while tightening daily loss to 3%, enforcing a 30% consistency cap, and excluding you from the $2M scaling track.",
  },
  "fundingpips-zero-100k": {
    label: "FundingPips Zero Instant $100K ($444)",
    shortName: "FundingPips Zero $100K",
    feeUsd: 444,
    usableDdUsd: 5000,
    ddType: "3% Daily / 5% Trailing",
    consistency: "15% best-day cap + 7x 0.25% days + first 3% non-withdrawable",
    scalingCap: "Multi-tier (Not on RBI List)",
    riskTier: "caution",
    verdict:
      "Low upfront cost ($88.80 per $1K trailing drawdown) and 95% split, but the 15% consistency cap + 3% non-withdrawable buffer demand ultra-tight 0.25% risk per trade.",
  },
  "fundednext-instant-10k": {
    label: "FundedNext Stellar Instant $10K ($299.99)",
    shortName: "FundedNext Instant $10K",
    feeUsd: 300,
    usableDdUsd: 600,
    ddType: "No DLL / 6% Trailing",
    consistency: "On-demand at 5% growth; +/-5m news counts 40%",
    scalingCap: "Up to $4,000,000 cap",
    riskTier: "caution",
    verdict:
      "High effective cost per $1K of drawdown ($500/$1K DD) versus 2-step evaluations, suited strictly to disciplined traders prioritizing zero daily loss limit.",
  },
  "the5ers-hyper-20k": {
    label: "The5ers Hyper Growth 1-Step $20K ($850)",
    shortName: "The5ers Hyper $20K",
    feeUsd: 850,
    usableDdUsd: 1200,
    ddType: "3% Soft Pause / 6% Static",
    consistency: "No consistency cap; unlimited time; 3% daily is pause not breach",
    scalingCap: "DOUBLES every +10% -> $4M",
    riskTier: "clean",
    verdict:
      "Fastest career doubling engine in prop trading: every +10% net profit doubles your capital up to $4,000,000 with a soft 3% daily pause instead of termination.",
  },
  "rzr-enhanced-100k": {
    label: "RZR Funded (ex-Hantec) Enhanced 2-Step $100K (~$579)",
    shortName: "RZR Funded $100K",
    feeUsd: 579,
    usableDdUsd: 10000,
    ddType: "5% Daily / 10% Static",
    consistency: "None on Enhanced; obey 3-min rule & +/-3m funded news",
    scalingCap: "$200K base + India OK",
    riskTier: "clean",
    verdict:
      "Strong Hantec Markets broker-backed MT5 liquidity ($57.90 per $1K static drawdown); respect the 3-minute minimum trade duration and +/-3m funded news rules.",
  },
};

const TRANSPARENCY_CHECKS = [
  {
    id: "dd",
    label: "Verified Balance vs. Equity Drawdown & Trailing Lock Rule",
    weight: 20,
    detail:
      "Confirmed midnight equity vs closed-balance reset and static vs intraday trailing floor.",
  },
  {
    id: "activation",
    label: "Calculated Total Cost-to-Payout (Eval + Rebill + Activation + Buffer)",
    weight: 15,
    detail:
      "Factored in $149 Topstep Std activation, $2,100 MFFU 50K buffer & 2%-3.5% Indian card FX markup.",
  },
  {
    id: "consistency",
    label: "Audited Consistency Cap & Minimum Hold-Time Rule (15%-55% / 3-Min)",
    weight: 15,
    detail:
      "Checked best-day caps (FundingPips Zero 15%, FTMO Instant 30%, Topstep 40%-55%) & RZR 3-min rule.",
  },
  {
    id: "news",
    label: "Verified Exact Red-Folder News Window (+/-2m, +/-3m, or +/-5m)",
    weight: 10,
    detail:
      "Checked whether pre-placed SL/TP fills during CPI/NFP/FOMC void funded profits.",
  },
  {
    id: "payout-proof",
    label: "Cross-Checked Payout Junction (On-Chain) & PropFirmMatch Trackers",
    weight: 15,
    detail:
      "Verified independent settlement volume instead of Telegram screenshots or hype.",
  },
  {
    id: "jurisdiction",
    label: "Checked Live Country Acceptance & RBI Alert List / Local Regulator",
    weight: 15,
    detail:
      "Verified live India/UAE/US/UK acceptance and checked FTMO RBI Alert List vs non-listed peers.",
  },
  {
    id: "wire-rail",
    label: "Confirmed Riseworks / Direct Bank Wire Payout Rail (Zero USDT P2P)",
    weight: 10,
    detail:
      "Verified letter-for-letter KYC match across prop account, PAN/Passport, Riseworks & personal bank.",
  },
] as const;

export function PropTransparencyEvalLab({
  slug,
  initialTab = "futures-compare",
}: {
  slug: string;
  initialTab?: TransparencyLabTab;
}) {
  const [tab, setTab] = useState<TransparencyLabTab>(initialTab);
  const [futuresSize, setFuturesSize] = useState<FuturesSize>("50K");
  const [monthsToPass, setMonthsToPass] = useState<number>(1);
  const [instantKey, setInstantKey] =
    useState<InstantModelKey>("ftmo-instant-100k");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    dd: true,
    activation: true,
    "wire-rail": true,
  });

  const fSpec = FUTURES_DATA[futuresSize];
  const topstepStdTotal =
    fSpec.topstepStdMonthly * monthsToPass + fSpec.topstepActivation;
  const topstepNoActTotal = fSpec.topstepNoActMonthly * monthsToPass;
  const mffuRapidTotal = fSpec.mffuRapidPromo;
  const topstepCostPer1k = Math.round((topstepStdTotal / fSpec.mll) * 1000);
  const mffuCostPer1k = Math.round((mffuRapidTotal / fSpec.mll) * 1000);

  const iSpec = INSTANT_MODELS[instantKey];
  const instantCostPer1k = Math.round((iSpec.feeUsd / iSpec.usableDdUsd) * 1000);

  const auditScore = TRANSPARENCY_CHECKS.reduce(
    (sum, item) => sum + (checkedIds[item.id] ? item.weight : 0),
    0,
  );

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const waHref = getWhatsAppUrl(
    tab === "futures-compare"
      ? `Hi MARKOS Desk, I ran the MFFU vs Topstep ${futuresSize} calculator (${monthsToPass} mo pass: Topstep $${topstepStdTotal} vs MFFU Rapid ~$${mffuRapidTotal}) on ${slug} and want a 60-second rule & country audit before buying.`
      : tab === "instant-cost"
        ? `Hi MARKOS Desk, I audited ${iSpec.shortName} ($${instantCostPer1k} per $1K real drawdown) on ${slug} and want help selecting a clean static or fast-scaling funded account.`
        : `Hi MARKOS Desk, my Pre-Purchase Prop Transparency score is ${auditScore}/100 on ${slug}. Please run a free 60-second rule, RBI Alert List & Riseworks check on my target firm.`,
  );

  return (
    <section
      className={styles.card}
      id="prop-transparency-eval-lab"
      aria-label="Interactive Prop Firm Real Drawdown Cost and Pre-Purchase Transparency Lab"
    >
      <div className={styles.headerRow}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          INTERACTIVE 2026 BUYER AUDIT LAB
        </span>
        <span className={styles.subTag}>DEC 2026 VERIFIED FEE &amp; RULE MATH</span>
      </div>

      <h3 className={styles.title}>
        Before You Swipe Your Card: Real Drawdown Cost &amp; Rule Trap Audit
      </h3>
      <p className={styles.desc}>
        Test exact cost per $1,000 of usable drawdown across MFFU vs. Topstep,
        FTMO Instant vs. 2-Step, and our 7-point pre-purchase transparency gate
        before paying any checkout fee.
      </p>

      <div className={styles.tabs} role="tablist" aria-label="Audit modes">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "futures-compare"}
          className={`${styles.tabBtn} ${
            tab === "futures-compare" ? styles.tabActive : ""
          }`}
          onClick={() => setTab("futures-compare")}
        >
          1. MFFU vs Topstep
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "instant-cost"}
          className={`${styles.tabBtn} ${
            tab === "instant-cost" ? styles.tabActive : ""
          }`}
          onClick={() => setTab("instant-cost")}
        >
          2. Instant vs 2-Step Math
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "rule-audit"}
          className={`${styles.tabBtn} ${
            tab === "rule-audit" ? styles.tabActive : ""
          }`}
          onClick={() => setTab("rule-audit")}
        >
          3. 7-Point Rule Gate
        </button>
      </div>

      {tab === "futures-compare" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Account Size (CME Futures)</span>
              <div className={styles.pills}>
                {(["50K", "100K", "150K"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`${styles.pill} ${
                      futuresSize === sz ? styles.pillActive : ""
                    }`}
                    onClick={() => setFuturesSize(sz)}
                  >
                    ${sz}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.group}>
              <span className={styles.label}>
                Months to Pass Evaluation ({monthsToPass} mo)
              </span>
              <div className={styles.pills}>
                {[1, 2, 3].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`${styles.pill} ${
                      monthsToPass === m ? styles.pillActive : ""
                    }`}
                    onClick={() => setMonthsToPass(m)}
                  >
                    {m} {m === 1 ? "Month" : "Months"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.metricsFour}>
            <div className={styles.metric}>
              <span>Topstep Std Total</span>
              <strong>${topstepStdTotal}</strong>
              <small>
                ${fSpec.topstepStdMonthly}/mo x {monthsToPass} + $149 act. ($
                {topstepCostPer1k}/$1K MLL)
              </small>
            </div>
            <div className={styles.metric}>
              <span>Topstep $0-Act. Path</span>
              <strong>${topstepNoActTotal}</strong>
              <small>
                ${fSpec.topstepNoActMonthly}/mo x {monthsToPass} · Caps $
                {fSpec.topstepStdCap.toLocaleString()}/$
                {fSpec.topstepConsCap.toLocaleString()}
              </small>
            </div>
            <div className={`${styles.metric} ${styles.metricHighlight}`}>
              <span>MFFU Rapid (Promo)</span>
              <strong>~${mffuRapidTotal}</strong>
              <small>
                One-time, $0 act. (~${mffuCostPer1k}/$1K MLL) · 24h daily payouts
              </small>
            </div>
            <div className={styles.metric}>
              <span>MFFU Buffer &amp; Split</span>
              <strong>90/10 Split</strong>
              <small>
                ${fSpec.mffuBuffer.toLocaleString()} sim buffer · Builder ~$
                {fSpec.mffuBuilderPromo} / Pro ~${fSpec.mffuProPromo}
              </small>
            </div>
          </div>

          <div className={styles.verdictBox}>
            <span className={styles.verdictTitle}>
              DEC 2026 FUTURES COST VERDICT
            </span>
            <p>
              Topstep ended its legacy 100% first-$10K split for signups after
              Jan 12, 2026 (now 90/10 standard). Over {monthsToPass}{" "}
              {monthsToPass === 1 ? "month" : "months"}, Topstep Standard costs $
              {topstepStdTotal} (No-Activation: ${topstepNoActTotal}) versus MFFU
              Rapid at ~${mffuRapidTotal} one-time with zero activation fee once
              you clear the ${fSpec.mffuBuffer.toLocaleString()} sim buffer.
            </p>
          </div>
        </>
      ) : null}

      {tab === "instant-cost" ? (
        <>
          <div className={styles.group} style={{ marginBottom: "1rem" }}>
            <label htmlFor="instant-model-select" className={styles.label}>
              Select Instant, 1-Step, or 2-Step Account to Audit
            </label>
            <select
              id="instant-model-select"
              className={styles.numInput}
              value={instantKey}
              onChange={(e) =>
                setInstantKey(e.target.value as InstantModelKey)
              }
            >
              {Object.entries(INSTANT_MODELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.metricsFour}>
            <div
              className={`${styles.metric} ${
                iSpec.riskTier === "danger"
                  ? styles.metricWarn
                  : styles.metricHighlight
              }`}
            >
              <span>Cost Per $1K Real DD</span>
              <strong>${instantCostPer1k}</strong>
              <small>
                Fee ${iSpec.feeUsd.toLocaleString()} / $
                {iSpec.usableDdUsd.toLocaleString()} usable DD
              </small>
            </div>
            <div className={styles.metric}>
              <span>Drawdown Rule</span>
              <strong>{iSpec.ddType}</strong>
              <small>Real breach cushion</small>
            </div>
            <div className={styles.metric}>
              <span>Hidden Consistency Gate</span>
              <strong>{iSpec.shortName}</strong>
              <small>{iSpec.consistency}</small>
            </div>
            <div className={styles.metric}>
              <span>Max Scaling Ceiling</span>
              <strong>{iSpec.scalingCap}</strong>
              <small>Confirm live T&amp;Cs at checkout</small>
            </div>
          </div>

          <div
            className={`${styles.verdictBox} ${
              iSpec.riskTier === "danger"
                ? styles.verdictDanger
                : iSpec.riskTier === "caution"
                  ? styles.verdictWait
                  : ""
            }`}
          >
            <span className={styles.verdictTitle}>
              DRAWDOWN EFFICIENCY AUDIT
            </span>
            <p>{iSpec.verdict}</p>
          </div>
        </>
      ) : null}

      {tab === "rule-audit" ? (
        <>
          <div className={styles.metricsFour}>
            <div
              className={`${styles.metric} ${
                auditScore >= 85
                  ? styles.metricHighlight
                  : auditScore < 60
                    ? styles.metricWarn
                    : ""
              }`}
            >
              <span>Transparency Score</span>
              <strong>{auditScore} / 100</strong>
              <small>
                {auditScore >= 85
                  ? "Buyer-Ready"
                  : auditScore >= 60
                    ? "Verify Missing Gates"
                    : "Do Not Swipe Yet"}
              </small>
            </div>
            <div className={styles.metric}>
              <span>Checks Passed</span>
              <strong>
                {Object.values(checkedIds).filter(Boolean).length} /{" "}
                {TRANSPARENCY_CHECKS.length}
              </strong>
              <small>Pre-checkout gate</small>
            </div>
            <div className={styles.metric}>
              <span>India RBI Check</span>
              <strong>Verify Live</strong>
              <small>FTMO listed; FundingPips &amp; FundedNext not listed</small>
            </div>
            <div className={styles.metric}>
              <span>Safe Payout Rail</span>
              <strong>Riseworks Wire</strong>
              <small>Download e-FIRA; zero USDT P2P</small>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            {TRANSPARENCY_CHECKS.map((item) => {
              const active = Boolean(checkedIds[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className={`${styles.pill} ${
                    active ? styles.pillActive : ""
                  }`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    textAlign: "left",
                    padding: "0.6rem 0.75rem",
                    gap: "0.2rem",
                  }}
                >
                  <span>
                    {active ? "[x] " : "[ ] "}
                    {item.label} (+{item.weight} pts)
                  </span>
                  <span
                    style={{
                      fontSize: "0.66rem",
                      opacity: 0.72,
                      fontWeight: 400,
                    }}
                  >
                    {item.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      <div className={styles.ctaWrap}>
        <WhatsAppLink
          href={waHref}
          placement="article-interactive-lab"
          intentTag={`transparency-lab-${tab}`}
          captionVariant="lab-cta-v1"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.waCta}
        >
          <WhatsAppIcon size={16} aria-hidden />
          <span>Run Free 60-Second Pre-Buy Rule Audit on WhatsApp</span>
        </WhatsAppLink>
        <p className={styles.trustLine}>
          EDUCATIONAL BUYER AUDIT TOOL ONLY · ZERO PAID SIGNALS · VERIFY LIVE
          FIRM T&amp;CS BEFORE CHECKOUT
        </p>
      </div>
    </section>
  );
}

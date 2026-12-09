"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { notifyDeskCalculatorInteraction } from "@/components/insights/EditorialDeskCard";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./funded-risk-calculator.module.css";

export type InstrumentKey =
  | "xauusd"
  | "eurusd"
  | "gbpusd"
  | "usdjpy"
  | "gbpjpy"
  | "audusd"
  | "usdcad"
  | "eurjpy"
  | "mnq";

type InstrumentSpec = {
  label: string;
  shortLabel: string;
  slLabel: string;
  formatSize: (riskUsd: number) => string;
  unitHint: string;
};

const INSTRUMENTS: Record<InstrumentKey, InstrumentSpec> = {
  xauusd: {
    label: "XAUUSD (Gold)",
    shortLabel: "XAUUSD",
    slLabel: "$3.00 (300-pip) SL",
    formatSize: (riskUsd) => {
      // 0.01 lot = $1 per $1 move -> at $3 SL, 0.01 lot risks $3.
      const lots = Math.max(0.01, Math.round((riskUsd / 300) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At $3 Gold stop-loss",
  },
  eurusd: {
    label: "EURUSD",
    shortLabel: "EURUSD",
    slLabel: "10-pip SL",
    formatSize: (riskUsd) => {
      // 1.00 lot = $10/pip -> 10-pip SL = $100/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 100) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 10-pip SL ($10/pip)",
  },
  gbpusd: {
    label: "GBPUSD",
    shortLabel: "GBPUSD",
    slLabel: "15-pip SL",
    formatSize: (riskUsd) => {
      // 1.00 lot = $10/pip -> 15-pip SL = $150/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 150) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 15-pip SL ($10/pip)",
  },
  usdjpy: {
    label: "USDJPY",
    shortLabel: "USDJPY",
    slLabel: "15-pip SL",
    formatSize: (riskUsd) => {
      // 1.00 lot ~= $6.70/pip -> 15-pip SL ~= $100.5/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 100.5) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 15-pip SL (~$6.7/pip)",
  },
  gbpjpy: {
    label: "GBPJPY",
    shortLabel: "GBPJPY",
    slLabel: "25-pip SL",
    formatSize: (riskUsd) => {
      // High-ADR Dragon pair: 1.00 lot ~= $6.70/pip -> 25-pip SL ~= $167.5/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 167.5) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 25-pip SL (high ADR)",
  },
  audusd: {
    label: "AUDUSD",
    shortLabel: "AUDUSD",
    slLabel: "12-pip SL",
    formatSize: (riskUsd) => {
      // 1.00 lot = $10/pip -> 12-pip SL = $120/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 120) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 12-pip SL ($10/pip)",
  },
  usdcad: {
    label: "USDCAD",
    shortLabel: "USDCAD",
    slLabel: "15-pip SL",
    formatSize: (riskUsd) => {
      // 1.00 lot ~= $7.25/pip -> 15-pip SL ~= $108.75/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 108.75) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 15-pip SL (~$7.25/pip)",
  },
  eurjpy: {
    label: "EURJPY",
    shortLabel: "EURJPY",
    slLabel: "20-pip SL",
    formatSize: (riskUsd) => {
      // 1.00 lot ~= $6.70/pip -> 20-pip SL ~= $134/lot.
      const lots = Math.max(0.01, Math.round((riskUsd / 134) * 100) / 100);
      return `${lots.toFixed(2)} lots`;
    },
    unitHint: "At 20-pip SL (~$6.7/pip)",
  },
  mnq: {
    label: "NASDAQ (MNQ)",
    shortLabel: "MNQ",
    slLabel: "25-pt SL ($2/pt)",
    formatSize: (riskUsd) => {
      // 1 MNQ = $2/pt -> 25-pt SL = $50/contract.
      const contracts = Math.max(1, Math.floor(riskUsd / 50));
      return `${contracts} MNQ`;
    },
    unitHint: "At 25-pt MNQ stop ($50/ct)",
  },
};

const ACCOUNT_SIZES = [5000, 10000, 25000, 50000, 100000] as const;
const RISK_PERCENTS = [0.25, 0.5, 1.0, 2.0] as const;

function getInitialPreset(slug: string, category: string): {
  account: (typeof ACCOUNT_SIZES)[number];
  instrument: InstrumentKey;
} {
  const s = `${slug} ${category}`.toLowerCase();
  if (s.includes("mnq") || s.includes("nasdaq") || s.includes("futures")) {
    return { account: 50000, instrument: "mnq" };
  }
  if (s.includes("eurusd") || s.includes("forex-pairs")) {
    return { account: 10000, instrument: "eurusd" };
  }
  if (s.includes("free") || s.includes("malayalam") || s.includes("beginner")) {
    return { account: 5000, instrument: "xauusd" };
  }
  return { account: 10000, instrument: "xauusd" };
}

function formatK(amount: number): string {
  return `$${amount / 1000}K`;
}

export function FundedRiskCalculator({
  slug,
  category = "",
  preset,
}: {
  slug: string;
  category?: string;
  preset?: {
    account: (typeof ACCOUNT_SIZES)[number];
    instrument: InstrumentKey;
  };
}) {
  const initial = preset ?? getInitialPreset(slug, category);
  const [account, setAccount] = useState<(typeof ACCOUNT_SIZES)[number]>(
    initial.account,
  );
  const [instrument, setInstrument] = useState<InstrumentKey>(
    initial.instrument,
  );
  const [riskPct, setRiskPct] = useState<(typeof RISK_PERCENTS)[number]>(0.5);

  const spec = INSTRUMENTS[instrument];
  const riskUsd = Math.round((account * riskPct) / 100);
  const dailyLimitUsd = Math.round(account * 0.05);
  const lossesToBreach = Math.max(1, Math.floor(dailyLimitUsd / riskUsd));
  const phase1TargetUsd = Math.round(account * 0.08);
  const safeBestDayUsd = Math.round(phase1TargetUsd * 0.3);
  const sizeText = spec.formatSize(riskUsd);
  const isDanger = riskPct >= 1.5;

  const waRef = `[Ref: CALC-${spec.shortLabel}-${account / 1000}K]`;
  const waMessage = `Hi MARKOS, I used the calculator for a ${formatK(account)} funded account (${spec.shortLabel}, ${riskPct}% risk = $${riskUsd}/trade, ${sizeText}). Please send the free 0.5% drawdown PDF sheet & check my prop firm rules. ${waRef}`;

  return (
    <section
      id="risk-calculator"
      className={styles.card}
      aria-label="Free funded account lot-size and drawdown calculator"
    >
      <div className={styles.head}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden />
          FREE PROP-SAFE LOT &amp; DRAWDOWN CALCULATOR
        </span>
        <span className={styles.subTag}>2026 RULES · INSTANT MATH</span>
      </div>

      <h3 className={styles.title}>
        Calculate your safe {spec.shortLabel} size before Trade #1
      </h3>
      <p className={styles.desc}>
        {instrument === "mnq"
          ? "Most Nasdaq traders blow $50K EOD trailing limits by sizing full NQ ($20/pt) instead of 1-3 MNQ ($2/pt). Tap your size below, then grab your custom sheet free on WhatsApp."
          : "90% of traders blow Phase 1 by risking 2% on a 5% daily loss limit. Tap your account size to see exact safe sizing, then grab your custom sheet free on WhatsApp."}
      </p>

      <div className={styles.controls}>
        <div className={styles.group}>
          <span className={styles.label}>1. Account Size</span>
          <div className={styles.pills}>
            {ACCOUNT_SIZES.map((val) => (
              <button
                key={val}
                type="button"
                className={`${styles.pill} ${
                  account === val ? styles.pillActive : ""
                }`}
                onClick={() => {
                  setAccount(val);
                  notifyDeskCalculatorInteraction(`acct-${val}`);
                }}
              >
                {formatK(val)}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <span className={styles.label}>2. Instrument</span>
          <div className={styles.pills}>
            {(Object.keys(INSTRUMENTS) as InstrumentKey[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`${styles.pill} ${
                  instrument === key ? styles.pillActive : ""
                }`}
                onClick={() => {
                  setInstrument(key);
                  notifyDeskCalculatorInteraction(`inst-${key}`);
                }}
              >
                {INSTRUMENTS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <span className={styles.label}>3. Risk Per Trade</span>
          <div className={styles.pills}>
            {RISK_PERCENTS.map((pct) => (
              <button
                key={pct}
                type="button"
                className={`${styles.pill} ${
                  riskPct === pct
                    ? pct >= 1.5
                      ? styles.pillDanger
                      : styles.pillActive
                    : ""
                }`}
                onClick={() => {
                  setRiskPct(pct);
                  notifyDeskCalculatorInteraction(`risk-${pct}`);
                }}
              >
                {pct}%{pct === 0.5 ? " (Safe)" : pct >= 1.5 ? " (Danger)" : ""}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.metrics}>
        <div className={`${styles.metric} ${styles.metricOk}`}>
          <span>Safe Size</span>
          <strong>{sizeText}</strong>
          <small>{spec.unitHint}</small>
        </div>
        <div className={styles.metric}>
          <span>Risk / Trade</span>
          <strong>${riskUsd.toLocaleString("en-US")}</strong>
          <small>{riskPct}% of {formatK(account)}</small>
        </div>
        <div
          className={`${styles.metric} ${
            isDanger ? styles.metricWarn : styles.metricOk
          }`}
        >
          <span>5% Daily Buffer</span>
          <strong>
            {lossesToBreach} {lossesToBreach === 1 ? "loss" : "losses"}
          </strong>
          <small>
            {isDanger ? "High breach risk!" : "Safe survival runway"}
          </small>
        </div>
        <div className={styles.metric}>
          <span>Max Day Profit</span>
          <strong>${safeBestDayUsd.toLocaleString("en-US")}</strong>
          <small>Under 30% consistency cap</small>
        </div>
      </div>

      <div className={styles.ctaWrap}>
        <WhatsAppLink
          className={styles.waCta}
          href={getWhatsAppUrl(waMessage)}
          placement={`article-calc:${slug}`}
          intentTag={`calc-${instrument}-${account}`}
          captionVariant="risk-calc"
          data-whatsapp-primary
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={17} />
          <span>
            Send My {formatK(account)} {spec.shortLabel} Passing Sheet to
            WhatsApp →
          </span>
        </WhatsAppLink>
        <p className={styles.trustLine}>
          FREE 0.5% RISK SHEET &amp; RULE CHECK · ZERO PAID SIGNALS · ZERO SPAM
        </p>
      </div>
    </section>
  );
}

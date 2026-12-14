"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

const CAPITALS = [100, 500, 1000, 10000] as const;
const LEVERAGES = [30, 100, 300, 500] as const;
const LOTS = [0.01, 0.02, 0.05, 0.1] as const;
const GOLD_PRICE = 2650;

export function GoldLeverageRiskLab({ slug }: { slug: string }) {
  const [capital, setCapital] = useState<(typeof CAPITALS)[number]>(100);
  const [leverage, setLeverage] = useState<(typeof LEVERAGES)[number]>(300);
  const [lotSize, setLotSize] = useState<(typeof LOTS)[number]>(0.01);

  // 1.00 lot XAUUSD = 100 troy oz -> $100 per $1 move; 0.01 lot = $1 per $1 move.
  const dollarPerPoint = Math.round(lotSize * 100 * 100) / 100;
  const notionalUsd = lotSize * 100 * GOLD_PRICE;
  const marginRequired = Math.round((notionalUsd / leverage) * 100) / 100;
  const stopLoss5Usd = Math.round(dollarPerPoint * 5 * 100) / 100;
  const riskPctAt5Sl = Math.round((stopLoss5Usd / capital) * 1000) / 10;
  const freeMargin = Math.max(0, capital - marginRequired);
  const goldMoveToBlow =
    dollarPerPoint > 0
      ? Math.round((freeMargin / dollarPerPoint) * 10) / 10
      : 0;

  const isBlowoutRisk = riskPctAt5Sl >= 10 || marginRequired > capital * 0.6;
  const isElevated = !isBlowoutRisk && riskPctAt5Sl > 2;

  const verdict = isBlowoutRisk
    ? {
        title: `DANGER: ${riskPctAt5Sl}% ACCOUNT RISK ON ONE $5 GOLD WICK`,
        tone: "danger" as const,
        body: `At ${lotSize.toFixed(2)} lots on $${capital.toLocaleString("en-US")} (${leverage}:1 leverage), a normal $${goldMoveToBlow} Gold spike wipes your free margin. Position sizing and high leverage kill more traders than bad entries. Drop to 0.01 lots or prepare on a static funded account.`,
      }
    : isElevated
      ? {
          title: `CAUTION: ${riskPctAt5Sl}% RISK PER TRADE ($${stopLoss5Usd} AT $5 SL)`,
          tone: "wait" as const,
          body: `On a $${capital.toLocaleString("en-US")} balance, even 0.01 lots risks $${stopLoss5Usd} on a tight $5 Gold stop (${riskPctAt5Sl}%). Rahul Raja's rule: fix the exact dollar amount you can afford to lose today before clicking buy or sell, or trade micro/demo until your edge is proven.`,
        }
      : {
          title: `SURVIVABLE SIZING: ${riskPctAt5Sl}% RISK PER TRADE ($${stopLoss5Usd} AT $5 SL)`,
          tone: "ok" as const,
          body: `Clean survival math: margin uses only $${marginRequired.toFixed(2)} and a $5 Gold stop risks ${riskPctAt5Sl}% of capital. Never stack correlated pairs (XAUUSD + EURUSD + GBPUSD) at the same time.`,
        };

  const waMessage = `Hi MARKOS & Rahul Raja desk, I tested the $${capital} Gold (1:${leverage} leverage, ${lotSize.toFixed(2)} lot = ${riskPctAt5Sl}% risk) simulator. Please share your 5 Risk Management Rules PDF & 1-hour/day evening Google Meet community timings (India/Kerala/GCC). [Ref: LAB-GOLD-100]`;

  return (
    <section
      id="gold-leverage-risk-lab"
      className={styles.card}
      aria-label="Interactive $100 Gold 1:300 Leverage Risk Simulator"
    >
      <div className={styles.headerRow}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          $100 GOLD &amp; 1:300 LEVERAGE SURVIVAL SIMULATOR
        </span>
        <span className={styles.subTag}>RAHUL RAJA · POSITION SIZING MATH</span>
      </div>

      <h3 className={styles.title}>
        If You Have $100 With 1:300 Leverage in Gold, How Fast Can You Blow Up?
      </h3>
      <p className={styles.desc}>
        Test exact XAUUSD margin, dollar risk on a normal $5 Gold move, and how
        many dollars of price movement wipe out free margin before you risk real
        money.
      </p>

      <div className={styles.controlGrid}>
        <div className={styles.group}>
          <span className={styles.label}>1. Account Capital (USD)</span>
          <div className={styles.pills}>
            {CAPITALS.map((val) => (
              <button
                key={val}
                type="button"
                className={`${styles.pill} ${capital === val ? styles.pillActive : ""}`}
                onClick={() => setCapital(val)}
              >
                ${val.toLocaleString("en-US")}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <span className={styles.label}>2. Broker Leverage</span>
          <div className={styles.pills}>
            {LEVERAGES.map((lev) => (
              <button
                key={lev}
                type="button"
                className={`${styles.pill} ${leverage === lev ? styles.pillActive : ""}`}
                onClick={() => setLeverage(lev)}
              >
                1:{lev}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.group}>
          <span className={styles.label}>3. Gold (XAUUSD) Lot Size</span>
          <div className={styles.pills}>
            {LOTS.map((lot) => (
              <button
                key={lot}
                type="button"
                className={`${styles.pill} ${
                  lotSize === lot
                    ? lot >= 0.05 && capital <= 500
                      ? styles.pillDanger
                      : styles.pillActive
                    : ""
                }`}
                onClick={() => setLotSize(lot)}
              >
                {lot.toFixed(2)} lot
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.metricsFour}>
        <div className={styles.metric}>
          <span>Margin Used</span>
          <strong>${marginRequired.toFixed(2)}</strong>
          <small>At ~${GOLD_PRICE}/oz Gold</small>
        </div>
        <div className={styles.metric}>
          <span>Value / $1 Move</span>
          <strong>${dollarPerPoint.toFixed(2)}</strong>
          <small>Per $1 Gold move</small>
        </div>
        <div
          className={`${styles.metric} ${isBlowoutRisk ? styles.metricWarn : styles.metricHighlight}`}
        >
          <span>$5 Stop-Loss Risk</span>
          <strong>
            ${stopLoss5Usd.toFixed(2)} ({riskPctAt5Sl}%)
          </strong>
          <small>Single trade downside</small>
        </div>
        <div
          className={`${styles.metric} ${goldMoveToBlow <= 25 ? styles.metricWarn : ""}`}
        >
          <span>Wick to Blowout</span>
          <strong>${goldMoveToBlow} move</strong>
          <small>Gold moves $25-$50/day</small>
        </div>
      </div>

      <div
        className={`${styles.verdictBox} ${
          verdict.tone === "danger"
            ? styles.verdictDanger
            : verdict.tone === "wait"
              ? styles.verdictWait
              : ""
        }`}
      >
        <span className={styles.verdictTitle}>{verdict.title}</span>
        <p>{verdict.body}</p>
      </div>

      <div className={styles.ctaWrap}>
        <WhatsAppLink
          className={styles.waCta}
          href={getWhatsAppUrl(waMessage)}
          placement={`gold-leverage-lab:${slug}`}
          intentTag={`gold-lab-${capital}-1to${leverage}`}
          captionVariant="gold-lab"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={17} />
          <span>
            Get 5 Risk Rules &amp; Join Our 1-Hr/Day India/Kerala/GCC Desk on
            WhatsApp →
          </span>
        </WhatsAppLink>
        <p className={styles.trustLine}>
          EDUCATION ONLY · ZERO PAID SIGNALS · LEARN LIVE BEFORE RISKING REAL
          CAPITAL
        </p>
      </div>
    </section>
  );
}

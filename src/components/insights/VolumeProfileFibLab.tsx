"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

type PresetKey = "xauusd" | "mnq" | "eurusd";

const PRESETS: Record<
  PresetKey,
  { label: string; low: number; high: number; decimals: number }
> = {
  xauusd: { label: "XAUUSD (Gold)", low: 2630, high: 2660, decimals: 2 },
  mnq: { label: "NASDAQ (MNQ)", low: 21400, high: 21580, decimals: 1 },
  eurusd: { label: "EURUSD", low: 1.048, high: 1.056, decimals: 4 },
};

export function VolumeProfileFibLab({ slug }: { slug: string }) {
  const [tab, setTab] = useState<"fib" | "lvn">("fib");
  const [preset, setPreset] = useState<PresetKey>("xauusd");
  const [direction, setDirection] = useState<"bullish" | "bearish">("bullish");
  const [swingLow, setSwingLow] = useState<string>("2630");
  const [swingHigh, setSwingHigh] = useState<string>("2660");

  // LVN + CVD interactive decision lab state
  const [volumePocket, setVolumePocket] = useState<"lvn" | "heavy">("lvn");
  const [cvdState, setCvdState] = useState<"aligned" | "absorbed">("absorbed");
  const [reaction, setReaction] = useState<"rejection" | "acceptance">(
    "rejection",
  );

  const lowNum = Number.parseFloat(swingLow) || PRESETS[preset].low;
  const highNum = Number.parseFloat(swingHigh) || PRESETS[preset].high;
  const minVal = Math.min(lowNum, highNum);
  const maxVal = Math.max(lowNum, highNum);
  const range = Math.max(0.0001, maxVal - minVal);
  const dec = PRESETS[preset].decimals;

  const calcLevel = (ratio: number) => {
    const val =
      direction === "bullish"
        ? maxVal - range * ratio
        : minVal + range * ratio;
    return val.toFixed(dec);
  };

  const ext1618 = (
    direction === "bullish"
      ? minVal + range * 1.618
      : maxVal - range * 1.618
  ).toFixed(dec);

  const lvnVerdict =
    volumePocket === "heavy"
      ? {
          status: "NO TRADE - SUBSTANTIAL VOLUME INSIDE FVG",
          tone: "danger" as const,
          detail:
            "This 3-candle FVG contains heavy traded volume, not a clean Low-Volume Node (LVN). Price already found fair value here, so a simple touch carries poor asymmetry. Wait for a fresh displacement.",
        }
      : reaction === "acceptance"
        ? {
            status: "WAIT / NO TRADE - ACCEPTANCE FORMING",
            tone: "wait" as const,
            detail:
              "Price returned to the LVN and started holding and building volume inside the valley. An old low-volume pocket is flipping into acceptance. Stand aside until direction resolves.",
          }
        : cvdState === "absorbed"
          ? {
              status: "EXECUTE - LVN REJECTION + ABSORPTION CONFIRMED",
              tone: "ok" as const,
              detail:
                "Textbook Rahul Raja confluence: clean LVN pocket + opposing aggression stalled on CVD/footprint + sharp rejection away from the valley. Size strictly at 0.25% to 0.50% risk.",
            }
          : {
              status: "WAIT - LOCATION READY, NEED REACTION PROOF",
              tone: "wait" as const,
              detail:
                "The LVN location is valid, but remember: the touch alone is never the trade. Wait for aggressive orders to stall (absorption) and price to move decisively away before entering.",
            };

  const waMessage =
    tab === "fib"
      ? `Hi MARKOS & Rahul Raja desk, I tested the 15-min ORB Fibonacci Lab on ${PRESETS[preset].label} (${direction}, 61.8%=${calcLevel(0.618)}, 70.5%=${calcLevel(0.705)}). Please share your live Volume Profile, CVD & Footprint order-flow tools and evening Google Meet schedule. [Ref: LAB-VP-FIB]`
      : `Hi MARKOS & Rahul Raja desk, I used the LVN vs FVG & CVD Confirmation Checker (${lvnVerdict.status}). I want to learn your live Footprint, Volume Absorption & Order Book confirmation setup. [Ref: LAB-VP-LVN]`;

  return (
    <section
      id="volume-profile-fib-lab"
      className={styles.card}
      aria-label="Interactive Volume Profile LVN and 15-Minute ORB Fibonacci Lab"
    >
      <div className={styles.headerRow}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          INTERACTIVE ORDER-FLOW &amp; ORB FIBONACCI LAB
        </span>
        <span className={styles.subTag}>BY RAHUL RAJA · LIVE DESK MATH</span>
      </div>

      <h3 className={styles.title}>
        Verify Your 15-Min ORB Fib Zone &amp; LVN Volume Reaction
      </h3>
      <p className={styles.desc}>
        Anchor swing low to swing high to auto-compute Rahul Raja&apos;s
        priority 50%, 61.8%, 70.5%, 78.6% &amp; 1.618 extension levels, or test
        whether your FVG is a real Low-Volume Node (LVN) before risking capital.
      </p>

      <div className={styles.tabs} role="tablist" aria-label="Lab mode">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "fib"}
          className={`${styles.tabBtn} ${tab === "fib" ? styles.tabActive : ""}`}
          onClick={() => setTab("fib")}
        >
          1. 15-Min ORB Fibonacci Levels
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "lvn"}
          className={`${styles.tabBtn} ${tab === "lvn" ? styles.tabActive : ""}`}
          onClick={() => setTab("lvn")}
        >
          2. LVN vs. FVG &amp; CVD Checker
        </button>
      </div>

      {tab === "fib" ? (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>Instrument Preset</span>
              <div className={styles.pills}>
                {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.pill} ${preset === key ? styles.pillActive : ""}`}
                    onClick={() => {
                      setPreset(key);
                      setSwingLow(String(PRESETS[key].low));
                      setSwingHigh(String(PRESETS[key].high));
                    }}
                  >
                    {PRESETS[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>Breakout Direction</span>
              <div className={styles.pills}>
                <button
                  type="button"
                  className={`${styles.pill} ${direction === "bullish" ? styles.pillActive : ""}`}
                  onClick={() => setDirection("bullish")}
                >
                  Bullish (Low -&gt; High)
                </button>
                <button
                  type="button"
                  className={`${styles.pill} ${direction === "bearish" ? styles.pillActive : ""}`}
                  onClick={() => setDirection("bearish")}
                >
                  Bearish (High -&gt; Low)
                </button>
              </div>
            </div>

            <div className={styles.group}>
              <label className={styles.label} htmlFor="vp-swing-low">
                Swing Low Price
              </label>
              <input
                id="vp-swing-low"
                type="number"
                step="any"
                value={swingLow}
                onChange={(e) => setSwingLow(e.target.value)}
                className={styles.numInput}
              />
            </div>

            <div className={styles.group}>
              <label className={styles.label} htmlFor="vp-swing-high">
                Swing High Price
              </label>
              <input
                id="vp-swing-high"
                type="number"
                step="any"
                value={swingHigh}
                onChange={(e) => setSwingHigh(e.target.value)}
                className={styles.numInput}
              />
            </div>
          </div>

          <div className={styles.metrics}>
            <div className={styles.metric}>
              <span>50.0% Level</span>
              <strong>{calcLevel(0.5)}</strong>
              <small>Equilibrium midpoint</small>
            </div>
            <div className={`${styles.metric} ${styles.metricHighlight}`}>
              <span>61.8% Golden</span>
              <strong>{calcLevel(0.618)}</strong>
              <small>Primary reaction zone</small>
            </div>
            <div className={`${styles.metric} ${styles.metricHighlight}`}>
              <span>70.5% OTE</span>
              <strong>{calcLevel(0.705)}</strong>
              <small>63%-70.5% deep zone</small>
            </div>
            <div className={styles.metric}>
              <span>78.6% Sweep</span>
              <strong>{calcLevel(0.786)}</strong>
              <small>Deep liquidity sweep</small>
            </div>
            <div className={styles.metric}>
              <span>1.618 Target</span>
              <strong>{ext1618}</strong>
              <small>Extension profit zone</small>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={styles.controlGrid}>
            <div className={styles.group}>
              <span className={styles.label}>
                1. Volume Inside the 3-Candle FVG
              </span>
              <div className={styles.pills}>
                <button
                  type="button"
                  className={`${styles.pill} ${volumePocket === "lvn" ? styles.pillActive : ""}`}
                  onClick={() => setVolumePocket("lvn")}
                >
                  Clear Low-Volume Pocket (LVN)
                </button>
                <button
                  type="button"
                  className={`${styles.pill} ${volumePocket === "heavy" ? styles.pillDanger : ""}`}
                  onClick={() => setVolumePocket("heavy")}
                >
                  Substantial Traded Volume
                </button>
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>
                2. CVD &amp; Footprint Aggression Check
              </span>
              <div className={styles.pills}>
                <button
                  type="button"
                  className={`${styles.pill} ${cvdState === "absorbed" ? styles.pillActive : ""}`}
                  onClick={() => setCvdState("absorbed")}
                >
                  CVD Moving / Price Absorbed
                </button>
                <button
                  type="button"
                  className={`${styles.pill} ${cvdState === "aligned" ? styles.pillActive : ""}`}
                  onClick={() => setCvdState("aligned")}
                >
                  CVD &amp; Price Aligned Through Zone
                </button>
              </div>
            </div>

            <div className={styles.group}>
              <span className={styles.label}>
                3. Price Reaction at the LVN Retest
              </span>
              <div className={styles.pills}>
                <button
                  type="button"
                  className={`${styles.pill} ${reaction === "rejection" ? styles.pillActive : ""}`}
                  onClick={() => setReaction("rejection")}
                >
                  Sharp Rejection Away
                </button>
                <button
                  type="button"
                  className={`${styles.pill} ${reaction === "acceptance" ? styles.pillDanger : ""}`}
                  onClick={() => setReaction("acceptance")}
                >
                  Holding &amp; Building Volume (Acceptance)
                </button>
              </div>
            </div>
          </div>

          <div
            className={`${styles.verdictBox} ${
              lvnVerdict.tone === "danger"
                ? styles.verdictDanger
                : lvnVerdict.tone === "wait"
                  ? styles.verdictWait
                  : ""
            }`}
          >
            <span className={styles.verdictTitle}>{lvnVerdict.status}</span>
            <p>{lvnVerdict.detail}</p>
          </div>
        </>
      )}

      <div className={styles.ctaWrap}>
        <WhatsAppLink
          className={styles.waCta}
          href={getWhatsAppUrl(waMessage)}
          placement={`vp-fib-lab:${slug}`}
          intentTag={`vp-lab-${tab}`}
          captionVariant="vp-lab"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={17} />
          <span>
            Get Rahul Raja&apos;s Live Volume Profile, CVD &amp; Footprint Tools
            on WhatsApp →
          </span>
        </WhatsAppLink>
        <p className={styles.trustLine}>
          BELIEVE IN NUMBERS, NOT JUST PATTERNS · LIVE ORDER-FLOW DESK · ZERO
          PAID SIGNALS
        </p>
      </div>
    </section>
  );
}

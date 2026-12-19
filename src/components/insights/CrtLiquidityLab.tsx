"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

type LabMode = "liquidity" | "crt5am" | "msnr";

const LIQUIDITY_LEVELS = [
  {
    id: "pmh",
    label: "1. Monthly H/L (PMH/PML)",
    tier: "MACRO DRAW",
    desc: "Highest-weight swing pools. When price sweeps Previous Month High/Low and closes back inside on Daily/4H, multi-week reversals often begin.",
  },
  {
    id: "pwh",
    label: "2. Weekly H/L (PWH/PWL)",
    tier: "SWING DRAW",
    desc: "Primary draw on liquidity for Monday-Wednesday expansion. Anchor weekly bias around which PWH or PWL is closer and unmitigated.",
  },
  {
    id: "pdh",
    label: "3. Previous Day H/L (PDH/PDL)",
    tier: "DAILY MAGNET",
    desc: "The #1 intraday stop-hunt pool on XAUUSD and EURUSD. Retail breakout buyers place stops right beyond PDH/PDL before London or NY sweeps them.",
  },
  {
    id: "session",
    label: "4. Session H/L (Asia/London)",
    tier: "KILLZONE SWEEP",
    desc: "London routinely sweeps Asian High or Low (Judas Swing), and NY Open sweeps London extremes before expanding toward the daily target.",
  },
  {
    id: "eqhl",
    label: "5. Equal Highs / Lows (EQH/EQL)",
    tier: "RETAIL MAGNET",
    desc: "Double tops and double bottoms stack dense retail stop-losses right behind the level. Never treat clean EQH/EQL as safe support/resistance.",
  },
  {
    id: "candle",
    label: "6. Previous Candle H/L",
    tier: "CRT TRIGGER",
    desc: "Core of 5AM CRT and next-candle expansion: a wick sweep of the previous 4H or Daily candle high/low followed by a body close back inside signals distribution.",
  },
] as const;

const MSNR_MODELS = [
  {
    id: "classic-a",
    name: "Classic A-Level (Resistance)",
    rule: "Sharp bullish push meeting a crisp bearish rejection where two candle bodies form an inverted 'A' peak. Mark the exact body open/close line, NOT the wick tip.",
    entry: "Wait for price to return to the FRESH A-Level body line and confirm an M5/M15 engulfing rejection before risking 0.5%.",
  },
  {
    id: "classic-v",
    name: "Classic V-Level (Support)",
    rule: "Sharp drop reversing cleanly upward forming a sharp 'V' valley at candle bodies. Freshness is mandatory: if price already tapped and bounced twice, skip it.",
    entry: "Combine a fresh H4/H1 V-Level with a liquidity sweep below the wick and enter on the M5 break of structure.",
  },
  {
    id: "ocl",
    name: "OCL (Open-Close Line)",
    rule: "Exact horizontal boundary where a bearish candle closes and the next bullish candle opens (or vice versa) inside a clean momentum shift.",
    entry: "Used as a sniper refinement inside an H4 MSNR storyline zone to keep XAUUSD stop-losses compact ($4 to $6).",
  },
  {
    id: "oc-gap",
    name: "OC Gap & SBR/RBS Flip",
    rule: "Clean body break through an old MSNR level turning Support-Becomes-Resistance (SBR) or Resistance-Becomes-Support (RBS) with an overlapping Fair Value Gap.",
    entry: "Enter on the first retest of the flipped fresh zone aligned with Daily Bias and outside red-folder US news.",
  },
  {
    id: "monday-gold",
    name: "Monday XAUUSD Range Sweep",
    rule: "Mark Monday's Asian + London High/Low box plus Friday PDH/PDL. Watch for a fakeout wick sweeping one side of Monday's initial range with 20/50 EMA alignment.",
    entry: "Never blindly believe '92% win-rate' hype: cap risk at 0.5%, require a body close back inside the range, and target the opposing session extreme (1:2 to 1:3 R:R).",
  },
] as const;

export function CrtLiquidityLab({ slug }: { slug: string }) {
  const [mode, setMode] = useState<LabMode>("liquidity");
  const [activeLevel, setActiveLevel] = useState<string>(LIQUIDITY_LEVELS[2].id);
  const [sweptAndClosedInside, setSweptAndClosedInside] = useState(true);
  const [ltfMss, setLtfMss] = useState(true);
  const [fvgObOverlap, setFvgObOverlap] = useState(true);
  const [inKillzone, setInKillzone] = useState(true);
  const [crtSeason, setCrtSeason] = useState<"winter" | "summer">("winter");
  const [msnrId, setMsnrId] = useState<string>(MSNR_MODELS[0].id);

  const selectedLevel =
    LIQUIDITY_LEVELS.find((l) => l.id === activeLevel) ?? LIQUIDITY_LEVELS[0];
  const selectedMsnr =
    MSNR_MODELS.find((m) => m.id === msnrId) ?? MSNR_MODELS[0];

  const score = [
    sweptAndClosedInside,
    ltfMss,
    fvgObOverlap,
    inKillzone,
  ].filter(Boolean).length;

  const fakeoutVerdict = !sweptAndClosedInside
    ? {
        tone: "danger" as const,
        badge: "LIQUIDITY TRAP - DO NOT ENTER (YOU ARE LIQUIDITY)",
        detail:
          "Entering before the pool is swept and closed back inside puts your stop-loss right where institutions hunt. Wait for the sweep + body rejection.",
      }
    : score === 4
      ? {
          tone: "ok" as const,
          badge: "A+ ANTI-FAKEOUT CONFLUENCE (4/4 CONFIRMED)",
          detail:
            "Liquidity swept + body reclaimed + LTF Market Structure Shift + FVG/OB overlap inside a live Killzone. Size cleanly at 0.5% risk toward the opposing draw.",
        }
      : {
          tone: "wait" as const,
          badge: `WAIT FOR CONFIRMATION (${score}/4 CHECKS MET)`,
          detail:
            "You have partial structure, but missing Killzone timing, LTF MSS, or FVG+OB confluence increases stop-out odds. Stay patient.",
        };

  const waHref = getWhatsAppUrl(
    `Hi MARKOS Desk, I ran the 5AM CRT, MSNR & 6-Level Liquidity Lab and want to study more with your live desk + claim the Free 12-Video Course. [Ref: ${slug.slice(0, 28)}]`,
  );

  return (
    <section
      className={styles.wrap}
      aria-label="Interactive 5AM CRT, MSNR & 6-Level Liquidity Lab"
    >
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>
            INTERACTIVE JS LAB · 6-LEVEL LIQUIDITY, 5AM CRT &amp; MSNR
          </p>
          <h3 className={styles.title}>
            Anti-Fakeout Liquidity Filter, 5AM CRT Clock &amp; MSNR Entry Checker
          </h3>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="CRT & Liquidity lab">
          {(
            [
              ["liquidity", "6-Level Liquidity"],
              ["crt5am", "5AM CRT Clock"],
              ["msnr", "MSNR & Mon Gold"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={mode === id ? styles.tabActive : styles.tab}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {mode === "liquidity" && (
        <div>
          <div className={styles.presetRow}>
            {LIQUIDITY_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={
                  activeLevel === lvl.id ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setActiveLevel(lvl.id)}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          <div className={styles.levelCard} style={{ marginBottom: "0.85rem" }}>
            <span className={styles.levelTag}>{selectedLevel.tier}</span>
            <strong className={styles.levelVal} style={{ fontSize: "0.94rem" }}>
              {selectedLevel.label}
            </strong>
            <small className={styles.levelHint}>{selectedLevel.desc}</small>
          </div>

          <p className={styles.helperNote}>
            Toggle live confirmation rules to avoid entering as liquidity:
          </p>
          <div className={styles.presetRow}>
            <button
              type="button"
              className={
                sweptAndClosedInside ? styles.presetActive : styles.presetBtn
              }
              onClick={() => setSweptAndClosedInside((v) => !v)}
            >
              {sweptAndClosedInside ? "[ON]" : "[OFF]"} Sweep + Body Close Back Inside
            </button>
            <button
              type="button"
              className={ltfMss ? styles.presetActive : styles.presetBtn}
              onClick={() => setLtfMss((v) => !v)}
            >
              {ltfMss ? "[ON]" : "[OFF]"} M5 / M15 MSS Confirmed
            </button>
            <button
              type="button"
              className={fvgObOverlap ? styles.presetActive : styles.presetBtn}
              onClick={() => setFvgObOverlap((v) => !v)}
            >
              {fvgObOverlap ? "[ON]" : "[OFF]"} FVG + Order Block Overlap
            </button>
            <button
              type="button"
              className={inKillzone ? styles.presetActive : styles.presetBtn}
              onClick={() => setInKillzone((v) => !v)}
            >
              {inKillzone ? "[ON]" : "[OFF]"} Inside London / NY Killzone
            </button>
          </div>

          <div
            className={
              fakeoutVerdict.tone === "ok"
                ? styles.verdictOk
                : fakeoutVerdict.tone === "danger"
                  ? styles.verdictDanger
                  : styles.verdictWait
            }
          >
            <span className={styles.verdictBadge}>{fakeoutVerdict.badge}</span>
            <p className={styles.verdictCopy}>{fakeoutVerdict.detail}</p>
          </div>
        </div>
      )}

      {mode === "crt5am" && (
        <div>
          <div className={styles.presetRow}>
            <button
              type="button"
              className={
                crtSeason === "winter" ? styles.presetActive : styles.presetBtn
              }
              onClick={() => setCrtSeason("winter")}
            >
              Winter (EST · Nov - Mar)
            </button>
            <button
              type="button"
              className={
                crtSeason === "summer" ? styles.presetActive : styles.presetBtn
              }
              onClick={() => setCrtSeason("summer")}
            >
              Summer (EDT · Mar - Nov)
            </button>
          </div>
          <div className={styles.levelGrid}>
            <div className={styles.levelCard}>
              <span className={styles.levelTag}>PHASE 1 · 1AM-5AM NY RANGE</span>
              <strong className={styles.levelVal} style={{ fontSize: "0.86rem" }}>
                {crtSeason === "winter"
                  ? "11:30 AM - 3:30 PM IST"
                  : "10:30 AM - 2:30 PM IST"}
              </strong>
              <small className={styles.levelHint}>
                Dubai GST:{" "}
                {crtSeason === "winter" ? "10:00 AM - 2:00 PM" : "9:00 AM - 1:00 PM"}{" "}
                · Mark the exact 4H candle high &amp; low.
              </small>
            </div>
            <div className={styles.levelCardFocus}>
              <span className={styles.levelTag}>PHASE 2 · 5AM CRT OPEN (SWEEP)</span>
              <strong className={styles.levelVal} style={{ fontSize: "0.86rem" }}>
                {crtSeason === "winter"
                  ? "3:30 PM - 7:30 PM IST"
                  : "2:30 PM - 6:30 PM IST"}
              </strong>
              <small className={styles.levelHint}>
                Dubai GST:{" "}
                {crtSeason === "winter" ? "2:00 PM - 6:00 PM" : "1:00 PM - 5:00 PM"}{" "}
                · Wait for manipulation wick to purge one side of the 1AM-5AM range.
              </small>
            </div>
            <div className={styles.levelCard}>
              <span className={styles.levelTag}>PHASE 3 · DISTRIBUTION TARGET</span>
              <strong className={styles.levelVal} style={{ fontSize: "0.86rem" }}>
                50% Midpoint &amp; Opposing Extreme
              </strong>
              <small className={styles.levelHint}>
                Enter on M15/M5 MSS + FVG+OB after reclaim; take 50% off at midpoint and runner to opposing CRT extreme.
              </small>
            </div>
          </div>
        </div>
      )}

      {mode === "msnr" && (
        <div>
          <div className={styles.presetRow}>
            {MSNR_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={
                  msnrId === m.id ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setMsnrId(m.id)}
              >
                {m.name}
              </button>
            ))}
          </div>
          <div className={styles.verdictOk}>
            <span className={styles.verdictBadge}>{selectedMsnr.name}</span>
            <p className={styles.verdictCopy}>
              <strong>Structure Rule:</strong> {selectedMsnr.rule}
            </p>
            <p className={styles.verdictCopy} style={{ marginTop: "0.35rem" }}>
              <strong>Execution Trigger:</strong> {selectedMsnr.entry}
            </p>
          </div>
        </div>
      )}

      <div className={styles.footerBar}>
        <p className={styles.footerCopy}>
          Want to study 5AM CRT, MSNR &amp; Liquidity sweeps live with Rahul
          Raja&apos;s desk? Contact us for the Free 12-Video Course.
        </p>
        <WhatsAppLink
          href={waHref}
          placement={`lab-crt-liquidity:${slug}`}
          intentTag="study-crt-msnr-lab"
          captionVariant="crt-liquidity-v1"
          className={styles.waBtn}
        >
          <WhatsAppIcon size={16} aria-hidden />
          <span>Want to Study More? Contact Us</span>
        </WhatsAppLink>
      </div>
    </section>
  );
}

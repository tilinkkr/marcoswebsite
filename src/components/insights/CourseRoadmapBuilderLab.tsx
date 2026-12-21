"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

type TrackId = "beginner" | "bangalore" | "malayalam" | "funded10k";

const TRACKS: Record<
  TrackId,
  {
    label: string;
    audience: string;
    schedule: string;
    costNote: string;
    day15: string;
    day30: string;
    day45: string;
    day60: string;
    waMsg: string;
  }
> = {
  beginner: {
    label: "Complete Beginner",
    audience: "Zero prior forex experience; wants structured rules instead of YouTube jumping.",
    schedule: "60-75 min/day · Mon-Fri 6:30 PM - 9:30 PM IST Google Meet",
    costNote:
      "Start with MARKOS Free 12-Module Pre-Funded Course, then $100 (~₹8,500) Founding Pass live desk (vs ₹20K-₹80K classroom/recorded courses).",
    day15: "Finish Free Modules 01-03: pips, spreads, MT5/TradingView setup, EURUSD/XAUUSD & RBI/SEBI compliance.",
    day30: "Backtest 50 setups of 1 single HTF structure + pullback rule with >= 1:2 R:R on demo.",
    day45: "Run 15 consecutive demo sessions obeying 0.5% fixed risk, 2-loss daily lock & zero news gambling.",
    day60: "Pass live desk review and deploy your first $10K static-drawdown evaluation cleanly.",
    waMsg:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | 60-DAY BEGINNER COURSE] Confirmed: serious learner (no free account/signal requests). Send the Free 12-Module Pre-Funded Course + $100 Founding Pass details.",
  },
  bangalore: {
    label: "Bangalore IT / Metro",
    audience: "Working software engineers & professionals in Bengaluru, Mumbai, Hyderabad, Delhi NCR & Chennai.",
    schedule: "After-office 6:30 PM - 9:30 PM IST (London-NY peak overlap; zero traffic commute)",
    costNote:
      "Saves ₹11,500-₹41,500 vs ₹20,000-₹50,000 Bengaluru classroom courses while giving live weekday execution review.",
    day15: "Automate TradingView IST killzone alerts (1:30 PM London / 6:30 PM NY) + 0.5% lot-size templates.",
    day30: "Build a 50-trade data-driven journal on EURUSD & XAUUSD focusing strictly on evening NY overlap setups.",
    day45: "Simulate $25K-$50K static prop rules (5% daily / 10% max) for 15 straight evening sessions.",
    day60: "Deploy a $10K-$50K evaluation on your personal device with Riseworks e-FIRA & ITR-3 trail ready.",
    waMsg:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | BANGALORE / METRO FOREX COURSE] I am a working professional looking for evening 6:30 PM IST live mentorship. Send the Free 12-Module Pre-Funded Course + $100 Pass schedule.",
  },
  malayalam: {
    label: "Kerala & GCC Malayalam",
    audience: "Kochi, Kozhikode, Malappuram, Thrissur, Trivandrum & Dubai/Saudi/Qatar/Oman Malayali traders.",
    schedule: "6:30 PM - 9:30 PM IST / 5:00 PM Dubai GST / 4:00 PM Saudi AST (Bilingual Malayalam & English)",
    costNote:
      "$100 (~₹8,500 / AED 368) live weekday desk vs ₹14,999-₹29,500 local Malayalam courses with zero live London-NY desk.",
    day15: "Learn core structure, swap-free Islamic prop options & RBI/FEMA vs UAE/GCC NRI banking clarity in Malayalam.",
    day30: "Practice 1-setup Gold (XAUUSD) & EURUSD execution during evening after-work Dubai/Kerala hours.",
    day45: "Audit 15 straight rule-clean sessions (0.5% risk cap) on live Malayalam/English Google Meet reviews.",
    day60: "Start a vetted $10K-$100K evaluation with clean Riseworks wire / local GCC payout rails.",
    waMsg:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA MALAYALAM / GCC COURSE] Send the Free 12-Module Pre-Funded Course and evening Malayalam/English Google Meet timings ($100 Founding Pass).",
  },
  funded10k: {
    label: "$10K-$100K Eval Buyer",
    audience: "Traders with ₹8,500-₹45,000+ ($100-$540) ready to buy a $10K-$100K funded account cleanly.",
    schedule: "Fast-track 12 Free Pre-Funded Modules + weekday live drawdown & broker review",
    costNote:
      "Preventing even ONE failed $25K-$50K reset saves ₹16,000-₹31,000 immediately.",
    day15: "Audit firm ToS (static vs trailing DD, consistency caps, +/-2m CPI/NFP lock) + complete Modules 07-12.",
    day30: "Lock exact 0.25%-0.50% per-trade lot sizing ($50-$250 risk) & 2-loss daily hard stop.",
    day45: "Verify payout rails (Riseworks + e-FIRA; zero P2P USDT freeze exposure) and pass Phase 1 steadily.",
    day60: "Complete Phase 2 at 0.25% defensive sizing and reach Payout #1 cleanly without consistency breaches.",
    waMsg:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K FUNDED PREP + 12 FREE MODULES] Confirmed: funding my own $10K-$100K evaluation. Share the Free 12-Module Pre-Funded Course & broker rule audit.",
  },
};

export function CourseRoadmapBuilderLab({ slug }: { slug: string }) {
  const [track, setTrack] = useState<TrackId>("bangalore");
  const active = TRACKS[track];
  const waHref = getWhatsAppUrl(`${active.waMsg} [Ref: ${slug.slice(0, 28)}]`);

  return (
    <section
      className={styles.wrap}
      aria-label="Interactive 60-Day Forex Course & Fee Comparison Lab"
    >
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>
            INTERACTIVE JS LAB · 60-DAY FOREX ROADMAP &amp; COURSE PICKER
          </p>
          <h3 className={styles.title}>
            Build Your 60-Day Forex Learning &amp; $10K+ Funded Readiness Plan
          </h3>
        </div>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Choose your learner profile"
        >
          {(Object.keys(TRACKS) as TrackId[]).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={track === id}
              className={track === id ? styles.tabActive : styles.tab}
              onClick={() => setTrack(id)}
            >
              {TRACKS[id].label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.verdictOk} style={{ marginBottom: "0.9rem" }}>
        <span className={styles.verdictBadge}>
          PROFILE: {active.label.toUpperCase()}
        </span>
        <p className={styles.verdictCopy}>
          <strong>Best Fit:</strong> {active.audience}
        </p>
        <p className={styles.verdictCopy}>
          <strong>Live Schedule:</strong> {active.schedule}
        </p>
        <p className={styles.verdictCopy}>
          <strong>Fee Advantage:</strong> {active.costNote}
        </p>
      </div>

      <div className={styles.grid4}>
        <div className={styles.levelCard}>
          <span className={styles.levelLabel}>PHASE 1 · DAYS 1-15</span>
          <strong className={styles.levelVal}>Mechanics &amp; Rules</strong>
          <span className={styles.levelSub}>{active.day15}</span>
        </div>
        <div className={styles.levelCard}>
          <span className={styles.levelLabel}>PHASE 2 · DAYS 16-30</span>
          <strong className={styles.levelVal}>1-Setup Edge</strong>
          <span className={styles.levelSub}>{active.day30}</span>
        </div>
        <div className={styles.levelCard}>
          <span className={styles.levelLabel}>PHASE 3 · DAYS 31-45</span>
          <strong className={styles.levelVal}>0.5% Risk Engine</strong>
          <span className={styles.levelSub}>{active.day45}</span>
        </div>
        <div className={styles.levelCard}>
          <span className={styles.levelLabel}>PHASE 4 · DAYS 46-60</span>
          <strong className={styles.levelVal}>$10K+ Live Launch</strong>
          <span className={styles.levelSub}>{active.day60}</span>
        </div>
      </div>

      <div className={styles.ctaBar}>
        <p className={styles.ctaText}>
          <strong>Before paying ₹25K-₹80K for a course or $100+ for an eval:</strong>{" "}
          Unlock MARKOS&apos;s Free 12-Module Pre-Funded Course &amp; 60-Day Checklist on WhatsApp.
        </p>
        <WhatsAppLink
          href={waHref}
          placement="interactive-lab:course-60day-roadmap"
          intentTag={`course-lab-${track}`}
          className={styles.ctaBtn}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={16} aria-hidden />
          <span>Get 12 Free Modules &amp; 60-Day Plan</span>
        </WhatsAppLink>
      </div>
    </section>
  );
}

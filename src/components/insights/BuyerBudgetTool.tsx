"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { notifyDeskCalculatorInteraction } from "@/components/insights/EditorialDeskCard";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./buyer-budget-tool.module.css";

type BudgetTier = "10k" | "25k_50k" | "100k_course";
type BuyerGoal = "which_firm" | "forex_crypto" | "passing_service" | "blew_phase1";

const BUDGETS: { id: BudgetTier; label: string; short: string }[] = [
  { id: "10k", label: "$10K Eval (~₹8.5K / $100)", short: "$10K" },
  { id: "25k_50k", label: "$25K-$50K Eval (₹14K-₹30K)", short: "$25K-$50K" },
  { id: "100k_course", label: "$100K+ / Course + Eval (₹42K+)", short: "$100K+" },
];

const GOALS: { id: BuyerGoal; label: string; code: string }[] = [
  { id: "which_firm", label: "Comparing Funded Brokers & Prices (India)", code: "FIRM" },
  { id: "forex_crypto", label: "Funded Scaling vs Personal Forex / Crypto", code: "FXCR" },
  { id: "passing_service", label: "Working Full-Time (Need Clean Self-Pass)", code: "PASS" },
  { id: "blew_phase1", label: "Blew Phase 1 on Daily Drawdown", code: "DD" },
];

function getPlan(budget: BudgetTier, goal: BuyerGoal) {
  if (budget === "10k") {
    return {
      verdict: "CLEAN $10K STATIC LADDER (~₹8,500 / $95-$110)",
      steps: [
        "Step 1 (Before paying a rupee): Complete MARKOS's Free 12-Module Pre-Funded Course and log 20 rule-clean demo trades at 0.5% risk ($50/trade on $10K).",
        "Step 2 (Static 2-Step $10K): Pick ONE vetted static 2-step $10K account (~₹5.2K-₹8.7K landed incl. 3% card FX markup), avoiding trailing instant traps & ₹800 promo activation fees.",
        "Step 3 (Break-Even Payout #1): A single +4% funded payout ($320 at 80% split = ~₹27,200) pays back your $10K fee 3x+ and funds your next $25K upgrade from house money.",
      ],
      warning:
        goal === "passing_service"
          ? "Never pay Telegram 'passing services' ($100-$300): prop firms flag shared IP/CID hardware logins at withdrawal #1 and forfeit both your fee and profits."
          : "78% of $10K challenges fail on daily drawdown in Week 1. Keep risk locked at $50/trade (0.5%) so you survive 10 consecutive losses before daily breach.",
      ctaLabel: "VERIFY $10K BROKER + GET 12 FREE MODULES",
      waMessage:
        goal === "passing_service"
          ? "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $10K SELF-PASS (~₹8.5K Fee)] Confirmed: funding my own $10K evaluation (no free accounts/passing scams). Send the 12 Free Pre-Funded Modules & evening IST coaching details. [Ref: BDGT-10K-PASS]"
          : `Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $10K FUNDED (~₹8.5K / $100 Fee)] Confirmed: funding my own $10K evaluation. Send the 12 Free Pre-Funded Modules & India static-broker check. [Ref: BDGT-10K-${GOALS.find((g) => g.id === goal)?.code ?? "FIRM"}]`,
    };
  }

  if (budget === "25k_50k") {
    return {
      verdict: "SCALED $25K-$50K STATIC + BUFFER SPLIT (₹14K-₹30K)",
      steps: [
        "Avoid all-in tilt: Keep 30% as a dry-powder reserve (or $100 live weekday coaching) and allocate 70% to ONE clean $25K (~₹12K-₹17K) or $50K (~₹21K-₹26K) Static 2-Step evaluation.",
        "Sizing discipline: Risk 0.5% ($125 on $25K / $250 on $50K) in Phase 1, then drop defensively to 0.25%-0.35% during Phase 2 and Funded Week 1.",
        "Clean India payout rail: Set up Riseworks direct AD bank SWIFT wire + e-FIRA from day one (zero USDT P2P freeze risk or 30% Sec 115BBH crypto tax).",
      ],
      warning:
        goal === "blew_phase1"
          ? "Buying another $50K reset immediately after a drawdown breach repeats the exact same error. Finish Modules 07-12 and audit your last 20 trades first."
          : "Verify live +/-2 min CPI/NFP news locks and consistency caps BEFORE checkout so Payout #1 ($800-$1,600) clears smoothly.",
      ctaLabel: "AUDIT $25K-$50K BROKER + 12 FREE MODULES",
      waMessage:
        goal === "blew_phase1"
          ? "Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $25K-$50K RECOVERY] Confirmed: funding my own evaluation after a Phase 1 drawdown breach. Share the 12 Free Pre-Funded Modules & 0.5% audit before my next purchase. [Ref: BDGT-50K-DD]"
          : `Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $25K-$50K FUNDED (₹14K-₹30K)] Confirmed: preparing to buy my own $25K-$50K evaluation. Share your static broker audit & 12 Free Pre-Funded Modules. [Ref: BDGT-50K-${GOALS.find((g) => g.id === goal)?.code ?? "FIRM"}]`,
    };
  }

  return {
    verdict: "ANTI-FRAGILE $100K+ PORTFOLIO SPLIT (₹42K-₹85K+)",
    steps: [
      "Bucket 1 (50% = $295-$495): Split across TWO Tier-1 Static 2-Step firms (e.g., two $50K accounts or one $100K static evaluation) to eliminate single-firm operational risk.",
      "Bucket 2 (30%): Structured skill moat: complete the Free 12-Module Pre-Funded Course + $100 MARKOS Founding Pass live weekday desk so you protect a ₹43K+ fee.",
      "Bucket 3 (20%): Untouched cash buffer + clean CA ITR-3 & GST LUT preparation for +4% ($3,200 / ~₹2.72L) monthly payout cycles.",
    ],
    warning:
      "Never buy a single unvetted $100K instant-funding trailing account: one 4% intraday floating pullback wipes ₹45,000+ overnight. Stick strictly to balance-based static drawdown.",
    ctaLabel: "VERIFY $100K+ SPLIT + 12 FREE MODULES",
    waMessage: `Hi MARKOS Desk, [QUALIFIED REQUEST | TIER: $100K+ FUNDED & COURSE (₹42K+)] Confirmed: self-funded buyer preparing a $100K+ portfolio. Share your multi-firm static audit, Riseworks e-FIRA checklist & 12 Free Pre-Funded Modules. [Ref: BDGT-100K-${GOALS.find((g) => g.id === goal)?.code ?? "FIRM"}]`,
  };
}

export function BuyerBudgetTool({ slug = "buyer-decision" }: { slug?: string }) {
  const [budget, setBudget] = useState<BudgetTier>("10k");
  const [goal, setGoal] = useState<BuyerGoal>("which_firm");

  const plan = getPlan(budget, goal);
  const goalCode = GOALS.find((g) => g.id === goal)?.code ?? "FIRM";

  return (
    <section
      id="buyer-budget-tool"
      className={styles.wrap}
      aria-labelledby="buyer-budget-heading"
    >
      <div className={styles.topBar}>
        <span className={styles.badge}>
          <span className={styles.dot} aria-hidden />
          2026 $10K-$100K CAPITAL ALLOCATION &amp; BROKER CHECK
        </span>
        <span className={styles.meta}>SELF-FUNDED BUYERS · SINGLE-IP SAFE MATH</span>
      </div>

      <h3 id="buyer-budget-heading" className={styles.heading}>
        Planning a $10K-$100K Funded Account? Map your exact fee &amp; risk split first.
      </h3>
      <p className={styles.sub}>
        Select your target funded tier and biggest hesitation below to get a realistic
        INR/USD cost breakdown, drawdown shield, and pre-funded preparation plan.
      </p>

      <div className={styles.grid}>
        <div>
          <span className={styles.groupLabel}>1. Target Funded Capital Tier</span>
          <div className={styles.pills}>
            {BUDGETS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.pill} ${
                  budget === item.id ? styles.pillActive : ""
                }`}
                onClick={() => {
                  setBudget(item.id);
                  notifyDeskCalculatorInteraction(`budget-${item.id}`);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className={styles.groupLabel}>2. Biggest Doubt Before Checkout</span>
          <div className={styles.pills}>
            {GOALS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.pill} ${
                  goal === item.id ? styles.pillActive : ""
                }`}
                onClick={() => {
                  setGoal(item.id);
                  notifyDeskCalculatorInteraction(`goal-${item.id}`);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.resultBox}>
        <div className={styles.resultHead}>
          <span className={styles.verdictTag}>{plan.verdict}</span>
        </div>
        <ul className={styles.splitList}>
          {plan.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
        <p className={styles.warn}>{plan.warning}</p>

        <div className={styles.ctaRow}>
          <WhatsAppLink
            className={styles.waBtn}
            href={getWhatsAppUrl(plan.waMessage)}
            placement={`inline-budget-tool:${slug}`}
            intentTag={`budget-${budget}-${goalCode.toLowerCase()}`}
            captionVariant={`BDGT-${budget}-${goalCode}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={16} />
            <span>{plan.ctaLabel}</span>
            <ArrowUpRight size={15} aria-hidden />
          </WhatsAppLink>
          <span className={styles.note}>
            No free funded accounts · 12 Pre-Funded Modules + human broker check · EN / ML
          </span>
        </div>
      </div>
    </section>
  );
}

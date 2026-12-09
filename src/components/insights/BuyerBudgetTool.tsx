"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { notifyDeskCalculatorInteraction } from "@/components/insights/EditorialDeskCard";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./buyer-budget-tool.module.css";

type BudgetTier = "50" | "150" | "500";
type BuyerGoal = "which_firm" | "forex_crypto" | "passing_service" | "blew_phase1";

const BUDGETS: { id: BudgetTier; label: string; short: string }[] = [
  { id: "50", label: "$30-$60 (₹2.5K-₹5K)", short: "$50" },
  { id: "150", label: "$100-$250 (₹8.5K-₹21K)", short: "$150" },
  { id: "500", label: "$500-$1,000+ (₹42K-₹85K+)", short: "$500+" },
];

const GOALS: { id: BuyerGoal; label: string; code: string }[] = [
  { id: "which_firm", label: "Confused Which Funded Firm to Buy", code: "FIRM" },
  { id: "forex_crypto", label: "Forex vs Crypto vs Funded Account", code: "FXCR" },
  { id: "passing_service", label: "Tempted by Passing Service (9-to-5)", code: "PASS" },
  { id: "blew_phase1", label: "Blew Phase 1 on Daily Drawdown", code: "DD" },
];

function getPlan(budget: BudgetTier, goal: BuyerGoal) {
  if (budget === "50") {
    return {
      verdict: "SURVIVAL & PROOF-OF-SKILL SPLIT ($30-$60)",
      steps: [
        "First 14 days ($0 spent): Log 20 rule-clean demo trades at 0.5% risk (zero trailing rules) before paying any fee.",
        "Capital vehicle ($29-$39 / ₹2,500-₹3,300): Pick ONE clean $5K 2-Step Static account (never buy a $45 trailing/instant tier).",
        "Why skip a $50 personal forex/crypto margin account: Safe 4%-5%/mo yields ~$2/mo, pushing beginners into 1:500 or 100x leverage wipeouts.",
      ],
      warning:
        goal === "passing_service"
          ? "Never pay $30-$50 upfront to a 'pay-after-pass' Telegram admin: firms flag shared IP/CID logins at payout #1 and forfeit everything."
          : "78% of $5K accounts fail on Day 2 daily drawdown. Keep risk strictly at $25/trade (0.5%) so you survive 20 consecutive losses.",
      ctaLabel: "GET FREE $50 STATIC-FIRM CHECK ON WHATSAPP",
      waMessage:
        goal === "passing_service"
          ? "Hi MARKOS desk, I have ~$30-$60 ready and work busy hours. I want to pass a $5K static account cleanly on my own IP without passing scams. [Ref: BDGT-50-PASS]"
          : `Hi MARKOS desk, I have ~$30-$60 (₹2.5K-₹5K) ready and am deciding between a $5K static funded account vs forex/crypto. Can you do a free 2-min sanity check? [Ref: BDGT-50-${GOALS.find((g) => g.id === goal)?.code ?? "FIRM"}]`,
    };
  }

  if (budget === "150") {
    return {
      verdict: "CLEAN STATIC + BUFFER SPLIT ($100-$250)",
      steps: [
        "Avoid the #1 trap: Never drop $150-$250 on a single oversized challenge, an HFT passing service, or 50x-100x leveraged crypto futures.",
        "Evaluation bucket ($39-$99 / ₹3.3K-₹8.4K): Buy ONE clean $5K-$10K 2-Step Static account from an established firm (verify live country list first).",
        "Edge & Reserve bucket ($100-$150 / ₹8.4K-₹12.6K): Keep half untouched as your 2nd-attempt buffer OR invest in structured weekday 0.5% live risk mentorship so you pass on your own IP.",
      ],
      warning:
        goal === "passing_service"
          ? "WARNING: $150-$250 Telegram/HFT passing services have a honeypot ban rate at withdrawal #1 (IP, MAC, and Client Hardware ID fingerprinting)."
          : "Going all-in on one $25K-$50K challenge creates 'scared money' tilt and Day-2 daily drawdown breach. Always keep 50% dry powder.",
      ctaLabel: "VERIFY MY $100-$250 SPLIT ON WHATSAPP",
      waMessage:
        goal === "blew_phase1"
          ? "Hi MARKOS desk, I have ~$100-$250 left after blowing Phase 1 on daily drawdown. Before buying another reset, help me audit my firm & 0.5% survival math. [Ref: BDGT-150-DD]"
          : `Hi MARKOS desk, I have ~$100-$250 (₹8.5K-₹21K) ready to deploy and want an honest static-firm + risk-split check before spending anything. [Ref: BDGT-150-${GOALS.find((g) => g.id === goal)?.code ?? "FIRM"}]`,
    };
  }

  return {
    verdict: "ANTI-FRAGILE 3-BUCKET SPLIT ($500-$1,000+)",
    steps: [
      "Bucket 1 (25%-30% = $150-$300): Split across 1-2 Tier-1 Static 2-Step accounts at TWO different firms (eliminating single-firm shutdown risk).",
      "Bucket 2 (40%-50% = $200-$500): Owned personal capital (regulated personal broker / Axi Select $500 live deposit outside US/UK/EU/AU, or unleveraged spot BTC/ETH/ETFs with zero drawdown rules).",
      "Bucket 3 (20%-30% = $100-$250): Untouched cash reserve + weekday live risk-management desk so you never trade scared money.",
    ],
    warning:
      "NEVER spend $500-$1,000 on a single $100K-$200K challenge or unvetted instant account: 80-100+ prop firms shut down in 2024-2026 and 1 bad week wipes 100% of an unsplit fee.",
    ctaLabel: "AUDIT MY $500+ ALLOCATION ON WHATSAPP",
    waMessage: `Hi MARKOS desk, I have $500-$1,000+ ready to deploy across funded accounts, forex, or crypto. Can you help me verify a clean static-firm split before I commit capital? [Ref: BDGT-500-${GOALS.find((g) => g.id === goal)?.code ?? "FIRM"}]`,
  };
}

export function BuyerBudgetTool({ slug = "buyer-decision" }: { slug?: string }) {
  const [budget, setBudget] = useState<BudgetTier>("150");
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
          INTERACTIVE 2026 CAPITAL ALLOCATION CHECK
        </span>
        <span className={styles.meta}>ZERO HYPE · SINGLE-IP SAFE MATH</span>
      </div>

      <h3 id="buyer-budget-heading" className={styles.heading}>
        Have cash ready? Map your safest split before clicking buy.
      </h3>
      <p className={styles.sub}>
        Select the exact capital you can afford to risk today and your biggest
        hesitation to see the mathematically cleanest 2026 allocation.
      </p>

      <div className={styles.grid}>
        <div>
          <span className={styles.groupLabel}>1. Ready Capital Budget</span>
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
          <span className={styles.groupLabel}>2. Biggest Doubt Right Now</span>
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
            Free 2-min human check · Zero passing scams · EN / ML
          </span>
        </div>
      </div>
    </section>
  );
}

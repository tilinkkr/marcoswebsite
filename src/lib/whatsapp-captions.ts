import type { DeskCaptionBucket } from "@/lib/desk-handoff";

export type CaptionCluster =
  | "forex_course"
  | "buyer_budget"
  | "funded_compare"
  | "passing_safe"
  | "pairs_gold"
  | "india_kerala"
  | "global_desk";

export type FloatingCaptionSpec = {
  cluster: CaptionCluster;
  bucket: DeskCaptionBucket;
  /** Short 4-7 word micro-caption beside the WhatsApp icon (null for ctrl holdout). */
  pillText: string | null;
  refCode: string;
  prefillMessage: string;
};

type CaptionPair = {
  cluster: CaptionCluster;
  code: string;
  variantA: string;
  variantB: string;
  messageA: string;
  messageB: string;
};

const PAIRS: Record<CaptionCluster, CaptionPair> = {
  forex_course: {
    cluster: "forex_course",
    code: "CRS",
    variantA: "12 Pre-Funded Modules + 60-Day Course",
    variantB: "Paid Live Forex Course ($100 Pass)",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | FOREX COURSE + 12 FREE MODULES] Confirmed: serious learner (no free accounts/signals). Share your 60-Day Forex Roadmap & $100 live weekday desk schedule.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | LIVE FOREX COURSE] Send details on your $100 Founding Pass live 6:30 PM IST classes & Free 12-Module Pre-Funded Syllabus.",
  },
  buyer_budget: {
    cluster: "buyer_budget",
    code: "CAP",
    variantA: "Buying $10K-$100K Eval? Check 12 Modules",
    variantB: "Verify $10K-$100K Price & Static Rules",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K EVAL BUYER] Confirmed: funding my own evaluation. Send the 12 Free Pre-Funded Modules & static broker comparison first.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ CAPITAL SPLIT] Help me map the cleanest $10K-$100K static evaluation & payout rail before checkout.",
  },
  funded_compare: {
    cluster: "funded_compare",
    code: "CMP",
    variantA: "Compare $10K-$100K Funded Brokers",
    variantB: "Verify Static Rules Before Paying Fee",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ BROKER AUDIT] Confirmed: preparing to buy my own $10K-$100K funded account. Help me compare static rules & India/GCC payouts.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | PRE-BUY RULE CHECK] Before I pay ₹8.5K-₹45K for a funded challenge, share the 12 Free Pre-Funded Modules & rule checklist.",
  },
  passing_safe: {
    cluster: "passing_safe",
    code: "PASS",
    variantA: "Pass $10K-$100K Cleanly (No Scams)",
    variantB: "12 Pre-Funded Modules Before Eval #1",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ PASSING PREP] Confirmed: funding my own evaluation on my own IP. Send the 12 Free Pre-Funded Modules & weekday live coaching details.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | SAFE PASSING DESK] I want to pass my $10K-$100K account cleanly using 0.5% risk discipline on your weekday Google Meet desk.",
  },
  pairs_gold: {
    cluster: "pairs_gold",
    code: "FX",
    variantA: "$10K-$100K Gold & FX 0.5% Risk Sheet",
    variantB: "Verify XAUUSD / FX Lot Sizing First",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ LOT SHEET] Send your $10K-$100K 0.5% risk sheet for XAUUSD/major pairs & Free 12-Module Pre-Funded Course.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | LIVE FX/GOLD DESK] I trade XAUUSD & major pairs on self-funded/prop capital and want weekday London-NY live desk details.",
  },
  india_kerala: {
    cluster: "india_kerala",
    code: "IND",
    variantA: "Bangalore / Kerala Live Course & $10K+ Desk",
    variantB: "India $10K+ Broker & e-FIRA Rule Check",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | INDIA / BANGALORE / KERALA DESK] Confirmed: serious learner (no free accounts/signals). Share your 6:30 PM IST live course & 12 Pre-Funded Modules.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | INDIA $10K+ PAYOUT CHECK] Help me verify $10K-$100K India prop rules, Riseworks e-FIRA rails & weekday live coaching.",
  },
  global_desk: {
    cluster: "global_desk",
    code: "BUY",
    variantA: "Buying a $10K+ Account? 12 Modules First",
    variantB: "$10K-$100K Rule Check & Live Course",
    messageA:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ PRE-FUNDED PREP] Confirmed: funding my own $10K+ evaluation or course (no free account requests). Share the 12 Free Pre-Funded Modules.",
    messageB:
      "Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ AUDIT & COURSE] Before I pay for a funded challenge or course, share your 12-module prep syllabus & live desk schedule.",
  },
};

export function inferCaptionCluster(pathname: string): CaptionCluster {
  const p = pathname.toLowerCase();
  if (
    p.startsWith("/trading-education") ||
    p.includes("forex-trading-course") ||
    p.includes("60-day-roadmap") ||
    p.includes("beginners-full-course") ||
    p.includes("mentor-courses")
  ) {
    return "forex_course";
  }
  if (
    p.includes("which-funded-account-to-buy") ||
    p.includes("simple-forex-trading-strategy") ||
    p.includes("crypto") ||
    p.includes("budget") ||
    p.includes("get-funded")
  ) {
    return "buyer_budget";
  }
  if (
    p.includes("passing") ||
    p.includes("pass-funded") ||
    p.includes("passed-in-1-month") ||
    p.includes("failing") ||
    p.includes("consistency")
  ) {
    return "passing_safe";
  }
  if (
    p.includes("forex-pairs") ||
    p.includes("xauusd") ||
    p.includes("nasdaq") ||
    p.includes("mnq")
  ) {
    return "pairs_gold";
  }
  if (
    p.includes("top-10") ||
    p.includes("broker") ||
    p.includes("tier-list") ||
    p.includes("ftmo") ||
    p.includes("fundingpips") ||
    p.includes("funded-account-guide")
  ) {
    return "funded_compare";
  }
  if (
    p.startsWith("/india") ||
    p.startsWith("/kerala") ||
    p.includes("malayalam")
  ) {
    return "india_kerala";
  }
  return "global_desk";
}

export function resolveFloatingCaption(
  pathname: string,
  bucket: DeskCaptionBucket,
): FloatingCaptionSpec {
  const cluster = inferCaptionCluster(pathname);
  const spec = PAIRS[cluster];
  if (bucket === "ctrl") {
    const refCode = `PILL-${spec.code}-CTRL`;
    return {
      cluster,
      bucket,
      pillText: null,
      refCode,
      prefillMessage: `${spec.messageA} [Ref: ${refCode}]`,
    };
  }
  const isB = bucket === "B";
  const refCode = `PILL-${spec.code}-${bucket}`;
  return {
    cluster,
    bucket,
    pillText: isB ? spec.variantB : spec.variantA,
    refCode,
    prefillMessage: `${isB ? spec.messageB : spec.messageA} [Ref: ${refCode}]`,
  };
}

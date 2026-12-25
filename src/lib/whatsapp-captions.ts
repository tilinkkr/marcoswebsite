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
    variantA: "Get 12 Free Starter Modules (~5m reply)",
    variantB: "See 60-Day Live Course Syllabus",
    messageA:
      "Hi MARKOS, I want to learn forex systematically and get your 12 Free Starter Modules plus the 60-Day live class timings.",
    messageB:
      "Hi MARKOS, please share details on your weekday live trading classes ($100 Founding Pass) and the 12 Free Starter Modules.",
  },
  buyer_budget: {
    cluster: "buyer_budget",
    code: "CAP",
    variantA: "Don't Overpay · 60s Prop Rule Check",
    variantB: "Pick the Cleanest Funded Firm Free",
    messageA:
      "Hi MARKOS, I am getting ready to buy a funded account and want your quick 60-second rule check + 12 Free Starter Modules before I pay.",
    messageB:
      "Hi MARKOS, help me pick the cleanest funded account for my country and budget before I swipe my card.",
  },
  funded_compare: {
    cluster: "funded_compare",
    code: "CMP",
    variantA: "Avoid Hidden Prop Traps · Ask Free",
    variantB: "Check Your Target Firm in 60s",
    messageA:
      "Hi MARKOS, I am comparing prop firms right now and want a quick 60-second check on hidden rules and safe payouts before buying.",
    messageB:
      "Hi MARKOS, before I pay a prop firm fee, can you verify the rules on my target firm and share the 12 Free Starter Modules?",
  },
  passing_safe: {
    cluster: "passing_safe",
    code: "PASS",
    variantA: "Stop Blowing Day-1 Rules · Ask Desk",
    variantB: "Get 12 Free Modules Before Buying",
    messageA:
      "Hi MARKOS, I want to pass my funded account cleanly on my own device. Please send the 12 Free Starter Modules and live desk schedule.",
    messageB:
      "Hi MARKOS, help me fix my risk sizing before my next funded challenge and share your weekday live Google Meet details.",
  },
  pairs_gold: {
    cluster: "pairs_gold",
    code: "FX",
    variantA: "Free Gold & FX Risk Sheet on WhatsApp",
    variantB: "Check Your XAUUSD Lot Math in 60s",
    messageA:
      "Hi MARKOS, please send your 0.5% Gold & FX position-sizing sheet and the 12 Free Starter Modules.",
    messageB:
      "Hi MARKOS, I trade Gold/Forex and want details on your weekday London-NY live execution desk.",
  },
  india_kerala: {
    cluster: "india_kerala",
    code: "IND",
    variantA: "Ask Mentor in English / Malayalam",
    variantB: "India Safe Payout & Broker Check",
    messageA:
      "Hi MARKOS, I am trading from India/Kerala and want your 12 Free Starter Modules plus live 6:30 PM IST desk details (English/Malayalam).",
    messageB:
      "Hi MARKOS, can you help me verify legal India gold/broker options and safe prop-firm bank payouts before I start?",
  },
  global_desk: {
    cluster: "global_desk",
    code: "BUY",
    variantA: "Pick Your Funded Account · Replies ~5m",
    variantB: "Get 12 Free Starter Modules First",
    messageA:
      "Hi MARKOS, I am planning to choose a funded account soon and want your 12 Free Starter Modules + a quick 60-second rule check.",
    messageB:
      "Hi MARKOS, please share your 12 Free Starter Modules and live weekday trading desk timings for my timezone.",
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
  // Never nudge $0 free-account hunters into WhatsApp via floating micro-captions.
  if (pathname.toLowerCase().startsWith("/insights/free-funded-accounts-india")) {
    return {
      cluster,
      bucket,
      pillText: null,
      refCode: "PILL-FREE-SUPPRESSED",
      prefillMessage: `${spec.messageA} [Ref: PILL-FREE-SUPPRESSED]`,
    };
  }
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

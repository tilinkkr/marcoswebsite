import type { DeskCaptionBucket } from "@/lib/desk-handoff";

export type CaptionCluster =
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
  buyer_budget: {
    cluster: "buyer_budget",
    code: "CAP",
    variantA: "Have $50-$500 ready? Check cleanest route",
    variantB: "$50-$500 budget? Map best account first",
    messageA:
      "Hi MARKOS desk, I have around $50-$500 ready and want to compare a static funded account vs forex or crypto before spending.",
    messageB:
      "Hi MARKOS desk, help me map the cleanest account split for my $50-$500 trading budget before I buy.",
  },
  funded_compare: {
    cluster: "funded_compare",
    code: "CMP",
    variantA: "Unsure which funded firm fits? Ask free",
    variantB: "Compare safest funded firms on WhatsApp",
    messageA:
      "Hi MARKOS desk, I am comparing funded firms before buying and want the cleanest static-drawdown option for my country.",
    messageB:
      "Hi MARKOS desk, help me compare the safest funded accounts and broker-backed prop firms before I pay.",
  },
  passing_safe: {
    cluster: "passing_safe",
    code: "PASS",
    variantA: "Skip passing scams - see safe route",
    variantB: "Avoid eval bans - ask safe pass plan",
    messageA:
      "Hi MARKOS desk, I want to pass a funded evaluation cleanly on my own IP without risking a passing-service ban.",
    messageB:
      "Hi MARKOS desk, I work full-time and want to see how your live weekday study desk helps pass evaluations safely.",
  },
  pairs_gold: {
    cluster: "pairs_gold",
    code: "FX",
    variantA: "Need exact 0.5% lot size? Ask free",
    variantB: "Verify your Gold / FX lot size",
    messageA:
      "Hi MARKOS desk, can you share your 0.5% prop-safe lot sizing sheet for XAUUSD and major forex pairs?",
    messageB:
      "Hi MARKOS desk, I am trading major forex pairs and Gold and want to verify my 0.5% risk setup and overlap schedule.",
  },
  india_kerala: {
    cluster: "india_kerala",
    code: "IND",
    variantA: "Confused on India / Kerala rules? Ask",
    variantB: "Free 2-min India prop & mentor check",
    messageA:
      "Hi MARKOS desk, I am in India/Kerala and want a quick 2-minute check on safe funded accounts, RBI/SEBI clarity & weekday IST sessions.",
    messageB:
      "Hi MARKOS desk, I want to join a zero-signal forex & funded trading community in India/Kerala (English or Malayalam).",
  },
  global_desk: {
    cluster: "global_desk",
    code: "BUY",
    variantA: "Confused which funded account to buy? Ask",
    variantB: "Free 2-min budget & prop rule check",
    messageA:
      "Hi MARKOS desk, I am ready to start a funded account or trade forex and want a free 2-minute rule and budget check first.",
    messageB:
      "Hi MARKOS desk, before I pay for a funded account or deposit with a broker, can you do a quick 2-minute sanity check?",
  },
};

export function inferCaptionCluster(pathname: string): CaptionCluster {
  const p = pathname.toLowerCase();
  if (
    p.includes("which-funded-account-to-buy") ||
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
  if (p.startsWith("/india") || p.startsWith("/kerala") || p.includes("malayalam")) {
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

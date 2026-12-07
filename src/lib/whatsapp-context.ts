import { resolveBlogLeadBrief } from "@/lib/blog-lead-brief";

export type ConciergeQuestion = {
  label: string;
  message: string;
};

export type ConciergeContext = {
  eyebrow: string;
  whisper: string;
  subcopy?: string;
  placeholder: string;
  defaultMessage: string;
  questions: ConciergeQuestion[];
};

export function getConciergeContext(
  pathname: string,
  pageHeading = "",
): ConciergeContext {
  const path = pathname.toLowerCase();
  const readingNote = "";

  // Single source of truth for all /insights/[slug] article pages & GCC/Abroad hubs
  if (
    (path.startsWith("/insights/") && path.length > "/insights/".length) ||
    path.startsWith("/gcc") ||
    path.startsWith("/abroad")
  ) {
    const brief = resolveBlogLeadBrief(pathname, "", pageHeading);
    return {
      eyebrow: brief.kicker,
      whisper: brief.headline,
      subcopy: brief.proof,
      placeholder: brief.placeholder,
      defaultMessage: brief.defaultMessage,
      questions: brief.chips.map((c) => ({
        label: c.label,
        message: c.message,
      })),
    };
  }

  if (path.startsWith("/social")) {
    return {
      eyebrow: "LIVE VIDEOS & SETUP DESK",
      whisper: "Questions on Tradovate, TradingView or our live stream?",
      placeholder: "Ask about MNQ live sessions or platform setup...",
      defaultMessage: `Hi MARKOS, I watched your videos on the Social page and want to ask about your live desk and setup tutorials.${readingNote}`,
      questions: [
        {
          label: "Send today's live NY session timing",
          message: `Hi MARKOS, what time is today's live New York session MNQ / Gold trading stream?`,
        },
        {
          label: "Help connecting Tradovate to TradingView",
          message: `Hi MARKOS, I watched your Malayalam Tradovate & TradingView videos and have a quick setup question.`,
        },
        {
          label: "How to join the private Google Meet desk",
          message: `Hi MARKOS, how can I join your private weekday Google Meet trading desk?`,
        },
        {
          label: "Ask in Malayalam / English",
          message: `Hi MARKOS, I'd like to talk to a mentor in Malayalam or English about starting funded futures/forex trading.`,
        },
      ],
    };
  }

  if (
    path.includes("claude") ||
    path.includes("ai-") ||
    path.includes("chatgpt") ||
    path.includes("gemini") ||
    path.includes("bot")
  ) {
    return {
      eyebrow: "AI & RISK DESK · ENGLISH / MALAYALAM",
      whisper: "Need our prop-safe Claude prompt?",
      placeholder: "Ask about AI risk guard, EA rules, or setups...",
      defaultMessage: `Hi MARKOS, I want to ask about using AI / Claude safely for funded accounts and trading.${readingNote}`,
      questions: [
        {
          label: "Send me the prop-safe Claude risk prompt",
          message: `Hi MARKOS, please share your prop-safe Claude risk prompt and lot-size workflow.${readingNote}`,
        },
        {
          label: "Which firms allow custom EAs or AI tools?",
          message: `Hi MARKOS, which prop firms safely allow AI workflows or custom EAs in India right now?${readingNote}`,
        },
        {
          label: "How does your daily Google Meet desk work?",
          message: `Hi MARKOS, how does your daily weekday Google Meet live trading desk work?${readingNote}`,
        },
        {
          label: "Talk in Malayalam / English about starting",
          message: `Hi MARKOS, can we chat in Malayalam or English about starting trading with proper risk rules?${readingNote}`,
        },
      ],
    };
  }

  if (
    path.includes("nasdaq") ||
    path.includes("mnq") ||
    path.includes("23-5")
  ) {
    return {
      eyebrow: "NASDAQ 23/5 & MNQ DESK · IST / GCC",
      whisper: "Questions on Nasdaq 23/5, MNQ or prop rules?",
      placeholder: "Ask about Nasdaq 23/5 hours, MNQ sizing or prop firms...",
      defaultMessage: `Hi MARKOS, I read your Nasdaq 23/5 & MNQ guide and want to ask about NY open timings, live streams, and funded risk sizing.${readingNote}`,
      questions: [
        {
          label: "Best time to trade Nasdaq / MNQ from India or Dubai",
          message: `Hi MARKOS, what is the cleanest session window to trade Nasdaq / MNQ from India or Dubai after the Dec 6 23/5 launch?${readingNote}`,
        },
        {
          label: "MNQ micro sizing & 50K funded risk math",
          message: `Hi MARKOS, can you share your MNQ micro contract sizing & 23/5 prop-firm flatten checklist?${readingNote}`,
        },
        {
          label: "Watch today's live NY open MNQ stream / Google Meet",
          message: `Hi MARKOS, how can I watch your live New York open NASDAQ (MNQ) trading stream today?${readingNote}`,
        },
        {
          label: "Compare Topstep, Apex, FTMO & BrightFunded for Nasdaq",
          message: `Hi MARKOS, can you help me compare futures prop firms vs NAS100 CFD prop firms for India / GCC?${readingNote}`,
        },
      ],
    };
  }

  if (
    path.includes("buy") ||
    path.includes("upi") ||
    path.includes("payout") ||
    path.includes("tax") ||
    path.includes("firc") ||
    path.includes("rise")
  ) {
    return {
      eyebrow: "BUYING & PAYOUT DESK · INDIA & GCC",
      whisper: "Doubt about UPI, Riseworks, or payouts?",
      placeholder: "Ask about buying safely, Riseworks, or bank safety...",
      defaultMessage: `Hi MARKOS, I have a quick doubt about buying a funded account or withdrawing payouts safely.${readingNote}`,
      questions: [
        {
          label: "Safest way to buy a funded account from India",
          message: `Hi MARKOS, what is the safest payment method to buy a funded account from India without issues?${readingNote}`,
        },
        {
          label: "How to withdraw via Riseworks (no bank freeze)",
          message: `Hi MARKOS, how does Riseworks withdrawal work for Indian traders without P2P bank-freeze risks?${readingNote}`,
        },
        {
          label: "Check this firm's rules before I pay",
          message: `Hi MARKOS, I'm about to buy a prop-firm challenge. Can you quickly check the rules with me first?${readingNote}`,
        },
        {
          label: "Best starter size ($5K vs $10K vs $25K)?",
          message: `Hi MARKOS, should I start with a $5K, $10K, or $25K funded account for my budget?${readingNote}`,
        },
      ],
    };
  }

  if (
    path.includes("xauusd") ||
    path.includes("gold") ||
    path.includes("smc") ||
    path.includes("strategy") ||
    path.includes("failing") ||
    path.includes("pass")
  ) {
    return {
      eyebrow: "STRATEGY & RISK DESK · LIVE MENTORS",
      whisper: "Stuck on drawdown or gold entries?",
      placeholder: "Ask about XAUUSD, SMC entries, or 0.5% risk...",
      defaultMessage: `Hi MARKOS, I want to ask about your XAUUSD / SMC strategy and 0.5% risk framework.${readingNote}`,
      questions: [
        {
          label: "Share the 0.5% funded-account risk sheet",
          message: `Hi MARKOS, please share your 0.5% funded-account risk and drawdown checklist.${readingNote}`,
        },
        {
          label: "I keep failing challenges, how do I fix it?",
          message: `Hi MARKOS, I've struggled with passing funded accounts. Can you help me spot what's going wrong?${readingNote}`,
        },
        {
          label: "Watch today's live Google Meet XAUUSD session",
          message: `Hi MARKOS, how can I join your weekday Google Meet live trading stream for XAUUSD / Forex?${readingNote}`,
        },
        {
          label: "Ask in Malayalam / Tamil / English",
          message: `Hi MARKOS, I'd like to ask about your trading strategy and mentorship in Malayalam / English.${readingNote}`,
        },
      ],
    };
  }

  if (
    path.includes("kerala") ||
    path.includes("malayalam") ||
    path.includes("education") ||
    path.includes("beginner") ||
    path.includes("course")
  ) {
    return {
      eyebrow: "KERALA & MALAYALAM DESK · LIVE",
      whisper: "Prefer asking in Malayalam? Tap here.",
      placeholder: "Ask in Malayalam or English about starting...",
      defaultMessage: `Hi MARKOS, I'd like to ask in Malayalam / English about learning forex and funded-account trading properly.${readingNote}`,
      questions: [
        {
          label: "Malayalam beginner roadmap (step by step)",
          message: `Hi MARKOS, I'm a beginner looking for your Malayalam / English forex trading roadmap.${readingNote}`,
        },
        {
          label: "Live Google Meet class timings & $100 access",
          message: `Hi MARKOS, please share your weekday Google Meet timings and what is included in the $100 access.${readingNote}`,
        },
        {
          label: "Is forex / funded trading legal in India?",
          message: `Hi MARKOS, can you clarify the legal difference between domestic brokers and prop firms in India?${readingNote}`,
        },
        {
          label: "Join the verified Kerala & GCC community",
          message: `Hi MARKOS, I want to join the verified MARKOS Kerala & GCC trading community.${readingNote}`,
        },
      ],
    };
  }

  if (
    path.includes("prop-firm") ||
    path.includes("funded") ||
    path.includes("ftmo") ||
    path.includes("shark") ||
    path.includes("fundingpips") ||
    path.includes("chronos") ||
    path.includes("futures")
  ) {
    return {
      eyebrow: "PROP-FIRM AUDIT DESK · FREE CHECK",
      whisper: "Unsure which prop firm is safe? Ask free.",
      placeholder: "Ask about FTMO, FundingPips, rules, or fees...",
      defaultMessage: `Hi MARKOS, I'm comparing prop firms and want a quick unbiased rule check before paying any fee.${readingNote}`,
      questions: [
        {
          label: "Which prop firm is safest for India in 2026?",
          message: `Hi MARKOS, which prop firm do you see working cleanly for Indian traders right now?${readingNote}`,
        },
        {
          label: "Audit my challenge rules before I buy",
          message: `Hi MARKOS, can you help me check hidden drawdown and consistency rules before I buy a challenge?${readingNote}`,
        },
        {
          label: "Instant funding vs 2-step: which is better?",
          message: `Hi MARKOS, should I choose instant funding, 1-step, or a 2-step static funded account?${readingNote}`,
        },
        {
          label: "How does MARKOS live mentorship help me pass?",
          message: `Hi MARKOS, how does your daily Google Meet desk help traders pass and keep funded accounts?${readingNote}`,
        },
      ],
    };
  }

  return {
    eyebrow: "MARKOS LIVE DESK · ENGLISH / MALAYALAM",
    whisper: "Have a trading doubt? Ask our desk free.",
    placeholder: "Type any question about forex or funded accounts...",
    defaultMessage: `Hi MARKOS, I visited markos.in and have a quick question about trading and funded accounts.${readingNote}`,
    questions: [
      {
        label: "I'm new to trading: where should I start?",
        message: `Hi MARKOS, I'm new to forex and funded accounts. What is the safest step-by-step way to start?${readingNote}`,
      },
      {
        label: "Which funded account is safest for India / GCC?",
        message: `Hi MARKOS, which funded account firms are cleanest for India and GCC traders right now?${readingNote}`,
      },
      {
        label: "Daily Google Meet live desk timings & details",
        message: `Hi MARKOS, please share details of your weekday Google Meet live trading desk and $100 access.${readingNote}`,
      },
      {
        label: "Chat in Malayalam / English with a mentor",
        message: `Hi MARKOS, I'd like to ask a few trading questions in Malayalam or English.${readingNote}`,
      },
    ],
  };
}

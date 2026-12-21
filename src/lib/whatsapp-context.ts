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
          label: "Best funded tier ($10K vs $25K vs $50K-$100K)?",
          message: `Hi MARKOS, [QUALIFIED REQUEST | TIER COMPARISON] I am preparing to fund my own $10K-$100K account and want your honest tier + 12-module prep recommendation.${readingNote}`,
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
    path.includes("education") ||
    path.includes("course") ||
    path.includes("roadmap") ||
    path.startsWith("/india")
  ) {
    return {
      eyebrow: "INDIA, BANGALORE & ONLINE COURSE DESK · $100 PASS",
      whisper: "Comparing Forex Courses or 60-Day Roadmap?",
      subcopy:
        "Finish our Free 12-Module Pre-Funded Course before paying ₹25K-₹80K elsewhere or buying a $10K+ eval.",
      placeholder: "Ask about Bangalore/India IST classes, 60-day roadmap or $10K+ prep...",
      defaultMessage: `Hi MARKOS Desk, [QUALIFIED REQUEST | FOREX COURSE + 12 FREE MODULES] Confirmed: serious learner (no free accounts/signals). Share your 60-Day Forex Roadmap & $100 live weekday class schedule.${readingNote}`,
      questions: [
        {
          label: "Get Free 12-Module Pre-Funded Course + 60-Day Roadmap",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | 12-MODULE PRE-FUNDED COURSE] Send the Free 12-Module Pre-Funded Course and 60-Day Forex Roadmap before I buy my $10K+ evaluation.${readingNote}`,
        },
        {
          label: "Bangalore / Pan-India 6:30 PM IST Live Course ($100 Pass)",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | INDIA / BANGALORE LIVE COURSE] Please share your 6:30 PM IST weekday Google Meet syllabus & $100 Founding Pass details.${readingNote}`,
        },
        {
          label: "Verify $10K-$100K Broker Prices & Payout Doubts (India)",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ INDIA BROKER CHECK] I am preparing to buy a $10K-$100K funded account. Please verify safe India brokers & Riseworks e-FIRA rails.${readingNote}`,
        },
        {
          label: "Speak in Malayalam / English with a Mentor",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | BILINGUAL MENTOR] I'd like to discuss your paid weekday live mentorship & $10K+ prep in English or Malayalam.${readingNote}`,
        },
      ],
    };
  }

  if (path.includes("kerala") || path.includes("malayalam")) {
    return {
      eyebrow: "KERALA & MALAYALAM COURSE DESK · LIVE IST/GST",
      whisper: "Malayalam Forex Course & $10K+ Funded Desk",
      subcopy:
        "No free accounts or Telegram signals: paid weekday Malayalam/EN classes ($100 Pass) + 12 Free Pre-Funded Modules.",
      placeholder: "Ask in Malayalam or English about live course or $10K+ prep...",
      defaultMessage: `Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA MALAYALAM COURSE] Confirmed: serious learner preparing for structured training or a self-funded $10K+ account. Share timings & 12 Free Modules.${readingNote}`,
      questions: [
        {
          label: "Malayalam 60-Day Course + 12 Free Pre-Funded Modules",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | MALAYALAM COURSE] Send the Free 12-Module Pre-Funded Course and Malayalam/English 60-Day Roadmap.${readingNote}`,
        },
        {
          label: "Live 6:30 PM IST / 5 PM Dubai Classes ($100 Pass)",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | LIVE MALAYALAM CLASSES] Please share weekday Google Meet timings and full details of the $100 Founding Pass.${readingNote}`,
        },
        {
          label: "$10K-$100K Funded Rules, ITR-3 Tax & Riseworks Check",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA $10K+ RULES] Can you clarify $10K+ funded broker rules, Riseworks e-FIRA & Kerala tax niyamangal?${readingNote}`,
        },
        {
          label: "Join Verified Kerala & GCC Peer Desk",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | KERALA / GCC DESK] I want to join your zero-signal Kerala & GCC weekday live execution desk.${readingNote}`,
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
      eyebrow: "$10K-$100K PROP-FIRM AUDIT DESK · SELF-FUNDED BUYERS",
      whisper: "Buying a $10K-$100K Funded Account? Verify Rules First.",
      subcopy:
        "No free funded accounts: finish our 12 Free Pre-Funded Modules & audit static drawdown before checkout.",
      placeholder: "Ask about $10K-$100K prices, FTMO, BrightFunded or payouts...",
      defaultMessage: `Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K RULE AUDIT] Confirmed: funding my own evaluation (not requesting a free account). Please share the 12 Free Pre-Funded Modules & rule audit.${readingNote}`,
      questions: [
        {
          label: "Verify $10K-$100K India Broker Prices & Payout Rails",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | $10K-$100K BROKER AUDIT] Which static-drawdown prop firms work cleanest for Indian/GCC buyers right now?${readingNote}`,
        },
        {
          label: "Unlock 12 Free Pre-Funded Modules Before Paying Fee",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | 12 FREE MODULES BEFORE $10K+] Before spending ₹8.5K-₹45K on a challenge, send me the Free 12-Module Pre-Funded Course.${readingNote}`,
        },
        {
          label: "Check Hidden Consistency & Drawdown Doubts",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | DRAWDOWN & CONSISTENCY CHECK] Help me verify static vs trailing rules before I pay my evaluation fee.${readingNote}`,
        },
        {
          label: "Weekday Live Coaching ($100 Founding Pass)",
          message: `Hi MARKOS Desk, [QUALIFIED REQUEST | PASSING COACHING] How does your weekday Google Meet desk ($100 Pass) help self-funded traders pass cleanly?${readingNote}`,
        },
      ],
    };
  }

  return {
    eyebrow: "MARKOS $10K+ FUNDED & COURSE DESK · EN / ML",
    whisper: "Planning a $10K+ Funded Account or Forex Course?",
    subcopy:
      "Self-funded evaluation buyers & serious students only (zero free funded accounts or signals).",
    placeholder: "Ask about $10K-$100K prices, 12-module prep or live course...",
    defaultMessage: `Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ PREP & COURSE] Confirmed: preparing to fund my own $10K+ account or enroll in structured training. Send the 12 Free Pre-Funded Modules & schedule.${readingNote}`,
    questions: [
      {
        label: "Unlock 12 Free Pre-Funded Modules ($10K-$100K Prep)",
        message: `Hi MARKOS Desk, [QUALIFIED REQUEST | $10K+ 12 FREE MODULES] Confirmed: funding my own evaluation. Send the Free 12-Module Pre-Funded Course + 0.5% risk sheet.${readingNote}`,
      },
      {
        label: "Compare $10K-$100K Funded Brokers & Prices (India/GCC)",
        message: `Hi MARKOS Desk, [QUALIFIED REQUEST | BROKER & PRICE CHECK] Help me compare clean $10K-$100K static funded brokers and Riseworks payouts.${readingNote}`,
      },
      {
        label: "Paid Live Forex Course & 60-Day Roadmap ($100 Pass)",
        message: `Hi MARKOS Desk, [QUALIFIED REQUEST | PAID FOREX COURSE] Share your 60-Day Forex Roadmap, weekday 6:30 PM IST Google Meet schedule & $100 Founding Pass details.${readingNote}`,
      },
      {
        label: "Chat in English or Malayalam With a Mentor",
        message: `Hi MARKOS Desk, [QUALIFIED REQUEST | MENTOR DESK] I'd like to discuss your paid mentorship or $10K+ funded prep in English or Malayalam.${readingNote}`,
      },
    ],
  };
}

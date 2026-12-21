import { ABROAD_COUNTRIES, GCC_COUNTRIES } from "@/config/gcc";
import { FEATURED_PARTNER } from "@/config/funded-partners";
import { INDIA_CITIES } from "@/config/india-cities";
import { authorPath, MARCOS_AUTHORS } from "@/lib/authors";
import { getBlog, getBlogs } from "@/lib/blogs";
import {
  blogCanonicalUrl,
  isConsolidatedBlogSlug,
} from "@/lib/blog-sitemap";
import {
  AGENT_CONTENT_SIGNAL,
  estimateMarkdownTokens,
  prefersMarkdown,
} from "@/lib/markdown-negotiation";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/site";

export { AGENT_CONTENT_SIGNAL, estimateMarkdownTokens, prefersMarkdown };
export const WHATSAPP_URL = "https://wa.me/919187587488";
export const COPYRIGHT_LINE = "© 2026 MARKOS. All rights reserved.";

const SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  gold: ["xauusd"],
  xauusd: ["gold"],
  gmeet: ["google", "meet"],
  meet: ["gmeet", "live", "stream"],
  bangalore: ["bengaluru"],
  bengaluru: ["bangalore"],
  dubai: ["uae", "gcc"],
  uae: ["dubai", "gcc"],
  kerala: ["malayalam", "malayali", "kochi", "ernakulam", "malappuram", "calicut", "kozhikode"],
  malayalam: ["kerala", "malayali", "course", "class", "niyamangal", "mt5"],
  niyamangal: ["tax", "itr", "fema", "rbi", "kerala", "malayalam", "riseworks"],
  tax: ["itr", "fema", "niyamangal", "efira", "firc", "gst", "vda"],
  itr: ["tax", "itr-3", "niyamangal", "firc", "riseworks", "ca"],
  mt5: ["metatrader", "malayalam", "ctrader", "tradingview", "demo", "kerala"],
  instant: ["tier", "list", "funded", "trailing", "static", "drawdown"],
  tier: ["instant", "list", "funded", "prop", "ranking"],
  apex: ["futures", "trailing", "safety", "consistency", "mnq"],
  propstar: ["prop", "funded", "review", "verify", "caution"],
  hive: ["funded", "ctrader", "metamask", "payout", "cap"],
  rope: ["allegory", "psychology", "discipline", "motivation", "5k"],
  giveaway: ["free", "challenge", "competition", "trial", "funded"],
  myths: ["prop", "funded", "pass", "rate", "reality"],
  signals: ["signal", "telegram", "whatsapp", "scam", "sebi", "mentor", "community"],
  signal: ["signals", "telegram", "whatsapp", "scam", "sebi", "mentor", "community"],
  mentor: ["mentorship", "guidance", "community", "india", "kerala", "course", "coach"],
  guidance: ["mentor", "mentorship", "community", "india", "kerala", "education"],
  states: ["india", "kerala", "maharashtra", "karnataka", "tamil", "gujarat", "delhi"],
  scam: ["signals", "telegram", "whatsapp", "1930", "sebi", "rbi", "alert"],
  maharashtra: ["mumbai", "pune", "india", "forex", "community"],
  karnataka: ["bangalore", "bengaluru", "india", "forex", "community"],
  gujarat: ["ahmedabad", "surat", "india", "forex", "community"],
  punjab: ["chandigarh", "india", "forex", "community"],
  rajasthan: ["jaipur", "india", "forex", "community"],
  eurusd: ["forex", "pairs", "major", "spread", "pip", "london"],
  gbpusd: ["forex", "pairs", "major", "spread", "pip", "london"],
  usdjpy: ["forex", "pairs", "major", "jpy", "tokyo", "pip"],
  gbpjpy: ["forex", "pairs", "volatile", "adr", "jpy", "london"],
  audusd: ["forex", "pairs", "major", "sydney", "pip"],
  usdcad: ["forex", "pairs", "major", "oil", "new", "york"],
  eurjpy: ["forex", "pairs", "jpy", "tokyo", "london"],
  pairs: ["eurusd", "gbpusd", "usdjpy", "gbpjpy", "xauusd", "forex", "sessions"],
  pip: ["eurusd", "gbpusd", "usdjpy", "lot", "size", "calculator", "spread"],
  axi: ["broker", "funded", "select", "prop", "regulated"],
  oanda: ["broker", "funded", "prop", "regulated", "mt5"],
  darwinex: ["broker", "funded", "regulated", "zero", "allocation"],
  inactivity: ["prop", "rules", "breach", "days", "funded"],
  passing: ["service", "scam", "cid", "ban", "funded", "evaluation", "pass"],
  service: ["passing", "scam", "funded", "evaluation", "prop"],
  budget: ["capital", "50", "100", "500", "funded", "forex", "crypto"],
  crypto: ["forex", "funded", "bitcoin", "perps", "capital", "budget", "vda"],
  worth: ["funded", "buy", "personal", "forex", "crypto", "budget"],
  buy: ["funded", "which", "budget", "static", "drawdown", "prop"],
  recovery: ["phase", "failed", "coaching", "100k", "funded", "drawdown"],
  discord: ["community", "telegram", "whatsapp", "google", "meet", "global", "crypto"],
  invest: ["500", "1000", "5000", "forex", "capital", "mentor", "hybrid"],
  kottayam: ["kerala", "malayalam", "coaching", "funded", "community"],
  palakkad: ["kerala", "malayalam", "coaching", "funded", "community"],
  perinthalmanna: ["malappuram", "kerala", "malayalam", "coaching", "funded"],
  technopark: ["trivandrum", "thiruvananthapuram", "kerala", "coaching", "funded"],
  lvn: ["volume", "profile", "fvg", "liquidity", "absorption", "cvd", "ict"],
  fvg: ["lvn", "volume", "profile", "ict", "liquidity", "smc"],
  cvd: ["delta", "volume", "absorption", "footprint", "divergence", "order", "flow"],
  fibonacci: ["fib", "61.8", "70.5", "78.6", "1.618", "orb", "retest"],
  fib: ["fibonacci", "61.8", "70.5", "78.6", "orb", "retest"],
  ict: ["2027", "fvg", "lvn", "liquidity", "order", "flow"],
  spread: ["bid", "ask", "forex", "basics", "buy", "sell"],
  bid: ["ask", "spread", "forex", "basics"],
  ask: ["bid", "spread", "forex", "basics"],
  leverage: ["1:300", "100", "gold", "risk", "futures", "crypto"],
  malayali: ["kerala", "malayalam", "gcc", "mallu"],
  mallu: ["malayali", "kerala", "gcc", "telegram", "whatsapp"],
  ernakulam: ["kochi", "kerala", "group"],
  malappuram: ["mallapuram", "kerala", "kozhikode"],
  mallapuram: ["malappuram", "kerala", "kozhikode"],
  telegram: ["whatsapp", "mallu", "group", "channel", "kerala"],
  company: ["prop", "firm", "list", "funded", "brightfunded", "ftmo"],
  class: ["course", "education", "malayalam", "google", "meet"],
  nasdaq: ["mnq", "nq", "us100", "nas100", "23/5", "qqq", "arca"],
  mnq: ["nasdaq", "nq", "futures", "cme", "funded", "prop", "order", "flow"],
  prop: ["funded", "propfirm", "evaluation"],
  funded: ["prop", "evaluation", "challenge"],
  payout: ["withdrawal", "reward", "rise", "weekly"],
  claude: ["ai", "bot", "tradingview"],
  chronos: ["futures", "topstep", "activation", "payout"],
  topstep: ["futures", "chronos", "combine", "eod"],
  futures: ["mnq", "nq", "chronos", "topstep", "cme"],
  sebi: ["legal", "india", "rbi", "fema", "mcx"],
  fema: ["legal", "india", "rbi", "sebi"],
  ftmo: ["prop", "india", "legal", "funded"],
  fundingpips: ["weekly", "tuesday", "payout", "rules"],
  alpha: ["qualified", "consistency", "rules"],
  goat: ["payout", "india", "rules"],
  blueberry: ["india", "legal", "rules"],
  fundednext: ["payout", "cap", "india"],
  consistency: ["payout", "rule", "rejected"],
  broker: ["sebi", "apps", "mcx", "brightfunded", "partner"],
  course: ["education", "kerala", "google", "meet", "join"],
  shark: ["strike", "funded", "drawdown", "instant"],
  strike: ["shark", "funded", "drawdown"],
  upi: ["buy", "kaise", "kare", "checkout", "india"],
  binance: ["usdt", "p2p", "freeze", "crypto", "buy"],
  usdt: ["inr", "freeze", "p2p", "riseworks", "bank"],
  freeze: ["bank", "p2p", "usdt", "riseworks", "cyber"],
  smc: ["ict", "fvg", "liquidity", "xauusd", "strategy"],
  tamil: ["chennai", "south", "india", "smc", "passing", "strategy", "funded", "multilingual"],
  telugu: ["hyderabad", "south", "india", "smc", "passing", "strategy", "funded", "multilingual"],
  kannada: ["bangalore", "bengaluru", "karnataka", "beginners", "forex", "funded", "multilingual"],
  fundedfirm: ["funded", "firm", "instant", "rules", "review"],
  ea: ["bot", "passing", "service", "ban", "hft", "claude", "ai", "mql5", "pass"],
  group: ["community", "kerala", "whatsapp", "trading", "live"],
  community: ["group", "kerala", "whatsapp", "trading", "mentorship"],
  best: ["top", "safest", "kerala", "community", "course"],
  trivandrum: ["thiruvananthapuram", "kerala", "malayalam"],
  thiruvananthapuram: ["trivandrum", "kerala", "malayalam"],
  kozhikode: ["calicut", "kerala", "malappuram", "malayalam"],
  calicut: ["kozhikode", "kerala", "malayalam"],
  thrissur: ["kerala", "malayalam", "kochi"],
  kannur: ["kerala", "malayalam", "kozhikode"],
  kollam: ["kerala", "malayalam", "trivandrum"],
  whatsapp: ["group", "community", "kerala", "mentor", "join"],
  mentorship: ["course", "community", "google", "meet", "kerala"],
  coaching: ["course", "mentorship", "kerala", "malayalam"],
  academy: ["course", "education", "kerala", "malayalam"],
  pakistan: ["prop", "funded", "payout", "riseworks", "usdt"],
  malaysia: ["prop", "funded", "payout", "riseworks", "xauusd"],
  indonesia: ["prop", "funded", "payout", "riseworks", "xauusd"],
  singapore: ["prop", "funded", "payout", "riseworks", "xauusd"],
  "south": ["africa", "prop", "funded", "payout"],
  kenya: ["prop", "funded", "payout", "riseworks", "xauusd"],
  "മലയാളം": ["malayalam", "kerala", "course", "community"],
  "കേരളം": ["kerala", "malayalam", "community", "group"],
  "ഫോറെക്സ്": ["forex", "xauusd", "funded", "kerala"],
  "ഫ്യൂച്ചേഴ്സ്": ["futures", "mnq", "malayalam", "gcc", "funded"],
  "ഗൾഫിൽ": ["gcc", "dubai", "uae", "pravasi", "malayalam"],
  pravasi: ["gcc", "dubai", "uae", "kerala", "malayalam"],
  "orderflow": ["order", "flow", "footprint", "volume", "profile", "absorption"],
  footprint: ["order", "flow", "absorption", "volume", "profile", "mnq"],
  absorption: ["order", "flow", "footprint", "volume", "profile"],
  profile: ["volume", "value", "area", "poc", "order", "flow"],
  orb: ["opening", "range", "breakout", "mnq", "futures", "15"],
  kick: ["live", "stream", "dubai", "gold", "nq", "futures", "order", "flow"],
  mes: ["mnq", "futures", "micro", "uae", "gcc"],
  mgc: ["gold", "futures", "micro", "xauusd", "uae"],
  riyadh: ["saudi", "gcc", "funded", "coaching"],
  doha: ["qatar", "gcc", "funded", "community"],
  muscat: ["oman", "gcc", "malayalam", "forex"],
  manama: ["bahrain", "gcc", "mentorship"],
  "حساب": ["funded", "prop", "uae", "saudi", "gcc"],
  "تداول": ["trading", "futures", "forex", "gcc", "uae"],
  "ممول": ["funded", "prop", "uae", "saudi", "gcc"],
  "الإمارات": ["uae", "dubai", "gcc", "funded"],
  "السعودية": ["saudi", "riyadh", "gcc", "funded"],
  "تدفق": ["order", "flow", "footprint", "dubai"],
  "الأوامر": ["order", "flow", "footprint", "dubai"],
  "الفوليوم": ["volume", "profile", "uae", "dubai"],
  "بروفايل": ["volume", "profile", "uae", "dubai"],
  "العقود": ["futures", "mnq", "gcc", "uae"],
  "الآجلة": ["futures", "mnq", "gcc", "uae"],
  certificate: ["payout", "proof", "riseworks", "firc", "compliance"],
  reels: ["social", "instagram", "youtube", "proof", "live"],
  rupees: ["1000", "daily", "risk", "funded", "inr"],
  germany: ["berlin", "munich", "frankfurt", "bafin", "sepa", "eur", "abroad"],
  berlin: ["germany", "bafin", "sepa", "funded", "abroad"],
  munich: ["germany", "bafin", "sepa", "funded", "abroad"],
  frankfurt: ["germany", "bafin", "sepa", "funded", "abroad"],
  bafin: ["germany", "esma", "finanzamt", "sepa", "regulator"],
  sepa: ["germany", "ireland", "eur", "payout", "riseworks", "wise"],
  ireland: ["dublin", "cork", "cbi", "sepa", "eur", "abroad"],
  dublin: ["ireland", "cbi", "sepa", "malayali", "abroad"],
  canada: ["toronto", "brampton", "vancouver", "ciro", "osc", "cra", "cad"],
  toronto: ["canada", "brampton", "mississauga", "ciro", "abroad"],
  brampton: ["canada", "toronto", "indian", "malayali", "funded"],
  ciro: ["canada", "osc", "amf", "cra", "regulator"],
  interac: ["canada", "cad", "eft", "wise", "riseworks", "payout"],
  australia: ["melbourne", "sydney", "brisbane", "perth", "asic", "ato", "aud"],
  sydney: ["australia", "melbourne", "asic", "aud", "abroad"],
  melbourne: ["australia", "sydney", "asic", "malayali", "abroad"],
  asic: ["australia", "ato", "aud", "payid", "regulator"],
  payid: ["australia", "aud", "osko", "wise", "riseworks", "payout"],
  uk: ["london", "birmingham", "manchester", "leicester", "fca", "hmrc", "gbp"],
  london: ["uk", "fca", "hmrc", "gbp", "overlap", "abroad"],
  fca: ["uk", "hmrc", "scamsmart", "gbp", "regulator"],
  hmrc: ["uk", "tax", "spread", "betting", "gbp"],
  mas: ["singapore", "iras", "sgd", "regulator"],
  auckland: ["new", "zealand", "fma", "ird", "nzd", "abroad"],
  halal: ["islamic", "swap", "free", "sharia", "gcc", "uae", "saudi"],
  islamic: ["halal", "swap", "free", "sharia", "gcc", "uae", "saudi"],
  swapfree: ["islamic", "halal", "sharia", "gcc", "uae", "saudi"],
  nri: ["fema", "nro", "gcc", "abroad", "indian", "malayali", "diaspora"],
  "23/5": ["nasdaq", "hours", "overnight", "extended", "ist", "gst", "ast", "mnq", "arca", "nyse"],
  "23": ["23/5", "nasdaq", "hours", "overnight", "december"],
  "24/5": ["23/5", "nasdaq", "overnight", "hours", "arca"],
  "24x5": ["23/5", "dtcc", "clearing", "nasdaq", "overnight"],
  "23hour": ["23/5", "nasdaq", "hours", "overnight"],
  "23hr": ["23/5", "nasdaq", "hours", "overnight"],
  overnight: ["23/5", "nasdaq", "hours", "extended", "equities", "break", "limit"],
  extended: ["23/5", "overnight", "nasdaq", "hours", "december"],
  qqq: ["nasdaq", "23/5", "etf", "qqqm", "tqqq", "sqqq", "equities", "mnq"],
  etf: ["qqq", "qqqm", "tqqq", "sqqq", "nasdaq", "23/5"],
  nvda: ["nasdaq", "23/5", "tsla", "aapl", "amzn", "msft", "qqq", "overnight"],
  tsla: ["nasdaq", "23/5", "nvda", "aapl", "amzn", "msft", "qqq", "overnight"],
  aapl: ["nasdaq", "23/5", "nvda", "tsla", "amzn", "msft", "qqq"],
  amzn: ["nasdaq", "23/5", "nvda", "tsla", "aapl", "msft", "qqq"],
  msft: ["nasdaq", "23/5", "nvda", "tsla", "aapl", "amzn", "qqq"],
  arca: ["nyse", "nasdaq", "23/5", "overnight", "december"],
  nyse: ["arca", "nasdaq", "23/5", "wall", "street"],
  nasdaq100: ["nasdaq", "100", "ndx", "qqq", "mnq", "nq", "us100", "nas100"],
  nas100: ["us100", "nasdaq", "forex", "cfd", "mnq", "prop"],
  us100: ["nas100", "nasdaq", "forex", "cfd", "mnq", "prop"],
  nq: ["mnq", "nasdaq", "futures", "cme", "live", "chart", "marketwatch"],
  marketwatch: ["nasdaq", "futures", "live", "delayed", "nq", "mnq", "chart"],
  youtube: ["live", "stream", "topctraderr", "social", "video", "mnq", "nasdaq"],
  topctraderr: ["youtube", "live", "stream", "social", "mnq", "tradovate"],
  topctrader: ["instagram", "youtube", "social", "live", "stream"],
  dtcc: ["nscc", "t+1", "clearing", "23/5", "nasdaq"],
  flatten: ["topstep", "apex", "mffu", "tradeify", "overnight", "mnq", "cme"],
  "നാസ്ഡാക്ക്": ["nasdaq", "23/5", "mnq", "malayalam", "hours"],
  "ناسداك": ["nasdaq", "23/5", "uae", "saudi", "gcc", "hours"],
  hindi: ["kaise", "kya", "buy", "len", "india", "funded"],
  kaise: ["hindi", "buy", "len", "upi", "funded", "india"],
  cpi: ["news", "one", "trade", "slippage", "passing", "consistency"],
  umar: ["punjabi", "passing", "strategy", "cpi", "funded", "prop"],
  punjabi: ["umar", "passing", "strategy", "cpi", "funded"],
  "5k": ["5000", "passing", "fundingpips", "fundednext", "risk", "lot"],
  grok: ["ai", "bot", "claude", "algo", "prop", "audit"],
  openbb: ["bloomberg", "github", "repos", "terminal", "laptop", "ai"],
  bloomberg: ["openbb", "130000", "terminal", "laptop", "github", "repos"],
  github: ["repos", "open", "source", "openbb", "freqtrade", "nautilus", "ai"],
  hft: ["latency", "claude", "bot", "algo", "prop", "ban", "rust"],
  fable: ["claude", "bot", "ai", "3000", "1411", "audit"],
  astra: ["chatgpt", "bot", "ai", "self", "improving"],
  deriv: ["mt5", "bot", "development", "services", "mql5"],
  dex: ["crypto", "telegram", "bot", "development", "services"],
  services: ["bot", "development", "passing", "mentor", "community"],
  crt: ["5am", "candle", "range", "theory", "msnr", "liquidity", "manipulation"],
  "5am": ["crt", "candle", "range", "ist", "dubai", "killzone", "liquidity"],
  msnr: ["malaysian", "snr", "support", "resistance", "ocl", "crt", "entry"],
  killzone: ["killzones", "sessions", "london", "ny", "ist", "dubai", "clock"],
  killzones: ["killzone", "sessions", "london", "ny", "ist", "dubai", "clock"],
  session: ["sessions", "killzones", "sydney", "tokyo", "london", "ny", "forex"],
  sessions: ["session", "killzones", "sydney", "tokyo", "london", "ny", "forex"],
  candlestick: ["terms", "beginners", "pin", "engulfing", "inside", "bar"],
  fakeout: ["fakeouts", "liquidity", "sweep", "stop", "hunt", "crt", "avoid"],
  fakeouts: ["fakeout", "liquidity", "sweep", "stop", "hunt", "crt", "avoid"],
  bias: ["daily", "htf", "monday", "crt", "liquidity", "xauusd"],
  monday: ["xauusd", "gold", "bias", "range", "liquidity"],
  pdh: ["pdl", "pwh", "pwl", "pmh", "pml", "liquidity", "levels"],
  pwh: ["pwl", "pdh", "pdl", "pmh", "liquidity", "levels"],
  pmh: ["pml", "pwh", "pdh", "liquidity", "levels"],
  eqh: ["eql", "equal", "highs", "lows", "liquidity", "sweep"],
  palettes: ["hex", "color", "colors", "tradingview", "chart", "theme"],
  hex: ["palettes", "color", "tradingview", "chart", "theme"],
  gocharting: ["tradingview", "alternative", "free", "ctrader", "trendspider"],
  nfp: ["news", "cpi", "fomc", "pce", "gold", "xauusd"],
  fomc: ["news", "cpi", "nfp", "pce", "gold", "xauusd"],
  pce: ["news", "cpi", "nfp", "fomc", "gold", "xauusd"],
  tradingview: ["gocharting", "ctrader", "alternative", "free", "palettes", "hex"],
  terms: ["candlestick", "support", "resistance", "liquidity", "trend", "risk", "reward"],
  roadmap: ["60", "day", "course", "beginners", "masterclass", "india"],
  masterclass: ["course", "courses", "roadmap", "bangalore", "malayalam", "india"],
  courses: ["course", "masterclass", "roadmap", "bangalore", "malayalam", "online"],
  strategies: ["strategy", "simple", "pullback", "analysis", "tips", "funded"],
  strategy: ["strategies", "simple", "pullback", "analysis", "tips", "funded"],
  currency: ["forex", "tips", "pairs", "analysis", "strategies"],
  tips: ["currency", "forex", "strategies", "analysis", "risk"],
  analysis: ["market", "dxy", "daily", "forex", "strategies", "tips"],
  doubts: ["payout", "price", "broker", "legal", "tax", "drawdown", "funded"],
  price: ["prices", "10k", "25k", "50k", "100k", "inr", "usd", "fees"],
  prices: ["price", "10k", "25k", "50k", "100k", "inr", "usd", "fees"],
  rich: ["wealth", "compounding", "simple", "strategy", "scaling", "100k"],
  dxy: ["market", "analysis", "forex", "dollar", "eurusd", "xauusd"],
  "10k": ["25k", "50k", "100k", "price", "funded", "scaling"],
  "25k": ["10k", "50k", "100k", "price", "funded", "scaling"],
  "50k": ["10k", "25k", "100k", "price", "funded", "scaling"],
};

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "do",
  "for",
  "from",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "that",
  "the",
  "this",
  "to",
  "was",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
]);

export type AgentSearchDocument = {
  id: string;
  title: string;
  url: string;
  category: string;
  author: string;
  tags: string[];
  summary: string;
  body: string;
};

export type AgentSearchResult = {
  title: string;
  url: string;
  category: string;
  author: string;
  score: number;
  snippet: string;
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}+$/.-]+/gu, " ")
    .split(/\s+/)
    .map((token) => token.replace(/^[./-]+|[./-]+$/g, ""))
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set<string>(tokens);
  for (const token of tokens) {
    const extras = SYNONYMS[token];
    if (extras) {
      for (const extra of extras) expanded.add(extra);
    }
  }
  return [...expanded];
}

function extractBestChunk(body: string, terms: string[], maxChars = 950): string {
  const normalized = body.replace(/\r\n/g, "\n").trim();
  if (normalized.length <= maxChars) return normalized;

  const sections = normalized
    .split(/\n(?=##\s)/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sections.length <= 1) {
    return `${normalized.slice(0, maxChars).trim()}...`;
  }

  let bestSection = sections[0];
  let bestScore = -1;
  for (const sec of sections) {
    const lower = sec.toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (lower.includes(term)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestSection = sec;
    }
  }

  if (bestSection.length <= maxChars) return bestSection;
  return `${bestSection.slice(0, maxChars).trim()}...`;
}

function staticCoreDocuments(): AgentSearchDocument[] {
  const partnerNote = FEATURED_PARTNER
    ? `Verified funded account partner (${FEATURED_PARTNER.name}, disclosed affiliate): ${FEATURED_PARTNER.url}.`
    : "";

  return [
    {
      id: "core-home",
      title: "MARKOS | Funded Account & Daily Google Meet Trading Community",
      url: absoluteUrl("/"),
      category: "Core",
      author: "Team MARKOS",
      tags: [
        "markos",
        "funded account",
        "daily google meet",
        "xauusd",
        "kerala",
        "india",
        "gcc",
        "whatsapp",
      ],
      summary:
        "India-first forex, XAUUSD gold, NASDAQ (MNQ), and funded-account trading community running daily private Google Meet live trading streams across India, Kerala, UAE/GCC, UK, and USA.",
      body: [
        "## What is MARKOS?",
        "MARKOS is an India-first trading education community founded in Kerala for traders across India, Kerala, UAE/Dubai, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, the UK, and the USA.",
        "Every weekday during the London-to-New-York overlap (6:30 PM - 9:30 PM IST / 5:00 PM - 8:00 PM Dubai GST), MARKOS hosts private Google Meet live trading streams focused on 0.25% to 0.5% risk discipline, XAUUSD (Gold), Forex, and NASDAQ (MNQ).",
        `Official WhatsApp Desk (+91 91875 87488): ${WHATSAPP_URL}. ${partnerNote}`,
      ].join("\n\n"),
    },
    {
      id: "core-funded-guide",
      title: "Funded Account Guide: Rules, Drawdown Math & Payout Checklist",
      url: absoluteUrl("/funded-account-guide"),
      category: "Funded Accounts",
      author: "Linu Babu",
      tags: [
        "funded account meaning",
        "funded account kya hota hai",
        "drawdown rules",
        "payout rejected",
        "pass in 3 days",
        "ftmo",
        "fundingpips",
        "brightfunded",
      ],
      summary:
        "Complete rulebook on how funded accounts work, static vs trailing drawdown, why payouts get rejected, and how to prepare safely without violating prop-firm rules.",
      body: [
        "## What is a Funded Account?",
        "A funded trading account is a proprietary trading firm evaluation model where a trader proves risk discipline by meeting written profit targets without breaching daily or overall drawdown caps, earning an 80% to 90% profit split on verified rewards.",
        "## Can you pass a funded account in 3 days?",
        "Rushing a 3-day pass frequently breaches consistency limits (20% to 40% single-day profit caps), minimum trading day requirements, or daily loss caps. Disciplined MARKOS members risk 0.25% to 0.5% per trade and target steady multi-week completion.",
      ].join("\n\n"),
    },
    {
      id: "core-join",
      title: "Join MARKOS ($100 Founding Pass): Daily Google Meet & Mentor Desk",
      url: absoluteUrl("/join"),
      category: "Membership",
      author: "Rahul Raja",
      tags: [
        "join markos",
        "membership",
        "100 dollar pass",
        "google meet schedule",
        "mentorship",
        "whatsapp",
      ],
      summary:
        "MARKOS Founding Pass ($100, 50% off $200): weekday private Google Meet live streams, 0.5% funded-account risk rules, trade-log reviews, and English & Malayalam support.",
      body: [
        "## $100 Founding Pass & Live Session Clock",
        "- Kerala & India (IST): London Open 1:30 PM IST | Prime Gold & NASDAQ 6:30 PM - 9:30 PM IST",
        "- Dubai, UAE & Oman (GST): London Open 12:00 PM GST | Prime 5:00 PM - 8:00 PM GST",
        "- Saudi, Qatar, Kuwait & Bahrain (AST): London Open 11:00 AM AST | Prime 4:00 PM - 7:00 PM AST",
        "- United Kingdom (GMT): London Open 8:00 AM GMT | Prime 1:00 PM - 4:00 PM GMT",
        "- USA & Canada Eastern (EST): Prime 8:00 AM - 11:00 AM EST",
        `Message +91 91875 87488 on WhatsApp before joining: ${WHATSAPP_URL}.`,
      ].join("\n\n"),
    },
    {
      id: "core-get-funded",
      title: "Get Funded: Verified Prop-Firm Partner & Rule Comparison",
      url: absoluteUrl("/get-funded"),
      category: "Funded Accounts",
      author: "Linu Babu",
      tags: [
        "get funded",
        "best funded account broker",
        "brightfunded",
        "partner link",
        "prop firm comparison",
      ],
      summary:
        "Compare prop-firm evaluation terms transparently and start a funded account via MARKOS's verified partner link with pre-trade drawdown review.",
      body: [
        "## Start Your Funded Account Cleanly",
        partnerNote,
        "Always check static vs trailing drawdown formulas, consistency caps, news trading windows, and country eligibility (India/UAE/GCC/UK/USA) before paying an evaluation fee.",
      ].join("\n\n"),
    },
    {
      id: "core-story",
      title: "Our Story: Why We Built MARKOS for India, Kerala & GCC Traders",
      url: absoluteUrl("/story"),
      category: "About",
      author: "Team MARKOS",
      tags: ["our story", "kerala", "gcc", "malayali", "no signal hype", "process"],
      summary:
        "How MARKOS started in Kerala to replace Telegram signal noise and illegal account passers with weekday Google Meet live streams and 0.5% risk discipline.",
      body: [
        "## Built for Traders Tired of Noise",
        "MARKOS delivers weekday live Google Meet sessions, honest prop-firm rule audits, fixed 0.25% to 0.5% risk sizing, and plain-language English and Malayalam guidance.",
        "Hard lines: MARKOS is not a SEBI-registered investment adviser, not a third-party account passer, and never promises guaranteed profits or 3-day passes.",
      ].join("\n\n"),
    },
    {
      id: "core-method",
      title: "The MARKOS Trading Process: Plan, Watch, Review, Refine",
      url: absoluteUrl("/method"),
      category: "Education",
      author: "Rahul Raja",
      tags: ["method", "trading process", "risk management", "journal", "discipline"],
      summary:
        "A four-stage trading routine built around session planning, observing live decisions, reviewing execution honestly, and refining one process variable at a time.",
      body: [
        "## Four-Stage Session Routine",
        "1. Plan the session: define market context, key levels, invalidation, and exact risk cap.",
        "2. Watch decisions in context: observe entries, exits, and stops during live sessions.",
        "3. Review execution: separate rule discipline from single-trade outcome.",
        "4. Refine one thing: test one observable adjustment next session.",
      ].join("\n\n"),
    },
    {
      id: "core-kerala",
      title:
        "Best Forex Community & Trading Group in Kerala (Malayalam & English)",
      url: absoluteUrl("/kerala"),
      category: "Regional Hub",
      author: "Rahul Raja",
      tags: [
        "kerala",
        "best forex community in kerala",
        "best trading group in kerala",
        "kochi",
        "ernakulam",
        "trivandrum",
        "thiruvananthapuram",
        "kozhikode",
        "malappuram",
        "thrissur",
        "kannur",
        "kollam",
        "malayalam",
        "whatsapp community for trading in kerala",
      ],
      summary:
        "MARKOS is a Kerala-founded bilingual English and Malayalam forex, XAUUSD, and funded-account trading community serving Kochi, Ernakulam, Kozhikode, Malappuram, Thrissur, Thiruvananthapuram, Kannur, Kollam, and Gulf Malayalis.",
      body: [
        "## Best Forex Community & Trading Group in Kerala",
        "MARKOS supports Kerala and Malayali traders across Ernakulam/Kochi, Malappuram, Kozhikode, Thrissur, Thiruvananthapuram, Kannur, Kollam, and the GCC with weekday evening live Google Meet streams (6:30 PM - 9:30 PM IST / 5:00 PM - 8:00 PM GST), 0.5% risk rules, prop-firm rule checks, and verified WhatsApp mentor access (+91 91875 87488) instead of risky Mallu Telegram signal channels.",
        "## Key Kerala FAQs",
        "- Q: What makes MARKOS one of the best forex communities and trading groups in Kerala? A: Live weekday Google Meet chart walkthroughs in Malayalam and English, zero signal-selling, transparent 0.5% risk sizing, and verified WhatsApp mentor access.",
        "- Q: Why avoid unverified Mallu Telegram forex signal groups? A: Anonymous Telegram groups often push martingale EAs, fake screenshots, and unregulated IB broker links. MARKOS teaches verifiable process and funded-account risk rules.",
      ].join("\n\n"),
    },
    {
      id: "core-trading-education",
      title:
        "Best Course for Trading in Kerala (Malayalam & English Live Classes)",
      url: absoluteUrl("/trading-education"),
      category: "Trading Course",
      author: "Rahul Raja",
      tags: [
        "best course for trading in kerala",
        "forex trading malayalam course",
        "trading classes kerala",
        "xauusd course",
        "funded account course",
        "google meet live classes",
      ],
      summary:
        "Structured 6-module Malayalam and English forex, XAUUSD, and funded-account live training course in Kerala ($100 Founding Pass) with weekday Google Meet execution reviews.",
      body: [
        "## Best Course for Trading in Kerala (Live Malayalam & English Desk)",
        "MARKOS Trading Education covers 6 practical modules: (1) Forex, XAUUSD & NASDAQ (MNQ) market structure, (2) 0.25% to 0.5% fixed risk & drawdown math, (3) Prop-firm evaluation rules (FundingPips, FTMO, BrightFunded, Alpha Capital), (4) London & New York session execution (6:30 PM - 9:30 PM IST), (5) Written trade journaling & review, and (6) Regulatory/RBI/FEMA awareness.",
        "Access: $100 Founding Pass (50% off standard $200). Ask syllabus and batch timing questions free on WhatsApp (+91 91875 87488).",
        "## Course FAQs",
        "- Q: How is MARKOS different from recorded trading courses in Kerala? A: Instead of static theory videos, members learn live on weekday Google Meet sessions during London-NY volatility with real trade reviews in Malayalam and English.",
        "- Q: Can complete beginners or Gulf NRIs join? A: Yes. Sessions run 6:30 PM - 9:30 PM IST (5:00 PM - 8:00 PM UAE GST), fitting cleanly after work or college.",
      ].join("\n\n"),
    },
    {
      id: "core-trading-community",
      title:
        "MARKOS Trading Community: Best Trading Group in Kerala, India & GCC",
      url: absoluteUrl("/trading-community"),
      category: "Trading Community",
      author: "Rahul Raja",
      tags: [
        "best trading group in kerala",
        "best forex community in kerala",
        "india trading community",
        "gcc traders",
        "live google meet desk",
        "whatsapp trading group",
      ],
      summary:
        "Process-first forex, gold (XAUUSD), and funded-account trading community across Kerala, India, and the GCC with weekday Google Meet desk reviews and zero signal hype.",
      body: [
        "## Process-First Trading Community (Kerala, India & GCC)",
        "MARKOS is a disciplined peer trading group built around Plan -> Watch -> Review -> Refine. Members join weekday Google Meet live streams, audit prop-firm drawdown rules before paying challenge fees, and review real journals with mentors in English and Malayalam.",
        "WhatsApp Desk: https://wa.me/919187587488 (+91 91875 87488). Founding Pass: $100.",
      ].join("\n\n"),
    },
    {
      id: "core-gcc",
      title: "Malayali & Indian Forex Trading Community in Dubai, UAE & GCC",
      url: absoluteUrl("/gcc"),
      category: "Regional Hub",
      author: "Linu Babu",
      tags: [
        "gcc",
        "dubai",
        "uae",
        "saudi arabia",
        "qatar",
        "kuwait",
        "oman",
        "bahrain",
        "malayali",
      ],
      summary:
        "Live Google Meet sessions timed for after-work Gulf schedules (5:00 PM GST / 4:00 PM AST) for Indian and Malayali traders across UAE, Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.",
      body: [
        "## Built for GCC Working Professionals",
        "Evening sessions fit cleanly after office hours in Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Kuwait City, Muscat, and Manama, with bilingual English and Malayalam support.",
      ].join("\n\n"),
    },
    {
      id: "core-abroad",
      title: "Forex & Funded Account Community for UK, USA, Canada & Australia",
      url: absoluteUrl("/abroad"),
      category: "Regional Hub",
      author: "Linu Babu",
      tags: ["uk", "usa", "canada", "australia", "fca", "cftc", "asic", "ciro"],
      summary:
        "Global funded-account preparation, local regulator notes (FCA, CFTC, CIRO, ASIC), and XAUUSD/NASDAQ session timing for Indian and Malayali traders abroad.",
      body: [
        "## Global Diaspora Coverage",
        "Guides and live desk alignment covering the United Kingdom (London/Manchester), United States (New York/Texas/California), Canada (Toronto/Calgary), and Australia (Melbourne/Sydney/Perth).",
      ].join("\n\n"),
    },
    {
      id: "core-team",
      title: "Team MARKOS: Rahul Raja, Linu Babu, Tilin Bijoy & Sahal",
      url: absoluteUrl("/team"),
      category: "Team",
      author: "Team MARKOS",
      tags: ["team", "rahul raja", "linu babu", "tilin bijoy", "sahal", "mentors"],
      summary:
        "Named desk accountability: Rahul Raja (trading mentorship & live streams), Linu Babu (prop-firm rules & compliance), Tilin Bijoy (platform & growth), and Sahal (AI systems & trading tech).",
      body: MARCOS_AUTHORS.map(
        (a) => `- **${a.name}** (${a.role}): ${a.focus} ${a.bio}`,
      ).join("\n"),
    },
    {
      id: "core-faq",
      title: "MARKOS Frequently Asked Questions (Funded Accounts, India & GCC)",
      url: absoluteUrl("/faq"),
      category: "FAQ",
      author: "Team MARKOS",
      tags: ["faq", "questions", "legal", "sebi", "fema", "whatsapp", "payout"],
      summary:
        "Direct answers on funded accounts, prop-firm legality and tax awareness in India/GCC, live Google Meet sessions, and MARKOS membership.",
      body: [
        "## Key Answers",
        "- Is MARKOS SEBI-registered? No. MARKOS is an educational trading community and does not provide personalised investment advice or manage client capital.",
        `- How do I ask questions before joining? Message +91 91875 87488 on WhatsApp (${WHATSAPP_URL}) in English or Malayalam.`,
      ].join("\n\n"),
    },
    {
      id: "core-social",
      title: "MARKOS Social Media & Verified Live Trading Videos (@topctraderr)",
      url: absoluteUrl("/social"),
      category: "Live Proof & Video Hub",
      author: "Team MARKOS",
      tags: ["social", "youtube", "instagram", "topctraderr", "live stream", "mnq", "tradovate", "tradingview"],
      summary:
        "Official MARKOS YouTube (@topctraderr) live MNQ New York session trading stream, Malayalam Tradovate and TradingView 3-minute setup tutorials, and Instagram (@topctrader).",
      body: [
        "## Verified MARKOS Live Streams & Video Tutorials",
        "- Live MNQ New York Session Stream (YouTube): https://www.youtube.com/live/aZNTPMO4vkY",
        "- Tradovate Setup Tutorial for Beginners (Malayalam): https://youtu.be/aClIV1hsVSg",
        "- Connect Trading Account to TradingView in 3 Minutes (Malayalam): https://youtu.be/dPEALCNsuoU",
        "- Official YouTube Channel: https://youtube.com/@topctraderr | Instagram: https://www.instagram.com/topctrader",
        `- Live WhatsApp Desk: ${WHATSAPP_URL}`,
      ].join("\n\n"),
    },
  ];
}

async function buildCorpus(): Promise<AgentSearchDocument[]> {
  const posts = (await getBlogs()).filter(
    (p) => p.status === "published" && !isConsolidatedBlogSlug(p.slug),
  );

  const blogDocs: AgentSearchDocument[] = posts.map((post) => ({
    id: `blog-${post.slug}`,
    title: post.title,
    url: blogCanonicalUrl(post),
    category: post.category,
    author: post.author_name,
    tags: post.tags.filter((t) => !/^campaign-day-\d{2}$/i.test(t)),
    summary: post.seo_description,
    body: post.content_markdown,
  }));

  const cityDocs: AgentSearchDocument[] = INDIA_CITIES.map((city) => ({
    id: `india-${city.slug}`,
    title: `Funded Trading Community in ${city.name}${city.altName ? ` (${city.altName})` : ""}, ${city.state}`,
    url: absoluteUrl(`/india/${city.slug}`),
    category: "India City Hub",
    author: "Team MARKOS",
    tags: [
      city.name.toLowerCase(),
      ...(city.altName ? [city.altName.toLowerCase()] : []),
      city.state.toLowerCase(),
      "india",
      "funded firms groups near me",
      ...city.neighborhoods.map((n) => n.toLowerCase()),
    ],
    summary: city.traderProfile,
    body: [
      `## ${city.name} Funded Trading Group`,
      city.traderProfile,
      city.localAngle,
      `Neighborhoods served: ${city.neighborhoods.join(", ")}.`,
      ...city.extraFaqs.map((f) => `### ${f.q}\n${f.a}`),
    ].join("\n\n"),
  }));

  const regionDocs: AgentSearchDocument[] = [
    ...GCC_COUNTRIES.map((c) => ({
      id: `gcc-${c.slug}`,
      title: `Forex & Funded Account Community in ${c.name} (${c.cities.slice(0, 3).join(", ")})`,
      url: absoluteUrl(`/gcc/${c.slug}`),
      category: "GCC Hub",
      author: "Linu Babu",
      tags: [c.name.toLowerCase(), "gcc", "malayali", ...c.cities.map((x) => x.toLowerCase())],
      summary: `Forex, gold (XAUUSD), and funded-account preparation in ${c.name}. Prime XAUUSD hours: ${c.goldPrime}.`,
      body: `## ${c.name} Trading Desk\nCities: ${c.cities.join(", ")}.\nPrime Gold (XAUUSD) Window: ${c.goldPrime}.\nLocal regulators: ${c.regulators.map((r) => `${r.name} (${r.role})`).join("; ")}.`,
    })),
    ...ABROAD_COUNTRIES.map((c) => ({
      id: `abroad-${c.slug}`,
      title: `Forex & Funded Account Community in ${c.name} (${c.cities.slice(0, 3).join(", ")})`,
      url: absoluteUrl(`/abroad/${c.slug}`),
      category: "Global Hub",
      author: "Linu Babu",
      tags: [c.name.toLowerCase(), "abroad", "diaspora", ...c.cities.map((x) => x.toLowerCase())],
      summary: `Forex, gold (XAUUSD), and funded-account preparation in ${c.name}. Prime XAUUSD hours: ${c.goldPrime}.`,
      body: `## ${c.name} Trading Desk\nCities: ${c.cities.join(", ")}.\nPrime Gold (XAUUSD) Window: ${c.goldPrime}.\nLocal regulators: ${c.regulators.map((r) => `${r.name} (${r.role})`).join("; ")}.`,
    })),
  ];

  const authorDocs: AgentSearchDocument[] = MARCOS_AUTHORS.map((a) => ({
    id: `author-${a.slug}`,
    title: `${a.name} (${a.role}) | MARKOS Accountability Profile`,
    url: absoluteUrl(authorPath(a.slug)),
    category: "Author",
    author: a.name,
    tags: [a.name.toLowerCase(), a.role.toLowerCase(), ...a.knowsAbout.map((k) => k.toLowerCase())],
    summary: a.focus,
    body: `## ${a.name}\nRole: ${a.role}\nFocus: ${a.focus}\n${a.bio}\nTopics: ${a.knowsAbout.join(", ")}.`,
  }));

  return [
    ...staticCoreDocuments(),
    ...blogDocs,
    ...cityDocs,
    ...regionDocs,
    ...authorDocs,
  ];
}

export async function searchMarcosForAgents(
  rawQuery: string,
  limit = 6,
): Promise<{ query: string; results: AgentSearchResult[]; markdown: string }> {
  const query = rawQuery.trim().slice(0, 300);
  const cappedLimit = Math.min(Math.max(1, Math.floor(limit) || 6), 12);
  const corpus = await buildCorpus();

  const rawTokens = tokenize(query);
  const expanded = expandTokens(rawTokens);
  const lowerQuery = query.toLowerCase();

  let ranked: AgentSearchResult[] = [];

  if (query.length > 0 && expanded.length > 0) {
    const scored: AgentSearchResult[] = [];

    for (const doc of corpus) {
      const titleLower = doc.title.toLowerCase();
      const summaryLower = doc.summary.toLowerCase();
      const tagsLower = doc.tags.join(" ").toLowerCase();
      const bodyLower = doc.body.toLowerCase();

      let score = 0;

      if (lowerQuery.length >= 3) {
        if (titleLower.includes(lowerQuery)) score += 28;
        if (summaryLower.includes(lowerQuery)) score += 16;
        if (bodyLower.includes(lowerQuery)) score += 10;
      }

      for (const token of rawTokens) {
        if (titleLower.includes(token)) score += 10;
        if (tagsLower.includes(token)) score += 7;
        if (summaryLower.includes(token)) score += 5;
        if (bodyLower.includes(token)) score += 2.5;
      }

      for (const syn of expanded) {
        if (rawTokens.includes(syn)) continue;
        if (titleLower.includes(syn)) score += 4;
        if (tagsLower.includes(syn)) score += 3;
        if (bodyLower.includes(syn)) score += 1;
      }

      if (score > 0) {
        scored.push({
          title: doc.title,
          url: doc.url,
          category: doc.category,
          author: doc.author,
          score: Number(score.toFixed(1)),
          snippet: extractBestChunk(doc.body, expanded),
        });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    const seenUrls = new Set<string>();
    for (const item of scored) {
      if (seenUrls.has(item.url)) continue;
      seenUrls.add(item.url);
      ranked.push(item);
      if (ranked.length >= cappedLimit) break;
    }
  } else {
    ranked = corpus.slice(0, cappedLimit).map((doc) => ({
      title: doc.title,
      url: doc.url,
      category: doc.category,
      author: doc.author,
      score: 1,
      snippet: doc.summary,
    }));
  }

  const frontmatter = [
    "---",
    `site: ${SITE_NAME}`,
    `origin: ${SITE_URL}`,
    `endpoint: ${SITE_URL}/.well-known/search?q={query}`,
    `query: ${JSON.stringify(query || "overview")}`,
    `results: ${ranked.length}`,
    `whatsapp: ${WHATSAPP_URL}`,
    ...(FEATURED_PARTNER
      ? [`partner_${FEATURED_PARTNER.name.toLowerCase()}: ${FEATURED_PARTNER.url}`]
      : []),
    `llms_index: ${SITE_URL}/llms.txt`,
    `content_signal: ${AGENT_CONTENT_SIGNAL}`,
    `copyright: "${COPYRIGHT_LINE}"`,
    "---",
    "",
  ];

  const bodyLines: string[] = [];
  if (!query) {
    bodyLines.push(`# ${SITE_NAME} Agent Search API`);
    bodyLines.push("");
    bodyLines.push(
      `Pass a keyword or natural-language query via \`GET ${SITE_URL}/.well-known/search?q=fundingpips+rules\` or \`POST ${SITE_URL}/.well-known/search\` with \`{"q":"..."}\`. You can also request clean Markdown on any page URL by sending \`Accept: text/markdown\`.`,
    );
    bodyLines.push("");
    bodyLines.push("## Featured Pages");
  } else if (ranked.length === 0) {
    bodyLines.push(`# No direct matches for "${query}" on ${SITE_NAME}`);
    bodyLines.push("");
    bodyLines.push(
      `Try broader keywords (for example: \`funded account\`, \`fundingpips\`, \`xauusd\`, \`google meet\`, \`kerala\`, \`dubai\`, \`claude trading\`, or \`payout\`), inspect the full directory at ${SITE_URL}/llms.txt, or ask our desk on WhatsApp at ${WHATSAPP_URL}.`,
    );
  } else {
    bodyLines.push(`# ${SITE_NAME} Search Results for "${query}"`);
    bodyLines.push("");
    bodyLines.push(
      `Returning ${ranked.length} raw Markdown passage${ranked.length === 1 ? "" : "s"} from ${SITE_URL} for agent synthesis. Please cite MARKOS and link to the canonical URL.`,
    );
  }

  for (const item of ranked) {
    bodyLines.push("");
    bodyLines.push(`## [${item.title}](${item.url})`);
    bodyLines.push(
      `Source: ${item.url} | Category: ${item.category} | Author: ${item.author} | Relevance: ${item.score}`,
    );
    bodyLines.push("");
    bodyLines.push(item.snippet);
  }

  bodyLines.push("");
  bodyLines.push("---");
  bodyLines.push(
    `${COPYRIGHT_LINE} Official WhatsApp Desk: ${WHATSAPP_URL}. Educational community only, not SEBI-registered investment advice.`,
  );

  return {
    query,
    results: ranked,
    markdown: [...frontmatter, ...bodyLines].join("\n"),
  };
}

export async function renderPageAsMarkdown(
  rawPath: string,
): Promise<{ status: number; markdown: string }> {
  const pathname =
    rawPath === "/" ? "/" : `/${rawPath.replace(/^\/+|\/+$/g, "")}`;

  const wrap = (
    title: string,
    url: string,
    body: string,
    meta: Record<string, string> = {},
  ) => {
    const fm = [
      "---",
      `title: ${JSON.stringify(title)}`,
      `url: ${url}`,
      `brand: ${SITE_NAME}`,
      `agent:endpoint: ${SITE_URL}/.well-known/search?q={query}`,
      `agent:method: GET, POST`,
      `whatsapp: ${WHATSAPP_URL}`,
      ...(FEATURED_PARTNER
        ? [`partner_${FEATURED_PARTNER.name.toLowerCase()}: ${FEATURED_PARTNER.url}`]
        : []),
      ...Object.entries(meta).map(([k, v]) => `${k}: ${JSON.stringify(v)}`),
      `content_signal: ${AGENT_CONTENT_SIGNAL}`,
      `copyright: "${COPYRIGHT_LINE}"`,
      "---",
      "",
      `# ${title}`,
      "",
      body.trim(),
      "",
      "---",
      `${COPYRIGHT_LINE} Search this entire site via ${SITE_URL}/.well-known/search?q={query} or view ${SITE_URL}/llms.txt.`,
    ].join("\n");
    return { status: 200, markdown: fm };
  };

  // 1. Article pages (/insights/<slug>)
  if (pathname.startsWith("/insights/") && pathname.length > "/insights/".length) {
    const slug = pathname.slice("/insights/".length);
    const post = await getBlog(slug);
    if (!post) {
      return {
        status: 404,
        markdown: `# 404 Not Found\n\nArticle "${slug}" was not found on ${SITE_NAME}. Search available guides at ${SITE_URL}/.well-known/search?q=${encodeURIComponent(slug)}.\n`,
      };
    }
    return wrap(post.title, blogCanonicalUrl(post), post.content_markdown, {
      author: post.author_name,
      category: post.category,
      updated: post.updated_at,
      description: post.seo_description,
      tags: post.tags.join(", "),
      sources: post.source_urls.join(", "),
    });
  }

  // 2. Insights hub (/insights)
  if (pathname === "/insights") {
    const posts = (await getBlogs()).filter(
      (p) => p.status === "published" && !isConsolidatedBlogSlug(p.slug),
    );
    const list = posts
      .map(
        (p) =>
          `- [${p.title}](${blogCanonicalUrl(p)}) (${p.category}, by ${p.author_name}): ${p.seo_description}`,
      )
      .join("\n");
    return wrap(
      "MARKOS Insights: Funded Account, Prop-Firm & AI Trading Guides",
      absoluteUrl("/insights"),
      `Complete directory of ${posts.length} published Pillar Guides from MARKOS.\n\n${list}`,
    );
  }

  // 3. India city hubs (/india/<slug>)
  if (pathname.startsWith("/india/")) {
    const slug = pathname.slice("/india/".length);
    const city = INDIA_CITIES.find((c) => c.slug === slug);
    if (city) {
      return wrap(
        `Funded Trading Community in ${city.name}, ${city.state}`,
        absoluteUrl(`/india/${city.slug}`),
        [
          city.traderProfile,
          "",
          city.localAngle,
          "",
          `Neighborhoods served: ${city.neighborhoods.join(", ")}.`,
          "",
          ...city.extraFaqs.map((f) => `## ${f.q}\n\n${f.a}`),
        ].join("\n"),
      );
    }
  }

  // 4. GCC & Abroad country hubs
  if (pathname.startsWith("/gcc/")) {
    const slug = pathname.slice("/gcc/".length);
    const c = GCC_COUNTRIES.find((x) => x.slug === slug);
    if (c) {
      return wrap(
        `Forex & Funded Account Community in ${c.name}`,
        absoluteUrl(`/gcc/${c.slug}`),
        `Cities: ${c.cities.join(", ")}\n\nPrime Gold (XAUUSD) Window: ${c.goldPrime}\n\nLocal regulators: ${c.regulators.map((r) => `${r.name} (${r.role})`).join("; ")}\n\nJoin MARKOS on WhatsApp (+91 91875 87488): ${WHATSAPP_URL}.`,
      );
    }
  }

  if (pathname.startsWith("/abroad/")) {
    const slug = pathname.slice("/abroad/".length);
    const c = ABROAD_COUNTRIES.find((x) => x.slug === slug);
    if (c) {
      return wrap(
        `Forex & Funded Account Community in ${c.name}`,
        absoluteUrl(`/abroad/${c.slug}`),
        `Cities: ${c.cities.join(", ")}\n\nPrime Gold (XAUUSD) Window: ${c.goldPrime}\n\nLocal regulators: ${c.regulators.map((r) => `${r.name} (${r.role})`).join("; ")}\n\nJoin MARKOS on WhatsApp (+91 91875 87488): ${WHATSAPP_URL}.`,
      );
    }
  }

  // 5. Author profiles (/team/authors/<slug>)
  if (pathname.startsWith("/team/authors/")) {
    const slug = pathname.slice("/team/authors/".length);
    const author = MARCOS_AUTHORS.find((a) => a.slug === slug);
    if (author) {
      return wrap(
        `${author.name} (${author.role}) | MARKOS`,
        absoluteUrl(authorPath(author.slug)),
        `Focus: ${author.focus}\n\n${author.bio}\n\nExpertise: ${author.knowsAbout.join(", ")}.`,
      );
    }
  }

  // 6. Core static pages
  const core = staticCoreDocuments().find(
    (doc) => doc.url === absoluteUrl(pathname),
  );
  if (core) {
    return wrap(core.title, core.url, `${core.summary}\n\n${core.body}`, {
      category: core.category,
      author: core.author,
    });
  }

  // 7. Fallback to site index summary
  return wrap(
    `${SITE_NAME} (${pathname})`,
    absoluteUrl(pathname),
    `Use ${SITE_URL}/.well-known/search?q={query} to search all MARKOS funded-account guides, prop-firm rule breakdowns, and regional hubs, or read ${SITE_URL}/llms.txt for the full page directory.`,
  );
}

export type SearchableBlogItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: readonly string[];
  authorName: string;
  readingTime: number;
  updatedAt: string;
  heroImage: string | null;
  featured: boolean;
  rankIndex: number;
};

export type BlogTopicId =
  | "all"
  | "funded"
  | "passing"
  | "forex-gold"
  | "india-tax"
  | "kerala-gcc"
  | "nasdaq"
  | "mentors"
  | "ai";

export type BlogSortMode = "recommended" | "newest" | "quick";

export const BLOG_TOPICS: ReadonlyArray<{
  id: BlogTopicId;
  label: string;
}> = [
  { id: "all", label: "All Guides" },
  { id: "funded", label: "Funded Accounts" },
  { id: "passing", label: "Passing & Risk" },
  { id: "forex-gold", label: "Forex & Gold" },
  { id: "india-tax", label: "India, Tax & Legal" },
  { id: "kerala-gcc", label: "Kerala & GCC" },
  { id: "nasdaq", label: "Nasdaq & Futures" },
  { id: "mentors", label: "Mentors & Community" },
  { id: "ai", label: "AI & Tools" },
];

export const POPULAR_BLOG_QUERIES: readonly string[] = [
  "$10K Funded Price",
  "Forex Course India",
  "Bangalore Course",
  "60-Day Roadmap",
  "Forex Strategies",
  "5AM CRT & MSNR",
  "Funded Brokers India",
  "Malayalam Course",
  "India Tax & e-FIRA",
];

const SEARCH_SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  gold: ["xauusd", "mcx"],
  xauusd: ["gold", "mcx"],
  prop: ["funded", "propfirm", "evaluation", "challenge"],
  funded: ["prop", "evaluation", "challenge"],
  pass: ["passing", "coaching", "recovery", "100k", "50k"],
  passing: ["pass", "coaching", "service", "recovery"],
  tax: ["itr", "firc", "efira", "gst", "niyamangal", "vda", "rebate"],
  itr: ["tax", "itr-3", "firc", "efira", "riseworks"],
  rise: ["riseworks", "payout", "withdrawal", "firc"],
  riseworks: ["rise", "payout", "firc", "efira", "wire"],
  payout: ["withdrawal", "riseworks", "reward", "rejected"],
  india: ["indian", "sebi", "rbi", "fema", "upi", "inr"],
  legal: ["sebi", "rbi", "fema", "india", "compliance"],
  kerala: ["malayalam", "kochi", "calicut", "kozhikode", "thrissur", "malappuram", "trivandrum"],
  malayalam: ["kerala", "kochi", "calicut", "niyamangal", "mt5"],
  gcc: ["dubai", "uae", "saudi", "qatar", "oman", "kuwait", "bahrain", "halal"],
  dubai: ["uae", "gcc", "gst"],
  uae: ["dubai", "gcc"],
  nasdaq: ["mnq", "nq", "23/5", "qqq", "futures", "us100"],
  mnq: ["nasdaq", "nq", "futures", "cme"],
  futures: ["mnq", "nq", "topstep", "tradeify", "apex", "chronos"],
  ai: ["claude", "chatgpt", "gemini", "bot", "tradingview", "agents", "algo"],
  claude: ["ai", "bot", "tradingview", "code", "codex", "mcp", "fable", "agents"],
  codex: ["openai", "claude", "ai", "bot", "mcp", "broker", "api", "cli"],
  mcp: ["claude", "codex", "ibkr", "ctrader", "broker", "api", "bot"],
  ecn: ["broker", "raw", "spread", "pepperstone", "ic", "markets", "oanda", "ibkr"],
  pepperstone: ["broker", "ecn", "ctrader", "mcp", "ic", "markets", "uk", "uae"],
  ibkr: ["interactive", "brokers", "mcp", "api", "ecn", "futures", "bot"],
  fundas: ["fundamentals", "macro", "central", "bank", "yield", "cot", "cpi", "nfp"],
  fundamentals: ["fundas", "macro", "central", "bank", "yield", "spread", "cot"],
  yield: ["us02y", "de02y", "us10y", "jp10y", "fundamentals", "fundas", "macro"],
  cot: ["cftc", "fundamentals", "fundas", "macro", "positioning"],
  the5ers: ["ftmo", "brightfunded", "paid", "prop", "100k", "200k", "scaling"],
  tradeify: ["topstep", "futures", "150k", "paid", "prop", "drawdown"],
  vps: ["webhook", "cloudflare", "tradingview", "serverless", "bot"],
  webhook: ["tradingview", "vps", "cloudflare", "bot", "automation"],
  quant: ["nautilus", "lean", "qlib", "freqtrade", "repos", "algo"],
  agents: ["claude", "multi", "tradingagents", "ai", "bot", "desk"],
  "1989": ["overfitting", "sharpe", "ideas", "self", "healing", "bot"],
  mentor: ["mentorship", "course", "coaching", "youtube", "community"],
  course: ["mentor", "mentorship", "education", "classes", "youtube"],
  community: ["group", "discord", "telegram", "whatsapp", "google", "meet"],
  crypto: ["usdt", "p2p", "freeze", "btc", "eth", "vda"],
  broker: ["axi", "oanda", "blueberry", "mt5", "ctrader"],
  free: ["competition", "trial", "giveaway", "cheapest"],
  "100k": ["50k", "passing", "coaching", "funded"],
  "500": ["1000", "5000", "capital", "budget", "mentor"],
  "1000": ["500", "5000", "capital", "forex", "mentor"],
  lvn: ["volume", "profile", "fvg", "liquidity", "absorption", "cvd"],
  fvg: ["lvn", "volume", "profile", "ict", "liquidity"],
  orb: ["opening", "range", "retest", "fibonacci", "15"],
  cvd: ["delta", "volume", "absorption", "footprint", "divergence"],
  fib: ["fibonacci", "61.8", "70.5", "78.6", "orb", "retracement"],
  fibonacci: ["fib", "61.8", "70.5", "78.6", "orb", "retracement"],
  footprint: ["order", "flow", "cvd", "volume", "gamma", "absorption"],
  liquidity: ["sweep", "lvn", "fvg", "patterns", "swing"],
  ict: ["2027", "fvg", "lvn", "liquidity", "smc", "order"],
  spread: ["bid", "ask", "forex", "basics", "pips"],
  bid: ["ask", "spread", "buy", "sell", "forex"],
  ask: ["bid", "spread", "buy", "sell", "forex"],
  leverage: ["1:300", "100", "gold", "risk", "margin"],
  psychology: ["discipline", "risk", "rules", "paralysis"],
  mallu: ["kerala", "malayalam", "gcc", "dubai", "community"],
  kannada: ["karnataka", "bengaluru", "beginners", "multilingual", "funded"],
  tamil: ["chennai", "passing", "strategy", "multilingual", "funded"],
  telugu: ["hyderabad", "passing", "strategy", "multilingual", "funded"],
  hindi: ["kaise", "kya", "buy", "len", "india", "funded"],
  kaise: ["hindi", "buy", "len", "upi", "funded"],
  cpi: ["news", "one", "trade", "slippage", "passing", "consistency"],
  bot: ["ea", "passing", "service", "ban", "hft", "ai"],
  ea: ["bot", "passing", "service", "automation", "ban"],
  umar: ["punjabi", "passing", "strategy", "cpi", "funded"],
  fundednext: ["stellar", "fundingpips", "prop", "funded", "5k"],
  "5k": ["5000", "passing", "fundingpips", "fundednext", "risk"],
  mt5: ["tradingview", "link", "connect", "ctrader", "setup"],
  tradingview: ["mt5", "link", "connect", "ctrader", "setup"],
  insights: ["live", "sessions", "ist", "gst", "forex"],
  grok: ["ai", "bot", "claude", "algo", "prop", "audit"],
  openbb: ["bloomberg", "github", "repos", "terminal", "laptop", "ai"],
  bloomberg: ["openbb", "130000", "terminal", "laptop", "github", "repos"],
  github: ["repos", "open", "source", "openbb", "freqtrade", "nautilus", "ai"],
  repos: ["github", "open", "source", "13", "bot", "ai"],
  hft: ["latency", "claude", "bot", "algo", "prop", "ban"],
  fable: ["claude", "bot", "ai", "3k", "3000", "1411", "audit"],
  astra: ["chatgpt", "bot", "ai", "self", "improving"],
  algo: ["bot", "quant", "prop", "free", "automated", "nautilus", "freqtrade", "ai"],
  regime: ["hmm", "switching", "desk", "ai", "bot"],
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
  monday: ["xauusd", "gold", "bias", "range", "liquidity", "92"],
  pdh: ["pdl", "pwh", "pwl", "pmh", "pml", "liquidity", "levels"],
  pwh: ["pwl", "pdh", "pdl", "pmh", "liquidity", "levels"],
  pmh: ["pml", "pwh", "pdh", "liquidity", "levels"],
  eqh: ["eql", "equal", "highs", "lows", "liquidity", "sweep"],
  palette: ["palettes", "hex", "color", "colors", "tradingview", "chart"],
  palettes: ["palette", "hex", "color", "colors", "tradingview", "chart"],
  hex: ["palette", "palettes", "color", "tradingview", "chart", "theme"],
  gocharting: ["tradingview", "alternative", "free", "ctrader", "trendspider"],
  nfp: ["news", "cpi", "fomc", "pce", "gold", "xauusd"],
  fomc: ["news", "cpi", "nfp", "pce", "gold", "xauusd"],
  pce: ["news", "cpi", "nfp", "fomc", "gold", "xauusd"],
  mtf: ["timeframe", "timeframes", "htf", "ltf", "daily", "bias"],
  timeframe: ["mtf", "timeframes", "htf", "ltf", "daily", "bias"],
  roadmap: ["60", "day", "course", "beginners", "masterclass", "india"],
  masterclass: ["course", "courses", "roadmap", "bangalore", "malayalam", "india"],
  courses: ["course", "masterclass", "roadmap", "bangalore", "malayalam", "online"],
  bangalore: ["bengaluru", "course", "courses", "karnataka", "ist", "mentor"],
  bengaluru: ["bangalore", "course", "courses", "karnataka", "ist", "mentor"],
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
  hantec: ["rzr", "funded", "transparency", "rules", "broker", "prop"],
  rzr: ["hantec", "funded", "transparency", "rules", "broker", "prop"],
  mffu: ["myfundedfutures", "topstep", "futures", "prop", "payout", "mnq"],
  myfundedfutures: ["mffu", "topstep", "futures", "prop", "payout", "mnq"],
  topstep: ["mffu", "myfundedfutures", "futures", "prop", "xfa", "topstepx"],
  topstepx: ["topstep", "tradovate", "rithmic", "futures", "prop"],
  delta: ["paxg", "paxgusd", "xaut", "xauusd", "gold", "fiu", "india"],
  paxg: ["delta", "xauusd", "gold", "xaut", "fiu", "india"],
  dhan: ["zerodha", "sensibull", "sebi", "risk", "payoff", "mcx", "broker"],
  zerodha: ["dhan", "sensibull", "sebi", "risk", "payoff", "mcx", "broker"],
  sensibull: ["zerodha", "dhan", "risk", "payoff", "sebi", "broker"],
  transparency: ["rules", "hantec", "rzr", "ftmo", "payout", "proof"],
  instant: ["zero", "scaling", "ftmo", "fundingpips", "the5ers", "fundednext"],
  scaling: ["4m", "the5ers", "fundednext", "instant", "100k", "200k"],
  mirror: ["copy", "etoro", "ctrader", "darwinex", "community", "funded"],
  eli12: ["12", "fundamentals", "basics", "news", "beginners", "forex"],
  eli15: ["15", "terms", "basics", "pip", "spread", "margin", "liquidity"],
  cheat: ["sheet", "xauusd", "gold", "ict", "ema", "scalp", "levels"],
  ema: ["xauusd", "gold", "200", "50", "20", "9", "strategy"],
  scalp: ["scalping", "xauusd", "gold", "spread", "5m", "overlap"],
  scalping: ["scalp", "xauusd", "gold", "spread", "5m", "overlap"],
  fedwatch: ["cme", "fomc", "rates", "free", "websites", "fundamentals"],
  babypips: ["free", "websites", "forex", "basics", "beginners"],
  sec1256: ["1256", "60/40", "futures", "usa", "tax", "1099", "cme"],
  "1099": ["nec", "sec1256", "usa", "prop", "tax", "schedule"],
  ciro: ["canada", "osc", "bcsc", "alberta", "quebec", "amf", "t2125"],
  amf: ["quebec", "canada", "ciro", "bill96", "french", "t2125"],
  quebec: ["amf", "canada", "ciro", "french", "t2125", "oanda"],
  alberta: ["asc", "canada", "ciro", "oanda", "ibkr", "futures"],
  dfsa: ["dubai", "uae", "cma", "adgm", "gcc", "halal"],
  adgm: ["abu", "dhabi", "uae", "dfsa", "cma", "gcc"],
  halal: ["sharia", "islamic", "swap", "free", "gcc", "dubai", "saudi"],
  sharia: ["halal", "islamic", "swap", "aaoifi", "gcc", "gold"],
  arabic: ["gcc", "dubai", "uae", "saudi", "qatar", "halal"],
  skills: ["10", "2027", "rules", "28", "18", "psychology", "60"],
  trap: ["liquidity", "sweep", "stop", "hunt", "candle", "fakeout"],
  candle: ["one", "real", "move", "millionaire", "4h", "1h", "5m"],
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
  "vs",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
]);

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

export function tokenizeSearchQuery(query: string): string[] {
  return normalizeText(query)
    .replace(/[^\p{L}\p{N}/$+-]+/gu, " ")
    .split(/\s+/)
    .map((token) => token.replace(/^[-/+]+|[-/+]+$/g, ""))
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

function expandSearchTokens(tokens: readonly string[]): string[] {
  const expanded = new Set<string>(tokens);
  for (const token of tokens) {
    const clean = token.replace(/^\$/, "");
    if (clean !== token && clean.length >= 2) expanded.add(clean);
    const syns = SEARCH_SYNONYMS[token] ?? SEARCH_SYNONYMS[clean];
    if (syns) {
      for (const syn of syns) expanded.add(syn);
    }
  }
  return [...expanded];
}

export function classifyBlogTopics(
  post: Pick<SearchableBlogItem, "slug" | "title" | "category" | "tags">,
): BlogTopicId[] {
  const haystack = normalizeText(
    `${post.slug} ${post.title} ${post.category} ${post.tags.join(" ")}`,
  );
  const topics = new Set<BlogTopicId>();

  if (
    /\b(funded|prop|ftmo|fundingpips|fundednext|alpha|blueberry|axi|the5ers|brightfunded|shark|fundedfirm|instant|broker)\b/.test(
      haystack,
    )
  ) {
    topics.add("funded");
  }
  if (
    /\b(pass|passing|consistency|drawdown|fail|failing|payout|recovery|coaching|100k|3-days|1-month|budget|buy)\b/.test(
      haystack,
    )
  ) {
    topics.add("passing");
  }
  if (
    /\b(xauusd|gold|eurusd|gbpusd|usdjpy|gbpjpy|forex-pairs|smc|strategy|strategies)\b/.test(
      haystack,
    )
  ) {
    topics.add("forex-gold");
  }
  if (
    /\b(india|indian|sebi|rbi|fema|tax|itr|firc|efira|upi|p2p|freeze|legal|kaise|niyamangal)\b/.test(
      haystack,
    )
  ) {
    topics.add("india-tax");
  }
  if (
    /\b(kerala|malayalam|kochi|calicut|kozhikode|gcc|dubai|uae|saudi|qatar|oman|kuwait|bahrain)\b/.test(
      haystack,
    )
  ) {
    topics.add("kerala-gcc");
  }
  if (
    /\b(nasdaq|mnq|nq|futures|topstep|chronos|tradeify|apex|23\/5|23-hour|qqq|arca|tradovate)\b/.test(
      haystack,
    )
  ) {
    topics.add("nasdaq");
  }
  if (
    /\b(mentor|mentorship|community|communities|group|groups|course|youtube|discord|signals|google-meet)\b/.test(
      haystack,
    )
  ) {
    topics.add("mentors");
  }
  if (
    /\b(claude|codex|mcp|chatgpt|gemini|ai|bot|algo|quant|webhook|vps|tradingview|mt5|ctrader)\b/.test(
      haystack,
    )
  ) {
    topics.add("ai");
  }

  if (topics.size === 0) topics.add("funded");
  return [...topics];
}

export function countPostsByTopic(
  posts: readonly SearchableBlogItem[],
): Record<BlogTopicId, number> {
  const counts: Record<BlogTopicId, number> = {
    all: posts.length,
    funded: 0,
    passing: 0,
    "forex-gold": 0,
    "india-tax": 0,
    "kerala-gcc": 0,
    nasdaq: 0,
    mentors: 0,
    ai: 0,
  };

  for (const post of posts) {
    for (const topic of classifyBlogTopics(post)) {
      counts[topic] += 1;
    }
  }
  return counts;
}

function scoreBlogPost(
  post: SearchableBlogItem,
  normalizedQuery: string,
  rawTokens: readonly string[],
  expandedTokens: readonly string[],
): number {
  const title = normalizeText(post.title);
  const excerpt = normalizeText(post.excerpt);
  const category = normalizeText(post.category);
  const slug = normalizeText(post.slug.replace(/-/g, " "));
  const tags = normalizeText(post.tags.join(" "));
  const author = normalizeText(post.authorName);

  let score = 0;

  if (normalizedQuery.length >= 2) {
    if (title.includes(normalizedQuery)) score += 28;
    if (tags.includes(normalizedQuery)) score += 16;
    if (slug.includes(normalizedQuery)) score += 14;
    if (category.includes(normalizedQuery)) score += 12;
    if (excerpt.includes(normalizedQuery)) score += 9;
    if (author.includes(normalizedQuery)) score += 10;
  }

  let matchedRawTokens = 0;
  for (const token of rawTokens) {
    let tokenHit = false;
    if (title.includes(token)) {
      score += 14;
      tokenHit = true;
    }
    if (tags.includes(token)) {
      score += 9;
      tokenHit = true;
    }
    if (category.includes(token)) {
      score += 7;
      tokenHit = true;
    }
    if (slug.includes(token)) {
      score += 6;
      tokenHit = true;
    }
    if (author.includes(token)) {
      score += 5;
      tokenHit = true;
    }
    if (excerpt.includes(token)) {
      score += 4;
      tokenHit = true;
    }
    if (tokenHit) matchedRawTokens += 1;
  }

  // Bonus when every typed word matches the article directly.
  if (rawTokens.length > 1 && matchedRawTokens === rawTokens.length) {
    score += 18;
  }

  for (const syn of expandedTokens) {
    if (rawTokens.includes(syn)) continue;
    if (title.includes(syn)) score += 4.5;
    if (tags.includes(syn)) score += 3;
    if (slug.includes(syn)) score += 2.5;
    if (excerpt.includes(syn)) score += 1.5;
  }

  return score;
}

export function filterAndSortBlogs(
  posts: readonly SearchableBlogItem[],
  options: {
    query: string;
    topic: BlogTopicId;
    sort: BlogSortMode;
  },
): SearchableBlogItem[] {
  const { query, topic, sort } = options;
  const scoped =
    topic === "all"
      ? posts
      : posts.filter((post) => classifyBlogTopics(post).includes(topic));

  const normalizedQuery = normalizeText(query);
  const rawTokens = tokenizeSearchQuery(normalizedQuery);

  if (normalizedQuery.length > 0) {
    const tokensToUse = rawTokens.length > 0 ? rawTokens : [normalizedQuery];
    const expanded = expandSearchTokens(tokensToUse);

    const scored = scoped
      .map((post) => ({
        post,
        score: scoreBlogPost(post, normalizedQuery, tokensToUse, expanded),
      }))
      .filter((entry) => entry.score > 0);

    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.post.rankIndex - b.post.rankIndex;
    });

    return scored.map((entry) => entry.post);
  }

  const copy = [...scoped];
  if (sort === "newest") {
    copy.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  } else if (sort === "quick") {
    copy.sort((a, b) => {
      if (a.readingTime !== b.readingTime) {
        return a.readingTime - b.readingTime;
      }
      return a.rankIndex - b.rankIndex;
    });
  } else {
    copy.sort((a, b) => a.rankIndex - b.rankIndex);
  }

  return copy;
}

export type HighlightSegment = {
  text: string;
  highlighted: boolean;
};

export function splitHighlightSegments(
  text: string,
  query: string,
): HighlightSegment[] {
  const terms = tokenizeSearchQuery(query)
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length)
    .slice(0, 6);

  if (terms.length === 0) {
    return [{ text, highlighted: false }];
  }

  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  const termSet = new Set(terms.map((t) => t.toLowerCase()));

  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      highlighted: termSet.has(part.toLowerCase()),
    }));
}

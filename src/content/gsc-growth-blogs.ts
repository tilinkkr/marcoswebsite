import type { BlogPost } from "@/lib/blogs";

const NOW = "2026-11-28T09:00:00.000Z";
const PARTNER_LINK =
  "https://affiliates.brightfunded.com/click?campaign_id=3&ref_id=103";

function waLink(text: string): string {
  return `https://wa.me/919187587488?text=${encodeURIComponent(text)}`;
}

function makeGscPost(
  input: Omit<
    BlogPost,
    | "id"
    | "hero_image"
    | "author_proof_url"
    | "publication_mode"
    | "automated_reviewed_at"
    | "automated_review_report"
    | "status"
    | "created_at"
    | "canonical_url"
    | "og_image"
    | "reviewer_name"
    | "reviewer_qualification"
    | "reviewer_proof_url"
    | "methodology"
    | "limitations"
    | "conflicts_disclosure"
    | "editorial_verified"
    | "requires_regulatory_review"
  > & {
    id: string;
    hero_image: string;
    requires_regulatory_review?: boolean;
  },
): BlogPost {
  return {
    ...input,
    author_proof_url: null,
    publication_mode: "human",
    automated_reviewed_at: null,
    automated_review_report: {},
    status: "published",
    created_at: input.published_at ?? NOW,
    canonical_url: null,
    og_image: input.hero_image,
    reviewer_name: "Rahul Raja",
    reviewer_qualification:
      "COO & Lead Trader at MARKOS with 10+ years of live XAUUSD, forex and futures desk experience; educational review only (not SEBI, RBI, DFSA, FCA, or CFTC registered).",
    reviewer_proof_url: null,
    methodology:
      "Audited against official RBI FEMA FAQs, SEBI circular rules, MCX/NSE contract specifications, live prop-firm rulebooks (FTMO, FundingPips, BrightFunded, Alpha Capital, Chronos Funding, Topstep, FundedNext, Goat Funded Trader, Blueberry Funded), and real Indian & GCC desk risk math.",
    limitations:
      "Regulatory lists, broker offerings, prop-firm country restrictions, payout caps, and activation fees change regularly. Always confirm current official terms directly and consult a qualified Chartered Accountant before funding any account.",
    conflicts_disclosure:
      "MARKOS is a paid trading education community and may earn a partner commission on clearly marked affiliate links (such as BrightFunded) at zero extra cost to you. Nothing in this guide is investment, legal, or tax advice.",
    editorial_verified: true,
    requires_regulatory_review: input.requires_regulatory_review ?? true,
  };
}

export const GSC_GROWTH_POSTS: readonly BlogPost[] = [
  // =========================================================================
  // 1. HOW TO TRADE XAUUSD (GOLD) LEGALLY IN INDIA [2026] + SEBI FOREX APPS
  // =========================================================================
  makeGscPost({
    id: "curated-how-to-trade-xauusd-gold-legally-india-2026",
    slug: "how-to-trade-xauusd-gold-legally-in-india-2026-sebi-apps-prop-firms",
    hero_image:
      "/images/insights/how-to-trade-xauusd-gold-legally-india-sebi-2026.jpg",
    title:
      "How to Trade XAUUSD (Gold) Legally in India [2026]: SEBI-Registered Apps, FEMA Rules, Prop Firms & Course",
    excerpt:
      "Direct 2026 answer on how to trade XAUUSD (Gold) legally from India: SEBI-registered MCX Gold & INR forex apps vs RBI Alert List offshore brokers, how simulated prop firms fit, Indian stock market funded accounts, and how to learn XAUUSD cleanly.",
    seo_title: "How to Trade XAUUSD Legally in India [2026]: SEBI & FEMA",
    seo_description:
      "How to trade XAUUSD (Gold) legally in India in 2026: SEBI-registered MCX & forex apps, RBI FEMA rules, offshore broker risks, and simulated prop firms.",
    author_name: "Linu Babu",
    author_slug: "linu-babu",
    category: "XAUUSD & INDIA LEGAL",
    featured: true,
    reading_time: 10,
    published_at: NOW,
    updated_at: NOW,
    last_reviewed_at: NOW,
    tags: [
      "XAUUSD India Legal",
      "SEBI Forex Apps",
      "RBI FEMA Rules",
      "MCX Gold Trading",
      "Indian Stock Funded Account",
    ],
    source_urls: [
      "https://www.rbi.org.in/commonman/English/Scripts/FAQs.aspx",
      "https://www.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4235",
      "https://www.sebi.gov.in/",
      "https://www.mcxindia.com/",
    ],
    content_markdown: `## Direct Answer: How to Trade XAUUSD (Gold) Legally in India in 2026

**Short answer:** For Indian residents, **direct retail spot XAUUSD CFD trading with unregulated offshore forex apps is not authorised under RBI FEMA rules**, and remitting INR through personal bank cards or unauthorized UPI agents to offshore margin brokers can trigger bank freezes or FEMA notices. The **100% legal, SEBI-regulated way** to trade gold price action from India is **MCX Gold Futures and Options (Gold, Gold Mini, Gold Guinea, Gold Petal)** or **Gold ETFs** through a SEBI-registered Indian broker (such as Zerodha, Dhan, Angel One, Upstox, or ICICI Direct). Separately, many Indian traders study **global XAUUSD charts on TradingView** and participate in **simulated proprietary trading evaluations** (which are educational skill evaluations, not SEBI-regulated brokers) after checking live country eligibility and consulting a Chartered Accountant on FEMA and income tax reporting.

> **Need a free 2-minute check before depositing ₹1?** [Message MARKOS on WhatsApp (+91 91875 87488)](${waLink("Hi MARKOS, I want to know the safest legal way to trade XAUUSD / Gold from India and learn about your daily Google Meet desk.")}) in English or Malayalam. We explain the rules honestly with zero broker spam.

---

## 1. Best Forex & Gold Apps in India (SEBI-Registered vs Unauthorised)

Thousands of Indian traders search for **"best forex apps India SEBI-registered"** and accidentally download offshore CFD apps that sit directly on the **RBI Alert List**. Always separate SEBI-registered Indian exchange apps from unauthorised offshore apps:

| Route | Regulator | Instruments Permitted for Indian Residents | Legal Status in India (2026) | Typical Use Case |
|---|---|---|---|---|
| **SEBI-Registered Indian Brokers** (Zerodha Kite, Dhan, Angel One, Upstox, Kotak Neo) | **SEBI** (NSE / BSE / MCX) | MCX Gold / GoldM / Silver futures & options; permitted NSE/BSE INR currency pairs (subject to underlying exposure rules) | **100% Legal & Regulated** | Cleanest domestic way to trade Gold & INR moves legally |
| **Offshore Retail CFD Apps** (unauthorised margin brokers) | Offshore only (**Not SEBI / Not RBI**) | Spot XAUUSD, EURUSD, GBPJPY margin CFDs | **Unauthorised under FEMA**; many appear on the **RBI Alert List** | High risk of UPI freeze, withdrawal blocks & FEMA compliance issues |
| **Simulated Prop-Firm Evaluations** (BrightFunded, FundingPips, FTMO where eligible) | Private evaluation firm (**Not SEBI**) | Simulated XAUUSD, Forex & Index accounts with written drawdown rules | Grey / non-SEBI educational evaluation; check live India residency terms + consult a CA | Studying global XAUUSD structure without risking large personal capital |

### Why RBI's 2024 to 2026 Forex Regulations Matter
Under India's **Foreign Exchange Management Act (FEMA)** and RBI's updated electronic trading platform guidelines:
1. Indian residents cannot remit foreign exchange abroad for leveraged retail margin trading under LRS.
2. Using third-party local UPI "deposit agents" to fund offshore brokers exposes your bank account to cyber-fraud lien freezes (Layer 2 / Layer 3 bank account blocks are now common across Kerala, Bengaluru, Mumbai, and Delhi NCR).
3. If you want to **buy XAUUSD or trade gold movements cleanly in India**, compare **MCX Gold Mini (GoldM)** inside a SEBI-registered app against **simulated prop-firm skill evaluations** (never unregulated offshore personal deposit brokers).

---

## 2. How to Trade Gold (XAUUSD) Step by Step Without Blowing Up

Whether you map spot **XAUUSD on TradingView** to execute **MCX GoldM** or trade a simulated funded evaluation, gold is faster and more volatile than EURUSD. Here is the exact 4-step workflow our mentors teach on the weekday MARKOS Google Meet desk:

1. **Mark the Session Windows in IST**:
   - Asian range forms overnight until **1:30 PM IST**.
   - **London Open (1:30 PM IST)** sweeps Asian highs or lows.
   - **New York / Gold Prime Overlap (6:30 PM to 9:30 PM IST)** delivers the cleanest directional move after US CPI, NFP, or Fed news settles.
2. **Use Fixed 0.25% to 0.50% Risk Per Trade**:
   - Gold routinely spikes 80 to 150 pips ($8 to $15) during US data releases. Never size XAUUSD with the same lot size you use on EURUSD.
3. **Avoid Trading 5 Minutes Before and After Red-Folder US News**:
   - Both MCX spreads and prop-firm execution rules punish news-candle gamblers. Wait for the first 15-minute candle close after US data.
4. **Journal Every Entry With a Pre-Defined Stop Loss**:
   - On the MARKOS desk, no setup is valid until invalidation (stop loss) is written down before clicking buy or sell.

---

## 3. Is There a Funded Account for the Indian Stock Market (NSE / Nifty / Bank Nifty)?

A fast-growing search in India is **"funded account for Indian stock market"** or **"SEBI-registered funded account in India"**. Here is the plain truth:
- **There is currently NO SEBI-registered retail prop-firm evaluation offering Nifty, Bank Nifty, or Indian equity funded accounts to the general public** the way offshore CFD firms operate.
- Legitimate Indian proprietary trading desks (NSE/BSE trading members) hire in-house salaried or profit-sharing desk traders under exchange-compliant dealer terminals (NISM Series VIII certification required) rather than selling online $50 challenges.
- Be extremely cautious of Instagram or Telegram pages claiming to sell **"SEBI-registered funded accounts"** for ₹2,999: SEBI does not license online challenge-fee funded-account websites.

---

## 4. Want a Genuine XAUUSD & Funded-Account Course in India / Kerala?

Instead of paying ₹30,000 for pre-recorded YouTube basics or joining spam Telegram signal rooms, MARKOS runs a transparent weekday **live Google Meet desk** for traders across **Kerala (Kochi, Trivandrum, Kozhikode), Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, and the GCC (Dubai, Riyadh, Doha)**:

- **Ask free on WhatsApp first (+91 91875 87488)**: [Message MARKOS on WhatsApp](${waLink("Hi MARKOS, I read your XAUUSD India legal guide. Please share details about your trading course, daily Google Meet timings, and broker/prop-firm checklist.")})
- **Join the $100 Founding Pass (50% off $200)**: [See full membership & weekday session clock](/join)
- **Ready for a verified global evaluation?** [Start via our verified BrightFunded partner link](${PARTNER_LINK}) *(disclosed affiliate link: MARKOS may earn a commission at zero extra cost to you; always confirm live terms and eligibility first)*.

---

## Frequently Asked Questions (XAUUSD & Legal Forex in India 2026)

### Is XAUUSD trading legal in India in 2026?
Trading spot XAUUSD CFDs on unregulated offshore forex brokers is not authorised for Indian residents under RBI FEMA rules. Indian residents can legally trade gold price movements via SEBI-regulated MCX Gold / Gold Mini futures and options or Gold ETFs on recognised Indian exchanges.

### Which are the best SEBI-registered forex and gold trading apps in India?
For Indian residents seeking SEBI-regulated execution, recognised stock and commodity broker apps such as Zerodha Kite, Dhan, Angel One, Upstox, and ICICI Direct provide MCX Gold contracts and exchange-traded instruments under SEBI oversight.

### Is XAUUSD good to trade for beginners?
XAUUSD (Gold) offers high liquidity and clean trends during the London-to-New-York overlap (6:30 PM to 9:30 PM IST), but its sharp volatility punishes oversized lots. Beginners should start on demo or micro risk (0.25% per trade) and avoid red-folder US news spikes.

### How can I learn XAUUSD trading properly in Kerala or India?
Join a structured live desk that shows pre-market levels, stop-loss placement, and losing-day discipline in real time rather than edited profit screenshots. You can [message MARKOS on WhatsApp (+91 91875 87488)](${waLink("Hi MARKOS, please share details on your Malayalam & English live XAUUSD Google Meet sessions.")}) for English and Malayalam guidance and our weekday Google Meet schedule.

## 5. Why Full-Time Prop Traders Focus Only on XAUUSD + 30-Day Practice Plan & Indian Stock Market Funded Capital Reality

**Direct answer:** Full-time prop traders often specialize exclusively in **XAUUSD (Gold)** because one liquid instrument during the **London Open (1:30 PM IST)** and **New York Overlap (6:30 PM to 9:30 PM IST)** eliminates chart-hopping across 15 correlated pairs. Meanwhile, traders searching **"trade Indian stock market with funded capital"** should note that NSE/BSE equity prop desks in India are mostly in-office NISM-certified proprietary desks, whereas global online prop firms focus on simulated **XAUUSD, Forex, US100/MNQ, and CME Futures**.

| Week | 30-Day XAUUSD Practice Plan (Before Buying Any Challenge) | Pass Criteria |
| --- | --- | --- |
| **Week 1** | Mark only PDH, PDL, Asian High & Asian Low on TradingView (no live trades) | 5 consecutive days of clean pre-session screenshots |
| **Week 2** | Demo execution risking fixed **0.25% to 0.50%** (max 2 trades/day, hard 1% daily stop) | Zero lot-size errors and zero news-window trades |
| **Week 3** | Journal every entry/exit in CSV and review win rate by IST/GST/GMT session hour | Identify and eliminate your #1 losing hour or impulse habit |
| **Week 4** | Simulate a full 10-day prop-firm rule test (max 4% daily, 8% overall) | Finish rule-clean before purchasing a $5K or $10K evaluation |

---

## Frequently Asked Questions (XAUUSD India & SEBI Forex Apps)

### Are there any SEBI-registered funded accounts in India?
No. SEBI does not register or regulate online challenge-fee prop firms. Any website claiming to offer a "SEBI-registered funded account" for retail challenge fees should be treated with extreme caution. Always verify official regulator registers directly.

### Why do experienced prop traders trade only XAUUSD (Gold) instead of 15 forex pairs?
Focusing on one liquid instrument lets you learn its exact session sweeps, spread expansion, and CPI/NFP volatility rhythm. Jumping across 10 pairs leads to hidden USD correlation risk and faster daily drawdown breaches.

### Can you trade the Indian stock market (NSE/NIFTY) with an online funded account?
Global online prop firms do not offer NSE/NIFTY cash equity accounts. In India, funded NSE/MCX capital is typically accessed only through registered domestic proprietary trading desks (requiring NISM certification and in-office or approved terminal setups). Global online prop firms instead focus on XAUUSD, major Forex pairs, and CME futures.

### Is this 30-day XAUUSD practice plan relevant for traders in UAE, UK, Pakistan, Malaysia, Indonesia, South Africa, and Kenya?
Yes. Because XAUUSD liquidity peaks globally during London and New York hours, traders across India, UAE, UK, Pakistan, Malaysia, Indonesia, Singapore, South Africa, and Kenya follow the exact same 0.5% fixed-risk and session-sweep routine converted to their local clock.`,
  }),

  // =========================================================================
  // 2. BEST FUTURES PROP FIRMS [2026]: CHRONOS FUNDING, TOPSTEP & RULES
  // =========================================================================
  makeGscPost({
    id: "curated-best-futures-prop-firms-chronos-topstep-2026",
    slug: "best-futures-prop-firms-2026-chronos-funding-topstep-rules-payouts",
    hero_image:
      "/images/insights/best-futures-prop-firms-chronos-topstep-2026.jpg",
    title:
      "Best Futures Prop Firms [2026]: Chronos Funding, Topstep, Account Types, Profit Split, Activation Fees & Payouts",
    excerpt:
      "Honest 2026 audit of the best futures prop firms: Chronos Funding account types, payout rules, profit split & activation fees, Topstep evaluation breakdown, End-of-Day vs Intraday drawdown, and which futures firms fit India, GCC, UK & USA traders.",
    seo_title: "Best Futures Prop Firms [2026]: Chronos, Topstep & UAE",
    seo_description:
      "Compare Chronos Funding, Topstep & UAE/GCC futures prop firms [2026]: EOD vs intraday drawdown, activation fees, free MNQ calculator & payouts.",
    author_name: "Linu Babu",
    author_slug: "linu-babu",
    category: "FUTURES PROP FIRMS",
    featured: true,
    reading_time: 11,
    published_at: NOW,
    updated_at: NOW,
    last_reviewed_at: NOW,
    tags: [
      "Futures Prop Firms",
      "Chronos Funding",
      "Topstep Review",
      "NASDAQ MNQ Futures",
      "EOD Drawdown Rules",
    ],
    source_urls: [
      "https://www.cmegroup.com/",
      "https://www.cftc.gov/",
      "https://www.tradovate.com/",
    ],
    content_markdown: `## Direct Answer: Which Futures Prop Firms Provide Transparent Trading Conditions in 2026?

**Short answer:** Unlike OTC CFD prop firms, **futures prop firms** route simulated and live index/commodity contracts (NASDAQ **MNQ/NQ**, S&P 500 **MES/ES**, Gold **MGC/GC**) using regulated **CME exchange data feeds** through platforms like **Tradovate, TradingView, ProjectX, Rithmic, or NinjaTrader**. In 2026, traders comparing transparent futures funding evaluate five core mechanics before paying: **(1) End-of-Day (EOD) vs Intraday unrealized trailing drawdown**, **(2) monthly subscription + activation fee total cost**, **(3) payout buffer and consistency percentage**, **(4) profit split structure (typically 80% to 90%)**, and **(5) whether your country (India, UAE/GCC, UK, USA) is eligible for Rise/wire payouts**.

> **Unsure whether to pick a Futures Prop Firm (MNQ/GC) or a one-time-fee CFD Prop Firm (XAUUSD/FX)?** [Message MARKOS on WhatsApp (+91 91875 87488)](${waLink("Hi MARKOS, I'm comparing futures prop firms (Topstep / Chronos Funding / MNQ) vs forex/gold funded accounts. Can you help me pick the cleanest rules for my budget?")}) for a free side-by-side breakdown before you pay any monthly fee.

---

## 1. Chronos Funding Audit: Account Types, Payouts, Profit Split, Activation Fee & Legitimacy

Because searches around **Chronos Funding** ("chronos funding payout", "chronos funding account types", "chronos funding profit split", "chronos funding activation fee", "chronos funding legitimacy") have surged across India and global futures communities, here is the exact 6-point due-diligence checklist every trader must verify directly on Chronos Funding's live checkout terms before buying:

1. **Account Types**: Futures firms in this bracket typically offer tiered **$25K, $50K, $100K, and $150K** evaluations (plus occasional Straight-to-Funded or Static plans). Always inspect the **real maximum loss limit**, not the headline account number: a "$50K" futures account with a $2,000 drawdown is effectively a **$2,000 risk account**.
2. **Drawdown Formula (Critical)**: Confirm whether your chosen Chronos Funding plan uses **End-of-Day (EOD) trailing drawdown** (safer, calculated only after market close) or **Intraday trailing drawdown** (dangerous, trails unrealized peak equity tick-by-tick during a winning trade).
3. **Profit Split**: Most futures evaluations advertise **80% to 90% profit split** (or 100% of the first milestone up to a cap, then 80% to 90%). Check whether the split changes after payout #1 or #3.
4. **Activation Fee**: Many futures prop firms advertise a low $39 to $99 monthly evaluation fee, then charge a **$100 to $150+ one-time activation fee** once you pass. Always calculate **Evaluation Fee + Activation Fee + Reset Risk** together before comparing prices.
5. **Payout Rules & Consistency Cap**: Verify the minimum winning trading days (often 5 days with minimum profit per day), consistency rule (commonly 20% to 40% max profit from a single day), safety threshold/buffer required before requesting payout #1, and supported payout rails (Riseworks / Plane / bank wire).
6. **Legitimacy Check for Newer Futures Firms**: Never rely solely on Discord screenshots or influencer promo codes. Before funding any newer futures prop firm (including Chronos Funding), verify: (a) publicly registered company entity & jurisdiction in Terms of Service, (b) clear published rulebook BEFORE checkout, (c) transparent Rise/wire payout turnaround times, and (d) active non-sponsored trader reviews on Trustpilot and Reddit. Start with the smallest account size until you receive payout #1 in your bank.

---

## 2. Evaluating Topstep & Leading Futures Prop Firms Side by Side (2026)

Traders frequently ask to **evaluate Topstep on best futures prop firms** alongside newer competitors. Here is how the major futures funding models compare structurally in 2026:

| Firm / Model | Drawdown Type | Platform Stack | Fee Structure | Best Known For | Key Watch-Out |
|---|---|---|---|---|---|
| **Topstep** | **End-of-Day (EOD)** trailing | TopstepX (TradingView charts), Tradovate/Quantower depending on plan | Monthly Combine fee + Activation fee (or all-in tiers) | Longest-running US futures prop brand (since 2012); transparent rules published upfront | Daily loss limits, winning-day thresholds (5+ days for payouts), and activation cost |
| **MyFundedFutures / Tradeify** | Mostly **EOD** (check exact Starter vs Expert plan) | Tradovate, TradingView, ProjectX | Monthly evaluation or Straight-to-Sim tiers | Straightforward EOD rules and fast Rise payout rails on qualifying plans | Consistency caps and per-payout cap ceilings on early withdrawals |
| **Apex Trader Funding** | Intraday trailing on standard plans; EOD/Static on select tiers | Rithmic, Tradovate, WealthCharts | Heavy promo discounts + activation fees | Large multi-account copy-trading scale | Strict intraday trailing drawdown and strict safety-net + consistency payout audits |
| **Chronos Funding** | Plan-dependent (verify EOD vs Intraday live before checkout) | Futures execution platforms (verify live Tradovate/Rithmic list) | Evaluation fee + activation fee (check current promo terms) | Competitive pricing & tiered account sizes | Newer track record than Topstep; verify written payout cap, activation fee & country list first |

---

## 3. Futures Prop Firms vs CFD Prop Firms for India, Kerala & GCC Traders

Before paying recurring monthly subscriptions to a US futures prop firm, compare the **real total cost**:
- **Futures Prop Firm ($50K)**: Monthly recurring fee ($49 to $149/month) + Activation fee ($100 to $150) + CME data/platform add-ons if applicable. Great for **MNQ (Micro NASDAQ)** and **MGC (Micro Gold)** traders in the US, UK, UAE, and India who love regulated exchange order flow and zero weekend spread widening.
- **One-Time-Fee CFD Prop Firm ($5K to $100K)**: Single one-time evaluation fee with **zero monthly recurring billing** and **zero activation fee** on standard 2-step evaluations. Ideal for traders in India, Kerala, and the GCC who trade **XAUUSD (Gold)**, **EURUSD/GBPUSD**, and **US100 (NASDAQ)** calmly over 3 to 6 weeks without monthly subscription pressure.

> **Prefer zero monthly subscription stress?** [Explore BrightFunded via MARKOS's verified partner link](${PARTNER_LINK}) *(disclosed affiliate link)*, or [ask our mentors on WhatsApp (+91 91875 87488)](${waLink("Hi MARKOS, please help me compare futures prop firms vs BrightFunded for MNQ and XAUUSD trading.")}) before choosing.

---

## 4. Futures Prop Firm Comparison for UAE, Dubai, Saudi & GCC Expats (Plus Gold Futures vs XAUUSD)

Working Indian expats and GCC residents across **Dubai, Abu Dhabi, Riyadh, Doha, Kuwait, Muscat, and Bahrain** increasingly choose **part-time futures trading** because the **US futures New York open** falls squarely in the GCC evening (5:30 PM to 8:00 PM GST in UAE/Oman; 4:30 PM to 7:00 PM AST in Saudi, Qatar, Kuwait, and Bahrain). Before enrolling in any **funded trading mentorship in Dubai**, **funded account training in UAE**, **prop firm challenge coaching in Dubai**, **funded trading course in Saudi Arabia / Riyadh**, **funded trading community in Qatar / Doha**, **Kuwait**, **Oman**, or **trading mentorship in Bahrain**, use this exact regional filter:

### Gold Futures (MGC / GC) vs XAUUSD CFD Explained for GCC Traders

| Comparison Factor | CME Micro Gold Futures (\`MGC\`) | Spot Gold CFD (\`XAUUSD\`) |
| --- | --- | --- |
| **Pricing & Transparency** | Centralized CME exchange order book with real **order flow** and **volume profile** data | Broker/prop-firm OTC feed (spreads vary by liquidity provider) |
| **Contract Sizing** | 1 \`MGC\` = 10 troy oz ($10 per $1 move in gold) | Flexible micro lots down to 0.01 lot ($1 per $1 move) |
| **Fee Structure on Prop Firms** | Monthly evaluation fee + activation fee + small per-contract CME commission | One-time evaluation fee (no recurring monthly fee on standard 2-step models) |
| **Best Fit for GCC Beginners** | Expats in Dubai, Riyadh & Doha learning **gold trading course Dubai** order flow & CME rules | Beginners wanting smaller $1/point sizing and static 8% to 10% drawdown |

### How to Choose a Futures Prop Firm in GCC & Pass Without Blowing Drawdown
1. **Check GCC Payout Rails First:** Verify Riseworks, Plane, or direct UAE/Saudi/Qatar/Kuwait/Oman/Bahrain bank wire eligibility on the firm's live support page before paying.
2. **Prioritize EOD Drawdown & Clear Payout Rules:** For **futures funded account for beginners UAE** and **prop firm challenge preparation for Indian expats**, never pick an intraday trailing drawdown account when an End-of-Day (EOD) plan exists. Verify the exact **funded futures payout rules** (minimum 5 winning days, consistency percentage, and buffer threshold).
3. **Forex vs Futures for Indian Expats:** If you want centralized CME order flow, Footprint charts, and zero OTC spread manipulation, pick **micro futures (\`MNQ\`, \`MES\`, \`MGC\`)**. If you prefer one-time evaluation fees and ultra-granular 0.01-lot risk control on **XAUUSD** and **EURUSD**, start with a static-drawdown CFD prop firm.
4. **Live Evening Mentorship Across Every GCC Hub:** Whether you need **online trading classes UAE**, a **trading mentor in Abu Dhabi**, **futures trading for Indian expats UAE**, **forex trading for Indian beginners Saudi Arabia**, **trading classes for Indians in Doha**, **learn futures trading from Kuwait**, **online trading course for Indians in Oman**, or a **beginner trading community for Indians in Bahrain**, explore our dedicated [GCC & Dubai Funded Trading Hub](/gcc) or [message +91 91875 87488 on WhatsApp](${waLink("Hi MARKOS, I am based in the GCC and want to compare futures prop firms and evening Google Meet sessions.")}).

**ملخص سريع بالعربية (الإمارات والسعودية والخليج):** إذا كنت تبحث عن **حساب تداول ممول في الإمارات** أو **حساب تداول ممول في السعودية** وترغب في **تعلم تداول العقود الآجلة** (مثل MNQ وMES وعقود الذهب) مع **دورة تدفق الأوامر** و**دورة الفوليوم بروفايل** خلال جلسة نيويورك المسائية بتوقيت دبي والرياض، [تواصل معنا عبر واتساب (+91 91875 87488)](${waLink("Hi MARKOS, I am reaching out from the UAE/GCC about futures funded accounts and evening mentorship.")}) للتعرف على قواعد السحب وإدارة المخاطر قبل دفع أي رسوم.

---

## Frequently Asked Questions (Futures Prop Firms & Chronos Funding 2026)

### Gold futures (MGC/GC) vs XAUUSD CFD: which is better for UAE and GCC funded accounts?
Micro Gold futures (\`MGC\`) offer centralized CME exchange pricing and true volume/order flow transparency at $10 per $1 move, making them ideal for order flow traders. \`XAUUSD\` CFDs allow smaller 0.01-lot ($1 per $1 move) sizing and one-time-fee static drawdown challenges, which many GCC beginners find easier for their first funded account.

### How should working Indian expats in Dubai, Riyadh, Doha, Kuwait, Muscat or Bahrain choose a futures prop firm?
Filter every firm by four rules: (1) confirmed GCC residency and Rise/wire payout eligibility, (2) End-of-Day (EOD) trailing drawdown instead of intraday trailing, (3) transparent total cost (monthly fee + activation fee), and (4) evening New York session compatibility (4:30 PM to 8:00 PM GCC time) so you can trade calmly after work.

### Where can traders get evaluations for futures funding?
Traders obtain futures funding evaluations through CME-data-connected prop firms such as Topstep, MyFundedFutures, Tradeify, Apex Trader Funding, and Chronos Funding, executing on Tradovate, TradingView, ProjectX, or NinjaTrader.

### Is Topstep still one of the best futures prop firms in 2026?
Topstep remains one of the most established futures prop firms because of its multi-year payout track record, End-of-Day drawdown structure, and upfront published rules. However, traders should still factor in activation fees, minimum winning-day rules, and current payout caps before starting.

### What should I check on Chronos Funding before paying?
Verify four exact items on Chronos Funding's live rulebook before checkout: (1) EOD vs intraday trailing drawdown, (2) total evaluation + activation fee, (3) profit split and consistency cap percentage, and (4) Rise/wire payout eligibility for your exact country (India, UAE, Saudi, UK, or USA).

### Can Indian and GCC traders trade NASDAQ (MNQ) futures prop firms?
Many futures prop firms accept Indian and GCC residents (subject to live country lists and Riseworks/wire KYC). Always verify India/UAE residency eligibility with live support before purchasing, and consult a CA regarding foreign remittance and income tax reporting.

### What is the safest risk per trade on a $50K futures funded account?
Remember that a $50K futures account with a $2,000 drawdown is really a $2,000 risk bankroll. Risking $100 to $150 per trade (1 to 2 Micro MNQ or MGC contracts with a clear stop loss) gives you 13 to 20 trades of survival buffer instead of blowing up in two candles.`,
  }),

  // =========================================================================
  // 3. PROP FIRMS INDIA RULES (2026): RBI/SEBI BOUNDARIES & 8-FIRM RULEBOOK AUDIT
  // =========================================================================
  makeGscPost({
    id: "curated-prop-firms-india-rules-2026-complete-audit",
    slug: "prop-firms-india-rules-2026-ftmo-fundingpips-alpha-goat-blueberry-fundednext",
    hero_image:
      "/images/insights/prop-firms-india-rules-ftmo-alpha-goat-fundednext-2026.jpg",
    title:
      "Prop Firms India Rules (2026): RBI/SEBI Boundaries & 8-Firm Rulebook Audit",
    excerpt:
      "Complete 2026 prop firms India rules audit: SEBI institutional desks vs offshore evaluations, RBI FEMA boundaries, quantified 8-firm rulebook table with IST reset clocks, 10-point pre-purchase legal checklist & consistency math.",
    seo_title: "Prop Firms India Rules (2026): RBI, Drawdown & 8-Firm Audit",
    seo_description:
      "Complete 2026 prop firms India rules audit: SEBI vs RBI FEMA boundaries, daily equity reset in IST, consistency caps & 8-firm pass/fail rule table.",
    author_name: "Linu Babu",
    author_slug: "linu-babu",
    category: "PROP FIRM RULES",
    featured: true,
    reading_time: 13,
    published_at: NOW,
    updated_at: "2026-12-10T10:00:00.000Z",
    last_reviewed_at: "2026-12-10T10:00:00.000Z",
    tags: [
      "Prop Firms India Rules",
      "FTMO India Legality",
      "FundingPips Payouts",
      "Consistency Rule",
      "Free Funded Account",
    ],
    source_urls: [
      "https://www.rbi.org.in/commonman/English/Scripts/FAQs.aspx",
      "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=4235",
      "https://www.sebi.gov.in/",
      "https://www.riseworks.io/",
    ],
    content_markdown: `## Direct Answer: Are Funded Accounts Legit & Which Prop Firms Publish All Rules Before You Buy?

**Last verified: December 10, 2026.** Legitimate proprietary trading evaluations (such as **BrightFunded, FTMO, The5ers, FundingPips, Alpha Capital Group, and FundedNext**) are **real businesses that pay verified contractual rewards**, NOT automatic scams, provided you treat them as simulated skill evaluations and follow every written rule. However, **no offshore prop firm is SEBI-regulated in India**, and most buyers lose challenge fees because they ignore hidden clauses like equity-based IST daily drawdown resets, +/-2 minute news buffers, or best-day consistency caps. The safest firms publish their full Terms of Service, drawdown formula, consistency rule, restricted countries list, and payout rails publicly BEFORE checkout.

**Honest Compliance Note:** MARKOS is strictly an educational trading community (not SEBI-registered, not a Chartered Accountant firm, zero passing services, zero paid signals, and zero guaranteed passes or payouts). Always verify live Terms & Conditions directly on the prop firm's website and consult a practicing Chartered Accountant for Indian tax and FEMA compliance. Before comparing firm tiers, review our [complete funded account rules](/funded-account-guide) and drawdown math reference.

> **Before paying ₹4,000 to ₹50,000 to ANY prop firm:** [Send the firm name to MARKOS on WhatsApp (+91 91875 87488)](${waLink("Hi MARKOS, please check the current rules and India payout safety for the prop firm I am planning to buy.")}). Our desk checks drawdown traps and consistency rules free in English or Malayalam.

---

## 0. Regulatory Reality First: SEBI Institutional Prop Desks vs. Retail Online Prop Firms in India (2026)

Indian law separates **two completely different structures** that searchers often confuse when looking up **"prop firms india rules"**:

| Regulatory Dimension | Category 1: SEBI-Regulated Institutional Prop Desks (India) | Category 2: Retail Online Funded Prop Firms (Offshore / Global) |
| --- | --- | --- |
| **Legal Oversight** | Regulated directly by **SEBI**, NSE, BSE & MCX (corporate broker net-worth, exchange Pro-Account terminal approval & HFT/algo audit rules) | **NOT SEBI-regulated**; private offshore technology entities offering simulated skill evaluations & contractor reward splits |
| **Capital & FEMA / LRS Rule** | Trades firm's own domestic INR capital on recognized Indian exchanges | Indian residents **cannot remit margin** via RBI LRS to unauthorized offshore retail spot-forex brokers (95-entity RBI Alert List); avoid unlicensed "dabba trading" apps |
| **Payout & Tax Compliance** | Domestic corporate salary / profit-sharing payroll | Cleanest rail: **Riseworks -> Indian AD Bank wire + e-FIRA/FIRC** (RBI purpose codes like **P0802 / P0807** verified with your AD bank & CA), **ITR-3** Business Income, and **GST Form RFD-11 (LUT)** if foreign service receipts exceed **₹20 Lakhs/year** |

For our full statutory breakdown, see [FTMO Rules & Terms Guide (2026)](/insights/ftmo-terms-guide-indian-traders-2026), [Consistency Rule Formula & Dilution Math](/insights/consistency-rule-funded-account), and [Best Funded Account Brokers (2026)](/insights/best-funded-account-brokers-prop-firms-vs-forex-brokers-2026).

---

## 1. Quantified 8-Firm Numerical Rulebook Table (2026 India Audit)

Compare the exact operational numbers across eight widely searched firms before paying any fee (values reflect standard flagship 2-Step plans as of December 2026; verify live dashboard clauses before checkout because firms revise residency, news, and consistency rules periodically):

| Firm | Daily DD | Max DD | News Buffer | Consistency Cap | IST Reset Clock | India Payout Rail |
| --- | --- | --- | --- | --- | --- | --- |
| **FTMO** | 5% Equity/Balance | 10% Static | +/-2 min on Standard funded (Swing tier exempt) | None on standard 2-Step | **4:30 AM IST** (Winter) / **3:30 AM IST** (Summer) [00:00 CET] | Bank Wire, Skrill, Crypto *(verify live India onboarding first)* |
| **[BrightFunded](${PARTNER_LINK})** *(disclosed partner)* | 5% Equity/Balance | 10% Static | +/-5 min around red-folder news on funded (verify live tier) | None on standard 2-Step | **5:30 AM IST** year-round [00:00 UTC] | Riseworks Bank Wire, Crypto (USDC/USDT) |
| **FundingPips** | 5% Equity/Balance (2-Step Std) | 10% Static (2-Step Std) | +/-2 min on Master (SL/TP fills count) | None (Tue/Bi-Weekly/Monthly); **35%** On-Demand; **15%** Zero | **3:30 AM IST** (Winter) / **2:30 AM IST** (Summer) [5 PM EST] | Riseworks Bank Wire, USDC/USDT |
| **Alpha Capital Group** | 5% Balance/Equity (Pro/Std) | 10% Static | +/-2 min red-folder news window on Qualified Accounts | **40%** best-day cap on Qualified Accounts (verify live plan) | **3:30 AM IST** (Winter) / **2:30 AM IST** (Summer) [NY Rollover] | Riseworks Bank Wire, Direct Bank Wire |
| **FundedNext** | 5% Balance-Based (Stellar 2-Step) | 10% Static | Verify profit-share deduction rule inside +/-5 min news window | None on Stellar 2-Step; check Express/Lite caps | **3:30 AM IST** (Winter) / **2:30 AM IST** (Summer) [Server Rollover] | Riseworks Bank Wire, Crypto |
| **Goat Funded Trader** | 4% to 5% (plan-dependent) | 8% to 10% Static (2-Step) | Verify +/-2 min to +/-5 min funded news rule per plan | Plan-dependent (strict on Instant / $1 promos) | **3:30 AM IST** (Winter) / **2:30 AM IST** (Summer) [NY Rollover] | Riseworks Bank Wire, Crypto |
| **Blueberry Funded** | 5% (2-Step) / 4% (1-Step) | 10% Static (2-Step) / 6% (1-Step) | +/-2 min to +/-5 min restricted news window (verify live tier) | Check Prime/Rapid vs standard 2-Step caps | **3:30 AM IST** (Winter) / **2:30 AM IST** (Summer) [NY Rollover] | Riseworks Bank Wire, Crypto *(verify live India dropdown)* |
| **Top One Trader** | 5% (2-Step) / 4% (1-Step) | 10% Static (2-Step) | Restricted news execution on funded stages (verify add-on) | Plan-dependent (strict on Instant tiers) | **3:30 AM IST** (Winter) / **2:30 AM IST** (Summer) [NY Rollover] | Riseworks Bank Wire, Crypto *(check live restricted countries)* |

### Firm-by-Firm Compliance Watch-Outs for Indian Traders

- **FTMO & Top One Trader & Blueberry Funded:** Never use a VPN to bypass a checkout country block. Always inspect the official Restricted Countries page on the day of purchase, because KYC review happens before payout #1.
- **FundedNext & Goat Funded Trader:** Inspect first-payout profit caps, lot-consistency requirements, and post-pass activation fees carefully on discounted or $1 promotional challenges.
- **FundingPips & Alpha Capital:** Read our detailed [FundingPips rules & 2-Step $5K math guide](/insights/fundingpips-rules-explained-challenge-rewards-pdf-checklist) and [Alpha Capital rules & payout guide](/insights/alpha-capital-rules-eligibility-payout-guide-2026) before selecting On-Demand or Qualified tiers.

---

## 2. 10-Point Pre-Purchase India Legal & Rule Checklist (Before Paying ₹1)

Run every prop firm through this 10-point India audit before entering your card details. Skipping even one item causes most avoidable account bans and banking headaches:

1. **Verify Non-SEBI Status & RBI Alert List Boundaries:** Confirm you understand that offshore prop evaluations are NOT SEBI-regulated brokers, and never deposit personal retail margin into unauthorized offshore forex brokers listed on (or outside) the 95-entity RBI Alert List.
2. **Confirm Live India Residency Eligibility in Writing:** Check the official Restricted Countries / FAQ page on purchase day so your PAN or Passport KYC is accepted cleanly at withdrawal time.
3. **Screenshot Static vs. Trailing Drawdown & Equity Formulas:** Confirm whether daily loss uses **floating equity** or closed balance, and whether max drawdown is **static** (fixed at starting balance minus 10%) or **trailing** (chases unrealized intraday peaks).
4. **Map the Server Rollover Clock to IST:** Write down your firm's exact reset time (**5:30 AM IST**, **4:30 AM / 3:30 AM IST**, or **3:30 AM / 2:30 AM IST**) and flatten intraday XAUUSD positions ahead of the 2:30 AM to 3:30 AM IST spread-widening window.
5. **Inspect +/-2 Minute to +/-5 Minute News Execution Clauses:** Confirm whether automatic Stop-Loss, Take-Profit, or Pending Limit fills inside red-folder CPI, NFP, or FOMC windows void profits or breach your funded stage.
6. **Check Best-Day Consistency Caps & Minimum Profitable Days:** Verify whether the model enforces a **15%, 20%, 35%, or 40% best-day cap** and how many separate trading days are needed before requesting payout #1.
7. **Audit Hidden Max Risk Per Trade Idea / Anti-Gambling Clauses:** Even with a 5% daily cap, risking 2.5% to 4% across stacked entries on one Gold setup frequently triggers an "all-in / gambling" payout rejection. Keep combined risk per idea at **0.5% to 1.0%**.
8. **Verify Zero Hidden Activation Fees or Tight First-Payout Caps:** Many $1 to $10 promo tiers hide $30 to $100+ activation charges after passing or restrict payout #1 to 1% to 3% of balance.
9. **Confirm Riseworks Direct SWIFT Wire + e-FIRA Trail:** Never cash out prop-firm stablecoins through unverified P2P USDT Telegram/exchange buyers into personal UPI/IMPS (extreme risk of 30% VDA tax and BNSS Section 106 cyber-cell bank freezes).
10. **Match KYC Legal Name 100% & Consult a Practicing CA:** Match your PAN/Passport name identically across checkout card, prop dashboard, Riseworks, and Indian bank account, and confirm ITR-3, GST ₹20L LUT, and FEMA compliance with a practicing Chartered Accountant (see our [Prop Firm Payout Tax in India Guide](/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026)).

---

## 3. What Does "Consistency Rule" Mean in Funded Accounts?

One of the top reasons Indian traders see payouts paused or rejected is misunderstanding the **consistency rule**:

- **Definition:** A consistency rule caps the maximum share of your total cycle profits that can come from a **single trading day** (commonly **15%, 20%, 30%, 35%, or 40%** depending on the firm and model).
- **Simple Dilution Math Example:** Suppose you earn **$1,000 total profit** on a $10K funded account with a **30% consistency rule**. Your highest single winning day cannot exceed **$300** ($300 / $1,000 = 30%). If you made **$700 in one lucky Gold candle**, most firms do NOT breach the account, **but your withdrawal stays locked** until you grow total profit to at least **$2,334** ($700 / 0.30).
- **MARKOS Discipline Rule:** Risking **0.25% to 0.50% per trade** with a **1% daily profit target and 1% daily stop** naturally keeps every winning day between 15% and 25% of total profits, clearing every consistency check without stress.

---

## 4. Free Funded Account in India, Cheapest Challenges & Binary Options Warning

### Can you get a free funded account in India in 2026?

Yes, but ONLY through **two legitimate routes**:

1. **Official Free Monthly Trading Competitions** hosted directly inside verified prop-firm dashboards (free registration, top leaderboard finishes win $5K to $100K evaluation vouchers).
2. **Free Demo Practice Trials** offered by established firms to test MT5, cTrader, or Match-Trader execution spreads before spending money.

**Scam Warning:** Never pay ₹500 to ₹2,000 via personal UPI to Telegram admins claiming to "release a free funded account" or promoting a **"best funded account for binary options"**. Established prop firms operate on **Forex, Gold (XAUUSD), Indices, or CME Futures**, **NOT binary options** (binary options platforms are unauthorized and high-risk in India).

### How to Buy a Funded Account Safely in India

1. **Start with $5K or $10K first:** Clean 2-step static evaluations typically cost **$29 to $100** (one-time fee, zero post-pass activation fee).
2. **Verify your exact KYC name & address** match your PAN / Passport before paying.
3. **Never share your login** with "account passing" services (IP/device fingerprinting detects it and voids payouts).
4. **Practice 15 consecutive rule-clean sessions on demo** first, or train alongside our weekday Google Meet live desk so you pass strictly on your own skill.

---

## 5. Global Diaspora Eligibility, Swap-Free & Payout Corridor Matrix (GCC, AU, CA, UK, DE, IE, SG)

Before purchasing FTMO, FundingPips, FundedNext, Alpha Capital, Blueberry Funded, The5ers, or BrightFunded from abroad, cross-check three local realities:

- **GCC (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain):** Confirm live UAE/Saudi/Qatar/Kuwait acceptance (some Dubai-based entities restrict UAE residents on select tiers), pick **Islamic swap-free** accounts if holding overnight, and prioritize **Riseworks SWIFT/IBAN** payouts to local banks (Emirates NBD, ADCB, Al Rajhi, QNB, NBK, Bank Muscat) rather than unauthorized crypto P2P.
- **Australia (Melbourne, Sydney, Brisbane, Perth) & New Zealand (Auckland):** Verify AUD/NZD withdrawal spreads via Riseworks or Wise, and confirm with a local accountant that systematic prop splits are typically treated as ordinary assessable income.
- **Canada (Toronto, Brampton, Mississauga, Vancouver, Surrey, Calgary):** Confirm Ontario (OSC) and Quebec (AMF) acceptance before paying; withdraw via Riseworks CAD EFT or Wise CAD, and log receipts for CRA business-income filing.
- **UK (London, Birmingham, Manchester, Leicester), Germany (Berlin, Munich, Frankfurt) & Ireland (Dublin, Cork):** Use GBP Faster Payments (UK) or SEPA Instant EUR (Germany/Ireland); verify local self-employed/commercial income classification with a qualified accountant.

### Start Cleanly With MARKOS (India, Kerala & GCC)

- **Free Pre-Purchase Rule Audit:** [Message MARKOS on WhatsApp (+91 91875 87488)](${waLink("Hi MARKOS, I want to buy a funded account from India and need help checking firm rules and your daily Google Meet mentorship.")})
- **Disclosed Partner Evaluation Link:** [Start with BrightFunded](${PARTNER_LINK}) *(disclosed affiliate link: MARKOS may earn a partner commission at zero extra cost to you)*.
- **Weekday Live Google Meet Desk & Course ($100 Founding Pass):** [View membership details](/join)

---

## Frequently asked questions

### Are prop firm funded accounts legal or SEBI-regulated in India?

No offshore prop firm is SEBI-regulated in India; they operate as private foreign entities selling simulated skill evaluations and contractual performance rewards rather than domestic exchange brokerage accounts. Indian residents must respect RBI FEMA rules against remitting margin to unauthorized offshore retail forex brokers, verify live India eligibility, and consult a practicing Chartered Accountant for tax compliance.

### Are funded accounts legit or a scam?

Established proprietary evaluation firms that publish complete Terms of Service, static or trailing drawdown formulas, and verifiable Riseworks or bank-wire payout rails before checkout are legitimate businesses, not automatic scams. However, roughly 85% to 90% of challengers lose fees because they over-leverage, violate news or consistency rules, or fall for fake Telegram passing services.

### Is FTMO legal or banned in India in 2026?

FTMO is an international simulated evaluation company and is not a SEBI-registered Indian stockbroker. While taking a simulated evaluation differs from funding an unauthorized offshore retail margin broker under RBI FEMA rules, FTMO's India onboarding and card payment acceptance can change without notice, so always confirm live eligibility directly on FTMO's site and consult a Chartered Accountant.

### What is the daily drawdown reset time in IST for major prop firms?

Daily drawdown reset clocks vary by firm server timezone. BrightFunded resets at 00:00 UTC (5:30 AM IST year-round), FTMO resets at 00:00 CET (4:30 AM IST in winter or 3:30 AM IST in summer), and New York 5:00 PM EST rollover firms such as FundingPips, Alpha Capital, and Blueberry Funded reset at 3:30 AM IST in winter or 2:30 AM IST in summer.

### What are FundingPips and Alpha Capital consistency rules on funded accounts?

On FundingPips, standard Tuesday, Bi-Weekly, and Monthly cycles carry no fixed consistency cap (verify your live dashboard), whereas On-Demand enforces a 35% best-day cap and Zero Instant enforces a 15% cap. Alpha Capital Group typically enforces a 40% best-day consistency cap on Qualified Accounts alongside a +/-2 minute red-folder news window.

### How can Indian traders avoid bank freezes when withdrawing prop firm payouts?

Withdraw exclusively through Riseworks direct SWIFT bank wire into a personal Indian bank account that matches your prop-firm KYC and PAN legal name letter-for-letter, and archive every payout invoice with your bank's e-FIRA or FIRC certificate. Strictly avoid USDT P2P cashouts to personal UPI or IMPS, which trigger BNSS Section 106 cyber-cell bank freezes and 30% VDA tax issues.

### Which prop firms accept traders in UAE, Saudi Arabia, Australia, Canada, UK, and Germany?

Established global firms including BrightFunded, FTMO, The5ers, FundingPips, FundedNext, Blueberry Funded, and Alpha Capital Group serve most of the GCC, Australia, UK, Germany, Ireland, and Singapore, though restricted-country lists for UAE, Ontario/Quebec in Canada, and the USA update periodically. Always check your exact country dropdown on the firm's official Terms page before checkout.

### Can I check whether a prop firm is safe before paying my evaluation fee?

Yes. Always verify operating history, public written rules before checkout, official MT5/cTrader/Match-Trader/Tradovate servers, live India country eligibility, and verifiable Riseworks bank-wire payout rails rather than cropped social media certificates. Start with the smallest $5K or $10K static 2-step tier until you personally verify your first clean bank settlement.`,
  }),
];

"use client";

import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

type LabTab = "repos" | "bloomberg" | "steps8" | "nocode6";
type RepoCategory =
  | "all"
  | "agents"
  | "terminal"
  | "engine"
  | "crypto"
  | "research";

const TOP_13_REPOS = [
  {
    name: "TauricResearch/TradingAgents",
    stars: "~126k",
    cat: "agents" as const,
    role: "Multi-agent LLM research firm (bull/bear analyst debate + risk).",
  },
  {
    name: "OpenBB-finance/OpenBB",
    stars: "~76k",
    cat: "terminal" as const,
    role: "FINOS open-source financial data workspace replacing Bloomberg basics.",
  },
  {
    name: "virattt/ai-hedge-fund",
    stars: "~65k",
    cat: "agents" as const,
    role: "Persona-based multi-agent valuation & sentiment simulator.",
  },
  {
    name: "freqtrade/freqtrade",
    stars: "~54k",
    cat: "crypto" as const,
    role: "24/7 Python crypto bot + backtester + FreqAI adaptive ML retraining.",
  },
  {
    name: "microsoft/qlib",
    stars: "~50.8k",
    cat: "research" as const,
    role: "Institutional AI quant R&D, alpha factor mining & LightGBM pipelines.",
  },
  {
    name: "ccxt/ccxt",
    stars: "~45.2k",
    cat: "crypto" as const,
    role: "Unified REST + WebSocket execution API across 100+ crypto exchanges.",
  },
  {
    name: "nautechsystems/nautilus_trader",
    stars: "~32k",
    cat: "engine" as const,
    role: "Rust + Python event-driven engine with strict backtest-to-live parity.",
  },
  {
    name: "ranaroussi/yfinance",
    stars: "~26.2k",
    cat: "terminal" as const,
    role: "$0 OHLCV, options chains & earnings data layer for laptop research.",
  },
  {
    name: "QuantConnect/Lean",
    stars: "~23.1k",
    cat: "engine" as const,
    role: "Multi-asset institutional C#/Python backtest & live execution engine.",
  },
  {
    name: "hummingbot/hummingbot",
    stars: "~19.3k",
    cat: "crypto" as const,
    role: "Open-source CEX/DEX market-making & arbitrage automation framework.",
  },
  {
    name: "AI4Finance-Foundation/FinRL",
    stars: "~17.3k",
    cat: "research" as const,
    role: "Financial reinforcement learning (PPO, SAC, TD3) strategy lab.",
  },
  {
    name: "TA-Lib/ta-lib-python",
    stars: "~12.5k",
    cat: "research" as const,
    role: "C-accelerated 200+ technical indicators & candle pattern library.",
  },
  {
    name: "polakowo/vectorbt",
    stars: "~10.2k",
    cat: "engine" as const,
    role: "Numba vectorized research sweeps (test thousands of rules in seconds).",
  },
] as const;

const EIGHT_LEARNING_STEPS = [
  {
    step: "01",
    title: "Market Microstructure & Friction",
    detail: "Order books, bid-ask spread, slippage, maker/taker fees & perp funding.",
  },
  {
    step: "02",
    title: "Risk & Position-Sizing Math",
    detail: "Expectancy, 0.25%-0.5% fixed-fractional sizing & drawdown recovery asymmetry.",
  },
  {
    step: "03",
    title: "Python Data & Hygiene Stack",
    detail: "pandas, numpy, yfinance, ccxt, TA-Lib & survivorship-bias-free datasets.",
  },
  {
    step: "04",
    title: "Deterministic Rule Coding",
    detail: "Pine Script v6 / Python rules with zero look-ahead or repainting bugs.",
  },
  {
    step: "05",
    title: "Backtest-to-Live Parity",
    detail: "Fast sweeps in vectorbt -> event-driven parity in NautilusTrader / Lean / Freqtrade.",
  },
  {
    step: "06",
    title: "Leak-Proof Statistical Validation",
    detail: "Walk-Forward Validation, Purged K-Fold CV, Monte Carlo & Deflated Sharpe Ratio.",
  },
  {
    step: "07",
    title: "Execution Ops & 100-Fill Paper Soak",
    detail: "Webhooks/n8n or broker APIs, daily loss kill-switches, static-IP VPS & logging.",
  },
  {
    step: "08",
    title: "AI & Regime Augmentation Layer",
    detail: "OpenBB research, Claude Code MCP workflows, Causal HMM regime gating & journal audits.",
  },
] as const;

const SIX_NOCODE_STEPS = [
  {
    id: 1,
    title: "1. Plain-English Rule Spec",
    body: "Define entry trigger, hard stop-loss, max daily drawdown cutoff, and trading session filter in plain English before touching code.",
  },
  {
    id: 2,
    title: "2. Claude Code + TradingView MCP",
    body: "Generate Pine Script v6, validate against the TradingView compiler, inject realistic 2-tick slippage + commission, and audit for repainting.",
  },
  {
    id: 3,
    title: "3. Signed JSON Webhook Alert",
    body: "Attach a TradingView webhook alert sending secret token, symbol, direction, stop distance, and bar timestamp.",
  },
  {
    id: 4,
    title: "4. n8n Deterministic Risk Gate",
    body: "Verify secret, drop stale/duplicate alerts, calculate fixed-fractional lot size, and check daily equity kill-switch (never put an LLM in the order hot path).",
  },
  {
    id: 5,
    title: "5. Broker/Exchange Bracket Order",
    body: "Send authenticated bracket order (entry + mandatory hard SL/TP) to Alpaca, IBKR, Binance, MT5 bridge, or Indian SEBI static-IP broker API.",
  },
  {
    id: 6,
    title: "6. 100-Fill Paper Soak & AI Audit",
    body: "Log every fill, slippage delta, and MAE/MFE into Postgres/SQLite for 2-4 weeks; let Claude audit losing regimes offline before live capital.",
  },
] as const;

export function AiTradingStackBuilder({ slug }: { slug: string }) {
  const [tab, setTab] = useState<LabTab>("repos");
  const [repoCat, setRepoCat] = useState<RepoCategory>("all");
  const [seats, setSeats] = useState<number>(1);
  const [years, setYears] = useState<number>(4);
  const [proHybrid, setProHybrid] = useState<boolean>(true);
  const [activeNoCodeStep, setActiveNoCodeStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({
    "01": true,
    "02": true,
  });

  const visibleRepos =
    repoCat === "all"
      ? TOP_13_REPOS
      : TOP_13_REPOS.filter((r) => r.cat === repoCat);

  const bloombergAnnualPerSeat = seats >= 2 ? 28320 : 31980;
  const bloombergTotal = seats * years * (bloombergAnnualPerSeat + 4500);
  const laptopAnnual = proHybrid ? 1140 : 0; // ~$95/mo hybrid (TV + Claude + VPS) vs $0 pure OSS
  const laptopTotal = seats * years * laptopAnnual;
  const savings = Math.max(0, bloombergTotal - laptopTotal);

  const doneCount = Object.values(completedSteps).filter(Boolean).length;

  const waHref = getWhatsAppUrl(
    `Hi MARKOS Systems Desk, I used the Interactive AI Trading Stack Builder (saving $${savings.toLocaleString()} vs Bloomberg, ${doneCount}/8 quant steps checked) and want help building my custom AI trading engine or claiming the Free 12-Video Course. [Ref: ${slug.slice(0, 28)}]`,
  );

  return (
    <section
      className={styles.wrap}
      aria-label="Interactive AI Trading Desk & 13 GitHub Repos Lab"
    >
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>
            INTERACTIVE JS LAB · $130K BLOOMBERG VS $0 LAPTOP STACK
          </p>
          <h3 className={styles.title}>
            AI Trading Engine &amp; 13 Open-Source Repos Interactive Builder
          </h3>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="AI Lab mode">
          {(
            [
              ["repos", "13 GitHub Repos"],
              ["bloomberg", "$130K Calculator"],
              ["nocode6", "6-Step No-Code"],
              ["steps8", "8-Step Roadmap"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? styles.tabActive : styles.tab}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "repos" && (
        <div>
          <div className={styles.presetRow}>
            {(
              [
                ["all", "All 13 Repos"],
                ["terminal", "Bloomberg Replacement"],
                ["engine", "Execution Engines"],
                ["agents", "Multi-Agent LLMs"],
                ["crypto", "24/7 Crypto & DEX"],
                ["research", "ML & Indicators"],
              ] as const
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                className={
                  repoCat === cat ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setRepoCat(cat)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className={styles.levelGrid}>
            {visibleRepos.map((repo) => (
              <div key={repo.name} className={styles.levelCard}>
                <span className={styles.levelTag}>{repo.stars} STARS</span>
                <strong
                  className={styles.levelVal}
                  style={{ fontSize: "0.84rem", wordBreak: "break-word" }}
                >
                  {repo.name}
                </strong>
                <small className={styles.levelHint}>{repo.role}</small>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "bloomberg" && (
        <div>
          <div className={styles.inputRow}>
            <label className={styles.field}>
              <span>Desk Seats ({seats})</span>
              <select
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
              >
                <option value={1}>1 Solo Trader Seat</option>
                <option value={2}>2-Person Desk</option>
                <option value={4}>4-Seat Boutique Prop Desk</option>
              </select>
            </label>
            <label className={styles.field}>
              <span>Time Horizon ({years} yrs)</span>
              <select
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              >
                <option value={1}>1 Year</option>
                <option value={2}>2 Years (Min Bloomberg Lock)</option>
                <option value={4}>4 Years (~$130K+ Stack)</option>
              </select>
            </label>
            <label className={styles.field}>
              <span>Laptop Stack Mode</span>
              <select
                value={proHybrid ? "hybrid" : "pure"}
                onChange={(e) => setProHybrid(e.target.value === "hybrid")}
              >
                <option value="hybrid">Pro-Retail Hybrid (~$95/mo)</option>
                <option value="pure">$0 Pure Open-Source + Local Ollama</option>
              </select>
            </label>
          </div>

          <div className={styles.levelGrid}>
            <div className={styles.levelCard}>
              <span className={styles.levelTag}>BLOOMBERG + FEEDS</span>
              <strong className={styles.levelVal}>
                ${bloombergTotal.toLocaleString()}
              </strong>
              <small className={styles.levelHint}>
                ~$31,980/yr single seat + exchange entitlements
              </small>
            </div>
            <div className={styles.levelCard}>
              <span className={styles.levelTag}>LAPTOP AI DESK</span>
              <strong className={styles.levelVal}>
                ${laptopTotal.toLocaleString()}
              </strong>
              <small className={styles.levelHint}>
                {proHybrid
                  ? "OpenBB + Nautilus + TV + Claude + VPS"
                  : "100% $0 OSS (OpenBB + Python + Ollama)"}
              </small>
            </div>
            <div className={styles.levelCardFocus}>
              <span className={styles.levelTag}>TOTAL CAPITAL SAVED</span>
              <strong className={styles.levelVal}>
                ${savings.toLocaleString()}
              </strong>
              <small className={styles.levelHint}>
                90%-100% reduction in fixed desk overhead
              </small>
            </div>
          </div>
        </div>
      )}

      {tab === "nocode6" && (
        <div>
          <div className={styles.presetRow}>
            {SIX_NOCODE_STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={
                  activeNoCodeStep === s.id
                    ? styles.presetActive
                    : styles.presetBtn
                }
                onClick={() => setActiveNoCodeStep(s.id)}
              >
                Step {s.id}
              </button>
            ))}
          </div>
          {SIX_NOCODE_STEPS.filter((s) => s.id === activeNoCodeStep).map(
            (step) => (
              <div key={step.id} className={styles.verdictOk}>
                <span className={styles.verdictBadge}>{step.title}</span>
                <p className={styles.verdictCopy}>{step.body}</p>
              </div>
            ),
          )}
        </div>
      )}

      {tab === "steps8" && (
        <div>
          <p className={styles.helperNote}>
            Click each milestone to track your Zero-to-AI Quant progress (
            <strong>{doneCount}/8 completed</strong>):
          </p>
          <div className={styles.levelGrid}>
            {EIGHT_LEARNING_STEPS.map((item) => {
              const checked = Boolean(completedSteps[item.step]);
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() =>
                    setCompletedSteps((prev) => ({
                      ...prev,
                      [item.step]: !prev[item.step],
                    }))
                  }
                  className={
                    checked ? styles.levelCardFocus : styles.levelCard
                  }
                  style={{ textAlign: "left", cursor: "pointer" }}
                >
                  <span className={styles.levelTag}>
                    STEP {item.step} {checked ? "· DONE" : "· CLICK TO CHECK"}
                  </span>
                  <strong
                    className={styles.levelVal}
                    style={{ fontSize: "0.86rem" }}
                  >
                    {item.title}
                  </strong>
                  <small className={styles.levelHint}>{item.detail}</small>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className={styles.footerBar}>
        <p className={styles.footerCopy}>
          Want our engineers to build a custom white-box MT5, Python, or
          TradingView bot, or claim the Free 12-Video Course?
        </p>
        <WhatsAppLink
          href={waHref}
          placement={`lab-ai-stack:${slug}`}
          intentTag="ai-bot-stack-lab"
          captionVariant="ai-stack-builder-v1"
          className={styles.waBtn}
        >
          <WhatsAppIcon size={16} aria-hidden />
          <span>Build Your Custom AI Bot / Free Course</span>
        </WhatsAppLink>
      </div>
    </section>
  );
}

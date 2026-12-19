"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./interactive-trading-lab.module.css";

type TabMode = "killzones" | "colors" | "gold-news";
type SeasonKey = "winter" | "summer";

const KILLZONE_ROWS = [
  {
    name: "Asian Range Killzone",
    winter: { ny: "8:00 PM - 12:00 AM EST", london: "1:00 AM - 5:00 AM GMT", dubai: "5:00 AM - 9:00 AM GST", ist: "6:30 AM - 10:30 AM IST" },
    summer: { ny: "8:00 PM - 12:00 AM EDT", london: "1:00 AM - 5:00 AM BST", dubai: "4:00 AM - 8:00 AM GST", ist: "5:30 AM - 9:30 AM IST" },
    pairs: "USDJPY, AUDUSD, XAUUSD Range Setup",
    role: "Accumulation box: builds clean session highs and lows for London to sweep.",
  },
  {
    name: "London Open Killzone",
    winter: { ny: "2:00 AM - 5:00 AM EST", london: "7:00 AM - 10:00 AM GMT", dubai: "11:00 AM - 2:00 PM GST", ist: "12:30 PM - 3:30 PM IST" },
    summer: { ny: "2:00 AM - 5:00 AM EDT", london: "7:00 AM - 10:00 AM BST", dubai: "10:00 AM - 1:00 PM GST", ist: "11:30 AM - 2:30 PM IST" },
    pairs: "EURUSD, GBPUSD, XAUUSD (Gold)",
    role: "Manipulation / Judas Swing: sweeps Asian liquidity and frequently sets the high or low of the day.",
  },
  {
    name: "New York Open Killzone",
    winter: { ny: "7:00 AM - 10:00 AM EST", london: "12:00 PM - 3:00 PM GMT", dubai: "4:00 PM - 7:00 PM GST", ist: "5:30 PM - 8:30 PM IST" },
    summer: { ny: "7:00 AM - 10:00 AM EDT", london: "12:00 PM - 3:00 PM BST", dubai: "3:00 PM - 6:00 PM GST", ist: "4:30 PM - 7:30 PM IST" },
    pairs: "XAUUSD (Gold), EURUSD, GBPUSD, US100/MNQ",
    role: "Peak global volume & US 8:30 AM macro releases (CPI/NFP): highest expansion and clean trend continuation.",
  },
  {
    name: "London Close Killzone",
    winter: { ny: "10:00 AM - 12:00 PM EST", london: "3:00 PM - 5:00 PM GMT", dubai: "7:00 PM - 9:00 PM GST", ist: "8:30 PM - 10:30 PM IST" },
    summer: { ny: "10:00 AM - 12:00 PM EDT", london: "3:00 PM - 5:00 PM BST", dubai: "6:00 PM - 8:00 PM GST", ist: "7:30 PM - 9:30 PM IST" },
    pairs: "EURUSD, GBPUSD, XAUUSD Reversals",
    role: "Institutional profit-taking window: take partials or watch for late-day exhaustion reversals.",
  },
] as const;

const TV_PALETTES = [
  {
    id: "graphite",
    name: "1. Institutional Graphite (Low Fatigue)",
    bg: "#111315",
    grid: "#1C1F23",
    bullBody: "#22C55E",
    bearBody: "#EF4444",
    wick: "#9CA3AF",
    note: "Best all-around dark theme for 3+ hour London-NY sessions without glare.",
  },
  {
    id: "midnight-mint",
    name: "2. Midnight Mint & Slate (SMC Favorite)",
    bg: "#0D1117",
    grid: "#0D1117",
    bullBody: "#38BDF8",
    bearBody: "#F43F5E",
    wick: "#64748B",
    note: "Hidden grid lines keep FVG boxes, PDH/PDL lines, and MSNR zones razor-clean.",
  },
  {
    id: "monochrome",
    name: "3. Monochrome Stealth (Emotion-Neutral)",
    bg: "#0B0D0C",
    grid: "#171A18",
    bullBody: "#E5E7EB",
    bearBody: "#4B5563",
    wick: "#9CA3AF",
    note: "Removes red/green emotional panic triggers so you focus purely on candle structure.",
  },
  {
    id: "warm-cream",
    name: "4. Warm Vintage Cream (Daylight Mode)",
    bg: "#F6F3EC",
    grid: "#EAE4D8",
    bullBody: "#0F766E",
    bearBody: "#1F2937",
    wick: "#374151",
    note: "High-contrast warm paper canvas ideal for bright daytime rooms and screenshots.",
  },
  {
    id: "nordic-ice",
    name: "5. Nordic Ice & Terracotta (MARKOS Desk)",
    bg: "#0A0C0B",
    grid: "#181B19",
    bullBody: "#2DD4BF",
    bearBody: "#D37345",
    wick: "#A8A096",
    note: "Clean teal vs terracotta contrast tuned specifically for Gold (XAUUSD) & MNQ charts.",
  },
] as const;

const GOLD_NEWS = [
  {
    id: "cpi",
    name: "US CPI (Consumer Price Index)",
    timeWinter: "8:30 AM EST · 5:30 PM GST · 7:00 PM IST",
    timeSummer: "8:30 AM EDT · 4:30 PM GST · 6:00 PM IST",
    hotEffect: "Hot CPI (> Forecast) -> USD & Yields UP -> XAUUSD (Gold) usually DROPS sharply.",
    coolEffect: "Cool CPI (< Forecast) -> Rate-cut odds UP -> XAUUSD (Gold) usually RALLIES.",
    rule: "Never hold tight stops inside +/-5 minutes of release; wait for the 5-minute range sweep to stabilize.",
  },
  {
    id: "nfp",
    name: "US NFP (Non-Farm Payrolls)",
    timeWinter: "First Friday · 8:30 AM EST · 7:00 PM IST",
    timeSummer: "First Friday · 8:30 AM EDT · 6:00 PM IST",
    hotEffect: "Strong Jobs + Wage Growth -> Hawkish Fed -> USD UP, XAUUSD whipsaws DOWN.",
    coolEffect: "Weak Jobs / Higher Unemployment -> Dovish Fed -> USD DOWN, XAUUSD surges UP.",
    rule: "NFP regularly produces 2-sided fakeout wicks (200-400 pips). Trade the post-sweep 15m structure.",
  },
  {
    id: "fomc",
    name: "FOMC Rate Decision & Press Conference",
    timeWinter: "2:00 PM EST (Statement) / 2:30 PM (Powell) · 12:30 AM IST",
    timeSummer: "2:00 PM EDT / 2:30 PM EDT · 11:30 PM IST",
    hotEffect: "Hawkish Dot Plot / Higher-for-Longer -> Real yields spike -> XAUUSD sells off.",
    coolEffect: "Dovish Tone / Rate Cuts Signaled -> Yields fall -> XAUUSD breaks higher.",
    rule: "The 2:00 PM spike is often reversed during the 2:30 PM Powell Q&A; flatten funded challenges early.",
  },
  {
    id: "pce",
    name: "Core PCE Price Index (Fed's Preferred Gauge)",
    timeWinter: "Last Friday · 8:30 AM EST · 7:00 PM IST",
    timeSummer: "Last Friday · 8:30 AM EDT · 6:00 PM IST",
    hotEffect: "Sticky Core PCE (> Forecast) -> Delays Fed easing -> Pressures Gold lower.",
    coolEffect: "Cooling Core PCE -> Confirms disinflation -> Supports sustained XAUUSD upside.",
    rule: "Less violent than CPI on the first minute, making post-release London-NY trends cleaner.",
  },
] as const;

export function KillzonePaletteLab({ slug }: { slug: string }) {
  const [tab, setTab] = useState<TabMode>("killzones");
  const [season, setSeason] = useState<SeasonKey>("winter");
  const [paletteId, setPaletteId] = useState<string>(TV_PALETTES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [newsId, setNewsId] = useState<string>(GOLD_NEWS[0].id);

  const activePalette =
    TV_PALETTES.find((p) => p.id === paletteId) ?? TV_PALETTES[0];
  const activeNews = GOLD_NEWS.find((n) => n.id === newsId) ?? GOLD_NEWS[0];

  const copyHex = (label: string, hex: string) => {
    try {
      void navigator.clipboard.writeText(hex);
      setCopiedKey(`${paletteId}-${label}`);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore clipboard denials in restricted contexts.
    }
  };

  const waHref = getWhatsAppUrl(
    `Hi MARKOS Desk, I used the Interactive Killzone Clock & TradingView Palette Lab and want to study more (plus claim the Free 12-Video Course). [Ref: ${slug.slice(0, 28)}]`,
  );

  return (
    <section
      className={styles.wrap}
      aria-label="Interactive Forex Killzones, TradingView Color Palettes & Gold News Lab"
    >
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>
            INTERACTIVE JS LAB · KILLZONES, TV HEX PALETTES &amp; GOLD NEWS
          </p>
          <h3 className={styles.title}>
            Forex Killzone Clock, 1-Click TradingView Colors &amp; Gold News Matrix
          </h3>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Toolkit mode">
          {(
            [
              ["killzones", "Killzone Clock"],
              ["colors", "5 TV Chart Colors"],
              ["gold-news", "4 Gold News Events"],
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

      {tab === "killzones" && (
        <div>
          <div className={styles.presetRow}>
            <button
              type="button"
              className={
                season === "winter" ? styles.presetActive : styles.presetBtn
              }
              onClick={() => setSeason("winter")}
            >
              Winter Time (Nov - Mar · EST / GMT)
            </button>
            <button
              type="button"
              className={
                season === "summer" ? styles.presetActive : styles.presetBtn
              }
              onClick={() => setSeason("summer")}
            >
              Summer DST (Mar - Nov · EDT / BST)
            </button>
          </div>
          <div className={styles.levelGrid}>
            {KILLZONE_ROWS.map((kz) => {
              const t = kz[season];
              return (
                <div key={kz.name} className={styles.levelCard}>
                  <span className={styles.levelTag}>{kz.name.toUpperCase()}</span>
                  <strong
                    className={styles.levelVal}
                    style={{ fontSize: "0.84rem" }}
                  >
                    IST: {t.ist}
                  </strong>
                  <small className={styles.levelHint}>
                    Dubai: {t.dubai} | NY: {t.ny} | London: {t.london}
                  </small>
                  <small
                    className={styles.levelHint}
                    style={{ marginTop: "0.25rem", color: "#d6cfc5" }}
                  >
                    {kz.role}
                  </small>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "colors" && (
        <div>
          <div className={styles.presetRow}>
            {TV_PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={
                  paletteId === p.id ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setPaletteId(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div
            style={{
              border: "1px solid #2d2520",
              borderRadius: "10px",
              padding: "0.95rem",
              marginBottom: "0.85rem",
              background: activePalette.bg,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "54px" }}>
                {[
                  { bull: true, h: 28 },
                  { bull: false, h: 18 },
                  { bull: true, h: 42 },
                  { bull: true, h: 36 },
                  { bull: false, h: 24 },
                  { bull: true, h: 48 },
                ].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      width: "12px",
                      height: `${c.h}px`,
                      background: c.bull
                        ? activePalette.bullBody
                        : activePalette.bearBody,
                      borderRadius: "2px",
                      position: "relative",
                      boxShadow: `0 -6px 0 -5px ${activePalette.wick}, 0 6px 0 -5px ${activePalette.wick}`,
                    }}
                  />
                ))}
              </div>
              <p
                style={{
                  margin: 0,
                  maxWidth: "24rem",
                  fontSize: "0.78rem",
                  color: activePalette.id === "warm-cream" ? "#1f2937" : "#cfc7bd",
                }}
              >
                {activePalette.note}
              </p>
            </div>
          </div>

          <div className={styles.levelGrid}>
            {(
              [
                ["Background", activePalette.bg],
                ["Grid Lines", activePalette.grid],
                ["Bullish Candle", activePalette.bullBody],
                ["Bearish Candle", activePalette.bearBody],
                ["Candle Wicks", activePalette.wick],
              ] as const
            ).map(([label, hex]) => {
              const isCopied = copiedKey === `${paletteId}-${label}`;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => copyHex(label, hex)}
                  className={styles.levelCard}
                  style={{ textAlign: "left", cursor: "pointer" }}
                >
                  <span className={styles.levelTag}>{label.toUpperCase()}</span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.4rem",
                      marginTop: "0.2rem",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                      }}
                    >
                      <span
                        style={{
                          width: "14px",
                          height: "14px",
                          borderRadius: "4px",
                          border: "1px solid #444",
                          background: hex,
                        }}
                      />
                      <strong className={styles.levelVal} style={{ fontSize: "0.86rem" }}>
                        {hex}
                      </strong>
                    </span>
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === "gold-news" && (
        <div>
          <div className={styles.presetRow}>
            {GOLD_NEWS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  newsId === item.id ? styles.presetActive : styles.presetBtn
                }
                onClick={() => setNewsId(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className={styles.verdictOk}>
            <span className={styles.verdictBadge}>{activeNews.name}</span>
            <p className={styles.verdictCopy}>
              <strong>Release Clock:</strong> Winter: {activeNews.timeWinter} |
              Summer: {activeNews.timeSummer}
            </p>
            <p className={styles.verdictCopy} style={{ marginTop: "0.35rem" }}>
              <strong>Hot Print:</strong> {activeNews.hotEffect}
            </p>
            <p className={styles.verdictCopy} style={{ marginTop: "0.25rem" }}>
              <strong>Cool Print:</strong> {activeNews.coolEffect}
            </p>
            <p className={styles.verdictCopy} style={{ marginTop: "0.35rem" }}>
              <strong>Execution Guard:</strong> {activeNews.rule}
            </p>
          </div>
        </div>
      )}

      <div className={styles.footerBar}>
        <p className={styles.footerCopy}>
          Want to study Killzones, chart structure &amp; live Gold sessions step
          by step? Contact our desk for the Free 12-Video Course.
        </p>
        <WhatsAppLink
          href={waHref}
          placement={`lab-killzones:${slug}`}
          intentTag="study-killzones-lab"
          captionVariant="killzone-palette-v1"
          className={styles.waBtn}
        >
          <WhatsAppIcon size={16} aria-hidden />
          <span>Want to Study More? Contact Us</span>
        </WhatsAppLink>
      </div>
    </section>
  );
}

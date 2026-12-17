"use client";

import { Globe2, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import {
  getGeoRegion,
  SERVICE_GEO_REGIONS,
  type GeoRegionKey,
  type MarcosService,
} from "@/data/services";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./services.module.css";

type PropFirmKey = "ftmo" | "fundingpips" | "fundednext" | "topstep";
type BotScopeKey = "pine" | "mt5" | "python-india" | "crypto-tg" | "dex-ai";

const PROP_FIRM_RULES: Record<
  PropFirmKey,
  { label: string; dailyPct: number; maxPct: number; eaRule: string }
> = {
  ftmo: {
    label: "FTMO (2-Step)",
    dailyPct: 5,
    maxPct: 10,
    eaRule: "Custom personal EAs allowed (<2,000 req/day); no shared passer bots.",
  },
  fundingpips: {
    label: "FundingPips (2-Step / Zero)",
    dailyPct: 5,
    maxPct: 10,
    eaRule: "Personal-device execution required; Zero caps floating risk at 1%.",
  },
  fundednext: {
    label: "FundedNext (Stellar)",
    dailyPct: 5,
    maxPct: 10,
    eaRule: "EAs only under $50K with registration; >=$50K is strictly manual.",
  },
  topstep: {
    label: "Topstep (Futures Combine)",
    dailyPct: 2,
    maxPct: 4,
    eaRule: "VPS & VPN strictly banned; TopstepX API local-device only on Combine/XFA.",
  },
};

const BOT_TIERS: Record<
  BotScopeKey,
  {
    label: string;
    timeline: string;
    multiplier: number;
    stack: string;
  }
> = {
  pine: {
    label: "TradingView Pine Script + Webhook",
    timeline: "4 - 7 days",
    multiplier: 0.45,
    stack: "Pine Script v6 + Signed JSON Webhook + n8n Risk Gate",
  },
  mt5: {
    label: "MT5 (MQL5) Custom EA / Risk Guard",
    timeline: "7 - 14 days",
    multiplier: 1,
    stack: "Native MQL5 (.mq5 source) + Daily Equity Kill-Switch + News Lock",
  },
  "python-india": {
    label: "Indian Stock Market Bot (SEBI 2026)",
    timeline: "10 - 21 days",
    multiplier: 1.35,
    stack: "Python + Zerodha/Fyers/Upstox API + Static-IP VPS + <=10 OPS Throttle",
  },
  "crypto-tg": {
    label: "Crypto CEX + Telegram Control Bot",
    timeline: "2 - 4 weeks",
    multiplier: 1.85,
    stack: "Python/CCXT/Freqtrade + Docker + Non-Custodial Trade-Only Keys",
  },
  "dex-ai": {
    label: "DEX / AI Regime-Switching Engine",
    timeline: "4 - 8 weeks",
    multiplier: 3.4,
    stack: "NautilusTrader / Solana-EVM RPC + Causal HMM Regime Gate + Audit Log",
  },
};

export function ServiceInteractiveWidget({
  service,
  compact = false,
}: {
  service: MarcosService;
  compact?: boolean;
}) {
  const [regionKey, setRegionKey] = useState<GeoRegionKey>("india");
  const [accountSize, setAccountSize] = useState<number>(50000);
  const [propFirm, setPropFirm] = useState<PropFirmKey>(
    service.slug.includes("topstep") ? "topstep" : "ftmo",
  );
  const [botScope, setBotScope] = useState<BotScopeKey>(
    service.slug.includes("indian")
      ? "python-india"
      : service.slug.includes("mt5")
        ? "mt5"
        : service.slug.includes("crypto")
          ? "crypto-tg"
          : service.slug.includes("hft")
            ? "dex-ai"
            : "mt5",
  );
  const [channelPref, setChannelPref] = useState<string>(
    "Weekday Live Google Meet + WhatsApp Desk",
  );

  const region = getGeoRegion(regionKey);
  const firmRule = PROP_FIRM_RULES[propFirm];
  const botTier = BOT_TIERS[botScope];

  const safeRiskUsd = Math.round(accountSize * 0.005);
  const dailyLossCapUsd = Math.round((accountSize * firmRule.dailyPct) / 100);
  const lossBuffer = Math.max(1, Math.floor(dailyLossCapUsd / safeRiskUsd));

  const dynamicWaMsg =
    service.widgetKind === "prop-pass"
      ? `Hi MARKOS Desk, I am in ${region.countryName} (${region.currency}) checking ${service.shortTitle} for a $${accountSize.toLocaleString()} ${firmRule.label} account (0.5% risk = $${safeRiskUsd}). Please share compliant coaching & the Free 12-Video Course.`
      : service.widgetKind === "bot-estimator"
        ? `Hi MARKOS Engineering Desk, I am in ${region.countryName} (${region.currency}) requesting a quote for ${botTier.label} (${botTier.timeline}) under ${service.shortTitle}. Please share next steps.`
        : `Hi MARKOS Desk, I am in ${region.countryName} (${region.sessionWindow}) looking for ${service.shortTitle} via ${channelPref}. Please share the Free 12-Video Course & desk onboarding.`;

  return (
    <div className={compact ? styles.widgetCompact : styles.widgetBox}>
      <div className={styles.widgetHeader}>
        <span className={styles.widgetKicker}>
          <Globe2 size={13} aria-hidden="true" />
          INTERACTIVE GEO &amp; COMPLIANCE ENGINE (SELECT YOUR COUNTRY)
        </span>
        <div
          className={styles.geoPills}
          role="tablist"
          aria-label="Select country for pricing and regulations"
        >
          {SERVICE_GEO_REGIONS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={regionKey === item.key}
              className={
                regionKey === item.key ? styles.geoPillActive : styles.geoPill
              }
              onClick={() => setRegionKey(item.key)}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Live GEO Localization Readout */}
      <div className={styles.geoGrid}>
        <div className={styles.geoStat}>
          <span>LOCAL SESSION WINDOW</span>
          <strong>{region.sessionWindow}</strong>
        </div>
        <div className={styles.geoStat}>
          <span>LOCAL PRICING BENCHMARK ({region.currency})</span>
          <strong>
            {service.widgetKind === "bot-estimator"
              ? `${region.botStarterRange} (Starter) · ${region.botCustomRange} (Full)`
              : `${region.mentorGroupRange} (Desk) · ${region.mentorEliteRange} (1-on-1)`}
          </strong>
        </div>
      </div>

      <div className={styles.complianceBox}>
        <span className={styles.complianceTitle}>
          <ShieldCheck size={14} aria-hidden="true" />
          {region.regulatorBadge}
        </span>
        <p>{region.complianceNote}</p>
        <small>Payment rails: {region.paymentNote}</small>
      </div>

      {/* Service-specific interactive JS calculator */}
      {service.widgetKind === "prop-pass" && (
        <div className={styles.calcPanel}>
          <div className={styles.calcInputs}>
            <label>
              <span>Prop Firm Ruleset</span>
              <select
                value={propFirm}
                onChange={(e) => setPropFirm(e.target.value as PropFirmKey)}
              >
                {Object.entries(PROP_FIRM_RULES).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Account Size</span>
              <select
                value={accountSize}
                onChange={(e) => setAccountSize(Number(e.target.value))}
              >
                <option value={5000}>$5,000 Evaluation</option>
                <option value={10000}>$10,000 Evaluation</option>
                <option value={25000}>$25,000 Evaluation</option>
                <option value={50000}>$50,000 Evaluation</option>
                <option value={100000}>$100,000 Evaluation</option>
                <option value={200000}>$200,000 Evaluation</option>
              </select>
            </label>
          </div>
          <div className={styles.calcResults}>
            <div>
              <span>SAFE 0.5% RISK / TRADE</span>
              <strong>${safeRiskUsd.toLocaleString()}</strong>
            </div>
            <div>
              <span>DAILY LOSS FLOOR</span>
              <strong>${dailyLossCapUsd.toLocaleString()}</strong>
            </div>
            <div>
              <span>CONSECUTIVE LOSS BUFFER</span>
              <strong>{lossBuffer} trades</strong>
            </div>
          </div>
          <p className={styles.calcNote}>
            <strong>TOS Check:</strong> {firmRule.eaRule}
          </p>
        </div>
      )}

      {service.widgetKind === "bot-estimator" && (
        <div className={styles.calcPanel}>
          <div className={styles.calcInputs}>
            <label>
              <span>Select Custom Bot Architecture</span>
              <select
                value={botScope}
                onChange={(e) => setBotScope(e.target.value as BotScopeKey)}
              >
                {Object.entries(BOT_TIERS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className={styles.calcResults}>
            <div>
              <span>DELIVERY TIMELINE</span>
              <strong>{botTier.timeline}</strong>
            </div>
            <div>
              <span>SOURCE CODE IP</span>
              <strong>100% Client Owned</strong>
            </div>
            <div>
              <span>EST. RANGE ({region.currency})</span>
              <strong>
                {botTier.multiplier <= 1
                  ? region.botStarterRange
                  : region.botCustomRange}
              </strong>
            </div>
          </div>
          <p className={styles.calcNote}>
            <strong>Verified Stack:</strong> {botTier.stack}
          </p>
        </div>
      )}

      {service.widgetKind === "geo-session" && (
        <div className={styles.calcPanel}>
          <div className={styles.calcInputs}>
            <label>
              <span>Preferred Mentorship / Community Format</span>
              <select
                value={channelPref}
                onChange={(e) => setChannelPref(e.target.value)}
              >
                <option value="Weekday Live Google Meet + WhatsApp Desk">
                  Weekday Live Google Meet + WhatsApp Desk
                </option>
                <option value="Free 12-Video Starter Course + Journal Audit">
                  Free 12-Video Starter Course + Journal Audit
                </option>
                <option value="1-on-1 Personal Execution & Algo Review">
                  1-on-1 Personal Execution &amp; Algo Review
                </option>
                <option value="Bangalore / Kerala / GCC Local Trader Cohort">
                  Bangalore / Kerala / GCC Local Trader Cohort
                </option>
              </select>
            </label>
          </div>
          <p className={styles.calcNote}>
            <strong>Active Desk Match:</strong> {region.label} · {channelPref}
          </p>
        </div>
      )}

      <div className={styles.widgetActions}>
        <WhatsAppLink
          href={getWhatsAppUrl(dynamicWaMsg)}
          placement={`service-widget:${service.slug}`}
          intentTag={`service-${service.categoryId}`}
          captionVariant={`geo-${regionKey}`}
          className={styles.waCta}
        >
          <WhatsAppIcon size={17} aria-hidden />
          <span>
            Get {region.shortLabel.split(" ")[0]} Quote &amp; Free 12-Video
            Course on WhatsApp
          </span>
        </WhatsAppLink>
      </div>
    </div>
  );
}

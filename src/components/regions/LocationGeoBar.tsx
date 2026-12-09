"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useSyncExternalStore } from "react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./location-geo-bar.module.css";

type GeoProfile = {
  id: string;
  badge: string;
  headline: string;
  subline: string;
  hubHref: string;
  hubLabel: string;
  whatsappMsg: string;
};

const DEFAULT_PROFILE: GeoProfile = {
  id: "global-desk",
  badge: "GLOBAL FOREX & FUNDED DESK · LONDON-NY OVERLAP (UTC / GMT / EST / GST / IST)",
  headline: "Trading major forex pairs, Gold (XAUUSD) or funded accounts worldwide?",
  subline:
    "Join our weekday London-to-New-York Google Meet study desk (13:00-17:00 GMT / 8 AM EST / 5 PM Dubai / 6:30 PM IST) from any country.",
  hubHref: "/trading-community",
  hubLabel: "GLOBAL TRADING COMMUNITY",
  whatsappMsg:
    "Hi MARKOS, I want to join your global forex & funded-account trading community and see today's weekday Google Meet schedule.",
};

function detectGeoProfile(tz: string): GeoProfile {
  const lower = tz.toLowerCase();
  if (lower.includes("kolkata") || lower.includes("calcutta")) {
    return {
      id: "india-kerala",
      badge: "INDIA & KERALA DESK · IST (UTC+5:30)",
      headline: "Joining from Kerala, Bengaluru, Mumbai, Delhi or anywhere in India?",
      subline:
        "Today's weekday London-to-New-York Google Meet desk opens at 6:30 PM IST (English & Malayalam support).",
      hubHref: "/india",
      hubLabel: "ALL-INDIA & KERALA HUB",
      whatsappMsg:
        "Hi MARKOS, I am trading from India and want to join your 6:30 PM IST Google Meet desk and forex trading community.",
    };
  }
  if (lower.includes("dubai") || lower.includes("muscat")) {
    return {
      id: "gcc-gst",
      badge: "DUBAI / UAE & OMAN MALAYALI DESK · GST (UTC+4)",
      headline: "Malayali trader in Dubai, Abu Dhabi, Sharjah or Oman?",
      subline:
        "Catch our live after-work Google Meet desk at 5:00 PM GST for XAUUSD, Forex & NASDAQ (MNQ) funded accounts.",
      hubHref: "/gcc/uae",
      hubLabel: "UAE & GCC MALLU HUB",
      whatsappMsg:
        "Hi MARKOS, I'm a Malayali trader in Dubai / UAE (GCC) and want to join your 5:00 PM GST live Google Meet community.",
    };
  }
  if (
    lower.includes("riyadh") ||
    lower.includes("qatar") ||
    lower.includes("kuwait") ||
    lower.includes("bahrain")
  ) {
    return {
      id: "gcc-ast",
      badge: "GCC MALAYALI DESK · SAUDI · QATAR · KUWAIT · BAHRAIN (AST)",
      headline: "Malayali trader working in Riyadh, Doha, Kuwait or Manama?",
      subline:
        "Our Malayalam & English evening Google Meet stream runs at 4:00 PM AST so you can trade cleanly after office hours.",
      hubHref: "/gcc",
      hubLabel: "GCC MALAYALI HUB",
      whatsappMsg:
        "Hi MARKOS, I'm a Malayali trader in the GCC (Saudi/Qatar/Kuwait/Bahrain) and want to join your 4:00 PM AST trading community.",
    };
  }
  if (lower.includes("dublin")) {
    return {
      id: "ireland",
      badge: "IRELAND INDIAN & MALAYALI DESK · GMT / IST",
      headline: "Trading from Dublin, Cork, Galway or Limerick?",
      subline:
        "Join our 1:00 PM GMT overlap desk for EUR SEPA Instant prop payouts, XAUUSD & strict 0.5% risk rules.",
      hubHref: "/abroad/ireland",
      hubLabel: "IRELAND FUNDED GUIDE",
      whatsappMsg:
        "Hi MARKOS, I'm trading from Ireland and want to ask about EUR SEPA prop firms and your live Google Meet desk.",
    };
  }
  if (lower.includes("london")) {
    return {
      id: "uk",
      badge: "UNITED KINGDOM DESK · GMT / BST",
      headline: "Trading from London, Birmingham, Manchester or Leicester?",
      subline:
        "Join our 1:00 PM GMT overlap desk for static-drawdown prop firms, GBP Faster Payments, Gold and NASDAQ.",
      hubHref: "/abroad/uk",
      hubLabel: "UK FUNDED ACCOUNT GUIDE",
      whatsappMsg:
        "Hi MARKOS, I'm trading from the UK and want to know about your best forex funded account guide and live Google Meet desk.",
    };
  }
  if (
    lower.includes("berlin") ||
    lower.includes("munich") ||
    lower.includes("frankfurt") ||
    lower.includes("zurich") ||
    lower.includes("vienna") ||
    lower.includes("amsterdam") ||
    lower.includes("paris")
  ) {
    return {
      id: "germany",
      badge: "GERMANY & EU DIASPORA DESK · CET / CEST",
      headline: "Indian or Malayali trader in Berlin, Munich, Frankfurt or Stuttgart?",
      subline:
        "Trade the 14:00–17:00 CET overlap with BaFin/ESMA clarity, SEPA Instant EUR payouts, and live mentor Q&A.",
      hubHref: "/abroad/germany",
      hubLabel: "GERMANY FUNDED GUIDE",
      whatsappMsg:
        "Hi MARKOS, I'm trading from Germany / Europe and want to ask about EUR SEPA funded accounts and your 14:00 CET desk.",
    };
  }
  if (
    lower.includes("toronto") ||
    lower.includes("vancouver") ||
    lower.includes("edmonton") ||
    lower.includes("winnipeg") ||
    lower.includes("montreal") ||
    lower.includes("halifax")
  ) {
    return {
      id: "canada",
      badge: "CANADA INDIAN & MALAYALI DESK · ET / PT",
      headline: "Trading from Toronto, Brampton, Mississauga, Vancouver or Calgary?",
      subline:
        "Sync with our 8:00 AM ET morning overlap desk with CIRO/OSC checks, Riseworks CAD EFT payouts & 0.5% risk rules.",
      hubHref: "/abroad/canada",
      hubLabel: "CANADA FUNDED GUIDE",
      whatsappMsg:
        "Hi MARKOS, I'm trading from Canada and want to ask about Canadian-eligible prop firms and your morning live desk.",
    };
  }
  if (lower.startsWith("america/")) {
    return {
      id: "usa",
      badge: "USA DESK · EASTERN TIME (ET)",
      headline: "Trading NASDAQ (MNQ) futures or funded accounts from the USA?",
      subline:
        "Sync with our 8:00 AM ET pre-open & 9:30 AM ET NY cash open risk room for CME futures and funded prep.",
      hubHref: "/abroad/usa",
      hubLabel: "USA FUTURES & PROP GUIDE",
      whatsappMsg:
        "Hi MARKOS, I'm trading from the USA and want to ask about NASDAQ (MNQ) futures and your morning live desk.",
    };
  }
  if (lower.includes("singapore")) {
    return {
      id: "singapore",
      badge: "SINGAPORE SOUTH INDIAN DESK · SGT (UTC+8)",
      headline: "Trading forex or gold after work in Singapore?",
      subline:
        "Catch London open at 16:00 SGT and the 21:00–00:00 SGT Gold overlap with MAS awareness & Wise SGD payout checks.",
      hubHref: "/abroad/singapore",
      hubLabel: "SINGAPORE FUNDED GUIDE",
      whatsappMsg:
        "Hi MARKOS, I'm trading from Singapore and want to ask about evening XAUUSD / funded account sessions.",
    };
  }
  if (lower.includes("auckland")) {
    return {
      id: "new-zealand",
      badge: "NEW ZEALAND DESK · NZST / NZDT",
      headline: "Indian or Malayali trader in Auckland, Wellington or Christchurch?",
      subline:
        "Compare FMA/IRD realities, Wise NZD payouts, and evening London-open sessions tailored to New Zealand hours.",
      hubHref: "/abroad/new-zealand",
      hubLabel: "NEW ZEALAND HUB",
      whatsappMsg:
        "Hi MARKOS, I'm trading from New Zealand and want to ask about funded accounts and your evening sessions.",
    };
  }
  if (lower.startsWith("australia/")) {
    return {
      id: "australia",
      badge: "AUSTRALIA INDIAN & MALAYALI DESK · AEST / AEDT / AWST",
      headline: "Trading from Melbourne, Sydney, Brisbane or Perth?",
      subline:
        "Compare ASIC 1:30 rules, ATO tax notes, Wise/Riseworks AUD payouts & evening sessions for Australian time zones.",
      hubHref: "/abroad/australia",
      hubLabel: "AUSTRALIA TRADER HUB",
      whatsappMsg:
        "Hi MARKOS, I'm trading from Australia and want to ask about your funded-account guides and trading community.",
    };
  }
  return DEFAULT_PROFILE;
}

const subscribeNoop = () => () => {};
let cachedClientProfile: GeoProfile | null = null;

function getClientGeoProfile(): GeoProfile {
  if (cachedClientProfile) return cachedClientProfile;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    cachedClientProfile = tz ? detectGeoProfile(tz) : DEFAULT_PROFILE;
  } catch {
    cachedClientProfile = DEFAULT_PROFILE;
  }
  return cachedClientProfile;
}

export function LocationGeoBar() {
  const profile = useSyncExternalStore(
    subscribeNoop,
    getClientGeoProfile,
    () => DEFAULT_PROFILE,
  );

  return (
    <aside
      className={styles.bar}
      aria-label="Local trading desk hours and regional hub"
    >
      <div className={styles.copy}>
        <span className={styles.badge}>
          <MapPin size={13} strokeWidth={2.2} aria-hidden />
          {profile.badge}
        </span>
        <strong className={styles.headline}>{profile.headline}</strong>
        <p className={styles.subline}>{profile.subline}</p>
      </div>
      <div className={styles.actions}>
        <WhatsAppLink
          className={styles.waBtn}
          href={getWhatsAppUrl(profile.whatsappMsg)}
          placement={`geo-bar:${profile.id}`}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={16} />
          <span>JOIN LOCAL DESK ON WHATSAPP</span>
          <ArrowUpRight size={14} aria-hidden />
        </WhatsAppLink>
        <Link className={styles.hubBtn} href={profile.hubHref}>
          <span>{profile.hubLabel}</span>
          <ArrowUpRight size={14} aria-hidden />
        </Link>
      </div>
    </aside>
  );
}

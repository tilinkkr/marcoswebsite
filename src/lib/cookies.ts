export const COOKIE_KEYS = {
  consent: "markos_cookie_consent",
  visits: "markos_visits",
  lastTopic: "markos_last_topic",
  waDismissed: "markos_wa_dismissed",
  waConverted: "markos_wa_converted",
} as const;

export type CookieConsentValue = "all" | "essential";

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const encoded = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(encoded)) {
      try {
        return decodeURIComponent(trimmed.slice(encoded.length));
      } catch {
        return trimmed.slice(encoded.length);
      }
    }
  }
  return null;
}

export function setCookie(name: string, value: string, days: number): void {
  if (typeof document === "undefined") return;
  const maxAge = Math.max(0, Math.round(days * 86_400));
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

export function deleteCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; SameSite=Lax`;
}

export function inferTopicFromPath(pathname: string): string | null {
  const path = pathname.toLowerCase();
  if (
    path.includes("malayalam") ||
    path.includes("kerala") ||
    path.includes("beginners-full-course") ||
    path.includes("education") ||
    path.includes("course")
  ) {
    return "kerala-malayalam";
  }
  if (
    path.includes("claude") ||
    path.includes("ai-") ||
    path.includes("chatgpt") ||
    path.includes("gemini") ||
    path.includes("bot") ||
    path.includes("codex")
  ) {
    return "ai-claude";
  }
  if (
    path.includes("nasdaq") ||
    path.includes("mnq") ||
    path.includes("23-5") ||
    path.includes("23-hour") ||
    path.includes("nyse") ||
    path.includes("nvda") ||
    path.includes("qqq")
  ) {
    return "nasdaq-mnq";
  }
  if (
    path.includes("payout-tax") ||
    path.includes("itr-filing") ||
    path.includes("firc") ||
    path.includes("riseworks") ||
    path.includes("kaise-buy-kare") ||
    path.includes("upi") ||
    path.includes("bank-freeze") ||
    path.includes("first-prop-firm-payout") ||
    path.includes("payout-rejection")
  ) {
    return "buying-payouts";
  }
  if (
    path.includes("xauusd") ||
    path.includes("gold") ||
    path.includes("smc") ||
    path.includes("keep-failing") ||
    path.includes("passed-in-1-month") ||
    path.includes("pass-funded-account-in-3-days")
  ) {
    return "xauusd-smc";
  }
  if (
    path.startsWith("/gcc") ||
    path.startsWith("/abroad") ||
    path.includes("dubai") ||
    path.includes("uae")
  ) {
    return "gcc-abroad";
  }
  if (
    path.includes("prop-firm") ||
    path.includes("funded") ||
    path.includes("funding") ||
    path.includes("ftmo") ||
    path.includes("shark") ||
    path.includes("fundingpips") ||
    path.includes("chronos") ||
    path.includes("futures")
  ) {
    return "prop-firms";
  }
  return null;
}

export function topicToSyntheticPath(topic: string | null): string {
  switch (topic) {
    case "nasdaq-mnq":
      return "/insights/wall-street-23-5-nasdaq-nyse-arca-nvda-tsla-aapl-qqq-faq-2026";
    case "gcc-abroad":
      return "/gcc";
    case "ai-claude":
      return "/insights/claude";
    case "buying-payouts":
      return "/insights/prop-firm-payout-tax-india-itr-filing-firc-riseworks-2026";
    case "xauusd-smc":
      return "/insights/smc-strategy-to-get-funded-xauusd-3-step-south-india-guide-2026";
    case "kerala-malayalam":
      return "/kerala";
    case "prop-firms":
      return "/funded-account-guide";
    default:
      return "/";
  }
}

export function getVisitCount(): number {
  const raw = getCookie(COOKIE_KEYS.visits);
  const parsed = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function recordVisitorSession(pathname: string): {
  visits: number;
  lastTopic: string | null;
} {
  const consent = getCookie(COOKIE_KEYS.consent);
  const sessionFlag = "markos_session_counted";
  let visits = getVisitCount();

  if (consent === "all") {
    try {
      if (!window.sessionStorage.getItem(sessionFlag)) {
        const previous = getCookie(COOKIE_KEYS.visits);
        visits = previous ? Math.min(99, (Number.parseInt(previous, 10) || 0) + 1) : 1;
        setCookie(COOKIE_KEYS.visits, String(visits), 180);
        window.sessionStorage.setItem(sessionFlag, "1");
      }
    } catch {
      // Ignore restricted sessionStorage environments.
    }

    const detected = inferTopicFromPath(pathname);
    if (detected) {
      setCookie(COOKIE_KEYS.lastTopic, detected, 30);
    }
  }

  return {
    visits,
    lastTopic: consent === "all" ? getCookie(COOKIE_KEYS.lastTopic) : null,
  };
}

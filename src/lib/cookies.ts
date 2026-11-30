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
    path.includes("claude") ||
    path.includes("ai-") ||
    path.includes("chatgpt") ||
    path.includes("gemini") ||
    path.includes("bot")
  ) {
    return "ai-claude";
  }
  if (
    path.includes("buy") ||
    path.includes("upi") ||
    path.includes("payout") ||
    path.includes("tax") ||
    path.includes("firc") ||
    path.includes("rise")
  ) {
    return "buying-payouts";
  }
  if (
    path.includes("xauusd") ||
    path.includes("gold") ||
    path.includes("smc") ||
    path.includes("strategy") ||
    path.includes("failing") ||
    path.includes("pass")
  ) {
    return "xauusd-smc";
  }
  if (
    path.includes("kerala") ||
    path.includes("malayalam") ||
    path.includes("education") ||
    path.includes("beginner") ||
    path.includes("course")
  ) {
    return "kerala-malayalam";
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
    return "prop-firms";
  }
  return null;
}

export function topicToSyntheticPath(topic: string | null): string {
  switch (topic) {
    case "ai-claude":
      return "/insights/claude";
    case "buying-payouts":
      return "/insights/buy-payout";
    case "xauusd-smc":
      return "/insights/xauusd-smc-strategy";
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

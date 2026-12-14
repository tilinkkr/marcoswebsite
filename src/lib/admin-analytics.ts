import type { DeskHandoffRow } from "@/lib/desk-handoff-stats";

export type PageViewRow = {
  session_id: string;
  page_path: string;
  is_blog: boolean;
  blog_slug: string | null;
  dwell_seconds: number;
  scroll_depth_pct: number;
  device: string;
  country: string | null;
  referrer_host: string | null;
  created_at: string;
};

export type SecurityEventRow = {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  category: string;
  status: "unsolved" | "investigating" | "solved";
  route_path: string;
  http_method: string;
  ip_hash: string | null;
  ip_masked: string | null;
  country: string | null;
  user_agent: string | null;
  signature: string;
  payload_snippet: string | null;
  blocked: boolean;
  resolution_note: string | null;
  resolved_at: string | null;
  created_at: string;
};

export type SiteIssueRow = {
  id: string;
  fingerprint: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "unsolved" | "investigating" | "solved";
  source: string;
  route_path: string;
  message: string;
  detail: string | null;
  occurrence_count: number;
  last_device: string | null;
  resolution_note: string | null;
  resolved_at: string | null;
  first_seen_at: string;
  last_seen_at: string;
};

export type BlockedIpRow = {
  id: string;
  ip_hash: string;
  ip_masked: string | null;
  reason: string;
  active: boolean;
  expires_at: string | null;
  created_at: string;
};

export type DailyAnalyticsPoint = {
  date: string;
  label: string;
  pageViews: number;
  blogViews: number;
  waClicks: number;
  waClickRatePct: number;
  avgDwellSeconds: number;
  threats: number;
};

export type PagePerformanceRow = {
  pagePath: string;
  isBlog: boolean;
  views: number;
  uniqueSessions: number;
  avgDwellSeconds: number;
  avgScrollPct: number;
  waClicks: number;
  waClickRatePct: number;
};

export type DwellBucket = {
  label: string;
  count: number;
  sharePct: number;
};

export type RankedShare = {
  key: string;
  count: number;
  sharePct: number;
};

export type SiteAnalyticsSummary = {
  todayViews: number;
  todayUniqueSessions: number;
  last7dViews: number;
  last30dViews: number;
  uniqueSessions30d: number;
  blogViews30d: number;
  nonBlogViews30d: number;
  blogViewRatioPct: number;
  waClicks30d: number;
  waClicksBlog30d: number;
  overallWaClickRatePct: number;
  blogWaClickRatePct: number;
  avgDwellSecondsAll: number;
  avgDwellSecondsBlog: number;
  avgDwellSecondsNonBlog: number;
  avgScrollDepthPct: number;
  dailySeries: DailyAnalyticsPoint[];
  topPages: PagePerformanceRow[];
  topBlogs: PagePerformanceRow[];
  dwellBuckets: DwellBucket[];
  byCountry: RankedShare[];
  byDevice: RankedShare[];
  byReferrer: RankedShare[];
};

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function toIstDateKey(tsMs: number): string {
  const d = new Date(tsMs + IST_OFFSET_MS);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function pct(part: number, total: number): number {
  if (total <= 0) return 0;
  return round1((part / total) * 100);
}

function normalizePath(raw: string): string {
  const cleaned = (raw || "/").split("?")[0]?.split("#")[0]?.trim() || "/";
  if (cleaned.length > 1 && cleaned.endsWith("/")) {
    return cleaned.slice(0, -1);
  }
  return cleaned;
}

function isBlogArticlePath(path: string): boolean {
  return path.startsWith("/insights/") && path.length > "/insights/".length;
}

function rankShares(
  counts: Map<string, number>,
  total: number,
  limit = 8,
): RankedShare[] {
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, count]) => ({
      key,
      count,
      sharePct: pct(count, total),
    }));
}

export function formatDurationSeconds(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, "0")}s`;
}

export function summarizeSiteAnalytics(
  pageViews: readonly PageViewRow[],
  handoffs: readonly DeskHandoffRow[],
  threats: readonly Pick<SecurityEventRow, "created_at" | "category">[],
  nowMs = Date.now(),
): SiteAnalyticsSummary {
  const dayMs = 24 * 60 * 60 * 1000;
  const todayKey = toIstDateKey(nowMs);
  const cutoff7d = nowMs - 7 * dayMs;
  const cutoff30d = nowMs - 30 * dayMs;

  type DayBucket = {
    pageViews: number;
    blogViews: number;
    waClicks: number;
    dwellTotal: number;
    dwellSamples: number;
    threats: number;
  };

  const dailyMap = new Map<string, DayBucket>();
  for (let i = 13; i >= 0; i -= 1) {
    dailyMap.set(toIstDateKey(nowMs - i * dayMs), {
      pageViews: 0,
      blogViews: 0,
      waClicks: 0,
      dwellTotal: 0,
      dwellSamples: 0,
      threats: 0,
    });
  }

  let todayViews = 0;
  const todaySessions = new Set<string>();
  let last7dViews = 0;
  let last30dViews = 0;
  let blogViews30d = 0;
  let nonBlogViews30d = 0;
  const uniqueSessions30d = new Set<string>();

  let dwellAllTotal = 0;
  let dwellAllSamples = 0;
  let dwellBlogTotal = 0;
  let dwellBlogSamples = 0;
  let dwellNonBlogTotal = 0;
  let dwellNonBlogSamples = 0;
  let scrollTotal = 0;
  let scrollSamples = 0;

  const buckets = { under15: 0, sec15to60: 0, min1to3: 0, over3m: 0 };

  const byCountry = new Map<string, number>();
  const byDevice = new Map<string, number>();
  const byReferrer = new Map<string, number>();

  type PageAcc = {
    isBlog: boolean;
    views: number;
    sessions: Set<string>;
    dwellTotal: number;
    dwellSamples: number;
    scrollTotal: number;
    scrollSamples: number;
    waClicks: number;
  };
  const pageMap = new Map<string, PageAcc>();

  const ensurePage = (path: string, isBlog: boolean): PageAcc => {
    const existing = pageMap.get(path);
    if (existing) return existing;
    const fresh: PageAcc = {
      isBlog,
      views: 0,
      sessions: new Set<string>(),
      dwellTotal: 0,
      dwellSamples: 0,
      scrollTotal: 0,
      scrollSamples: 0,
      waClicks: 0,
    };
    pageMap.set(path, fresh);
    return fresh;
  };

  for (const row of pageViews) {
    const ts = Date.parse(row.created_at);
    if (Number.isNaN(ts) || ts < cutoff30d) continue;

    const path = normalizePath(row.page_path);
    const isBlog = Boolean(row.is_blog) || isBlogArticlePath(path);
    const dwell = Math.max(0, Math.min(7200, Number(row.dwell_seconds) || 0));
    const scroll = Math.max(0, Math.min(100, Number(row.scroll_depth_pct) || 0));
    const dateKey = toIstDateKey(ts);

    last30dViews += 1;
    if (ts >= cutoff7d) last7dViews += 1;
    if (row.session_id) uniqueSessions30d.add(row.session_id);

    if (dateKey === todayKey) {
      todayViews += 1;
      if (row.session_id) todaySessions.add(row.session_id);
    }

    if (isBlog) {
      blogViews30d += 1;
    } else {
      nonBlogViews30d += 1;
    }

    if (dwell > 0) {
      dwellAllTotal += dwell;
      dwellAllSamples += 1;
      if (isBlog) {
        dwellBlogTotal += dwell;
        dwellBlogSamples += 1;
      } else {
        dwellNonBlogTotal += dwell;
        dwellNonBlogSamples += 1;
      }
      if (dwell < 15) buckets.under15 += 1;
      else if (dwell < 60) buckets.sec15to60 += 1;
      else if (dwell < 180) buckets.min1to3 += 1;
      else buckets.over3m += 1;
    }

    if (scroll > 0) {
      scrollTotal += scroll;
      scrollSamples += 1;
    }

    const dayBucket = dailyMap.get(dateKey);
    if (dayBucket) {
      dayBucket.pageViews += 1;
      if (isBlog) dayBucket.blogViews += 1;
      if (dwell > 0) {
        dayBucket.dwellTotal += dwell;
        dayBucket.dwellSamples += 1;
      }
    }

    const country = row.country?.trim() || "Unknown";
    const device = row.device || "desktop";
    const referrer = row.referrer_host?.trim() || "direct";
    byCountry.set(country, (byCountry.get(country) ?? 0) + 1);
    byDevice.set(device, (byDevice.get(device) ?? 0) + 1);
    byReferrer.set(referrer, (byReferrer.get(referrer) ?? 0) + 1);

    const acc = ensurePage(path, isBlog);
    acc.views += 1;
    if (row.session_id) acc.sessions.add(row.session_id);
    if (dwell > 0) {
      acc.dwellTotal += dwell;
      acc.dwellSamples += 1;
    }
    if (scroll > 0) {
      acc.scrollTotal += scroll;
      acc.scrollSamples += 1;
    }
  }

  let waClicks30d = 0;
  let waClicksBlog30d = 0;

  for (const click of handoffs) {
    const ts = Date.parse(click.created_at);
    if (Number.isNaN(ts) || ts < cutoff30d) continue;

    const path = normalizePath(click.page_path);
    const isBlog = isBlogArticlePath(path);
    waClicks30d += 1;
    if (isBlog) waClicksBlog30d += 1;

    const dateKey = toIstDateKey(ts);
    const dayBucket = dailyMap.get(dateKey);
    if (dayBucket) dayBucket.waClicks += 1;

    const acc = ensurePage(path, isBlog);
    acc.waClicks += 1;
  }

  for (const threat of threats) {
    if (threat.category === "admin_action") continue;
    const ts = Date.parse(threat.created_at);
    if (Number.isNaN(ts) || ts < cutoff30d) continue;
    const dayBucket = dailyMap.get(toIstDateKey(ts));
    if (dayBucket) dayBucket.threats += 1;
  }

  const dailySeries: DailyAnalyticsPoint[] = [...dailyMap.entries()].map(
    ([date, b]) => ({
      date,
      label: date.slice(5),
      pageViews: b.pageViews,
      blogViews: b.blogViews,
      waClicks: b.waClicks,
      waClickRatePct: pct(b.waClicks, b.pageViews),
      avgDwellSeconds:
        b.dwellSamples > 0 ? Math.round(b.dwellTotal / b.dwellSamples) : 0,
      threats: b.threats,
    }),
  );

  const allPages: PagePerformanceRow[] = [...pageMap.entries()]
    .map(([pagePath, acc]) => ({
      pagePath,
      isBlog: acc.isBlog,
      views: acc.views,
      uniqueSessions: acc.sessions.size,
      avgDwellSeconds:
        acc.dwellSamples > 0 ? Math.round(acc.dwellTotal / acc.dwellSamples) : 0,
      avgScrollPct:
        acc.scrollSamples > 0
          ? Math.round(acc.scrollTotal / acc.scrollSamples)
          : 0,
      waClicks: acc.waClicks,
      waClickRatePct: pct(acc.waClicks, acc.views),
    }))
    .sort((a, b) => b.views - a.views || b.waClicks - a.waClicks);

  const dwellTotalCount =
    buckets.under15 + buckets.sec15to60 + buckets.min1to3 + buckets.over3m;

  return {
    todayViews,
    todayUniqueSessions: todaySessions.size,
    last7dViews,
    last30dViews,
    uniqueSessions30d: uniqueSessions30d.size,
    blogViews30d,
    nonBlogViews30d,
    blogViewRatioPct: pct(blogViews30d, last30dViews),
    waClicks30d,
    waClicksBlog30d,
    overallWaClickRatePct: pct(waClicks30d, last30dViews),
    blogWaClickRatePct: pct(waClicksBlog30d, blogViews30d),
    avgDwellSecondsAll:
      dwellAllSamples > 0 ? Math.round(dwellAllTotal / dwellAllSamples) : 0,
    avgDwellSecondsBlog:
      dwellBlogSamples > 0 ? Math.round(dwellBlogTotal / dwellBlogSamples) : 0,
    avgDwellSecondsNonBlog:
      dwellNonBlogSamples > 0
        ? Math.round(dwellNonBlogTotal / dwellNonBlogSamples)
        : 0,
    avgScrollDepthPct:
      scrollSamples > 0 ? Math.round(scrollTotal / scrollSamples) : 0,
    dailySeries,
    topPages: allPages.slice(0, 15),
    topBlogs: allPages.filter((p) => p.isBlog).slice(0, 12),
    dwellBuckets: [
      {
        label: "< 15s (Bounce)",
        count: buckets.under15,
        sharePct: pct(buckets.under15, dwellTotalCount),
      },
      {
        label: "15s - 60s (Scan)",
        count: buckets.sec15to60,
        sharePct: pct(buckets.sec15to60, dwellTotalCount),
      },
      {
        label: "1m - 3m (Engaged)",
        count: buckets.min1to3,
        sharePct: pct(buckets.min1to3, dwellTotalCount),
      },
      {
        label: "3m+ (Deep Read)",
        count: buckets.over3m,
        sharePct: pct(buckets.over3m, dwellTotalCount),
      },
    ],
    byCountry: rankShares(byCountry, last30dViews, 8),
    byDevice: rankShares(byDevice, last30dViews, 4),
    byReferrer: rankShares(byReferrer, last30dViews, 8),
  };
}

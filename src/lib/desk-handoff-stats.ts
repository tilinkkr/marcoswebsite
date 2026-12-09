export type DeskHandoffRow = {
  placement: string;
  page_path: string;
  intent_tag: string | null;
  caption_variant: string | null;
  device: string;
  referrer: string | null;
  ip_hash: string | null;
  created_at: string;
};

export type RankedCount = {
  key: string;
  count: number;
  sharePct: number;
};

export type DailyClickPoint = {
  date: string;
  label: string;
  count: number;
};

export type DeskHandoffSummary = {
  todayCount: number;
  todayUnique: number;
  last7dCount: number;
  last30dCount: number;
  dailyAvg7d: number;
  dailySeries: DailyClickPoint[];
  byPlacement: RankedCount[];
  byPage: RankedCount[];
  byIntent: RankedCount[];
  byCaptionVariant: RankedCount[];
  byDevice: RankedCount[];
  byReferrer: RankedCount[];
};

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function toIstDateKey(tsMs: number): string {
  const d = new Date(tsMs + IST_OFFSET_MS);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function rankCounts(map: Map<string, number>, total: number, limit = 8): RankedCount[] {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, count]) => ({
      key,
      count,
      sharePct: total > 0 ? Math.round((count / total) * 1000) / 10 : 0,
    }));
}

export function summarizeDeskHandoffs(
  rows: readonly DeskHandoffRow[],
  nowMs = Date.now(),
): DeskHandoffSummary {
  const todayKey = toIstDateKey(nowMs);
  const dayMs = 24 * 60 * 60 * 1000;
  const cutoff7d = nowMs - 7 * dayMs;
  const cutoff30d = nowMs - 30 * dayMs;

  let todayCount = 0;
  const todayUniqueIps = new Set<string>();
  let last7dCount = 0;
  let last30dCount = 0;

  const dailyBuckets = new Map<string, number>();
  for (let i = 13; i >= 0; i -= 1) {
    dailyBuckets.set(toIstDateKey(nowMs - i * dayMs), 0);
  }

  const byPlacement = new Map<string, number>();
  const byPage = new Map<string, number>();
  const byIntent = new Map<string, number>();
  const byCaptionVariant = new Map<string, number>();
  const byDevice = new Map<string, number>();
  const byReferrer = new Map<string, number>();

  for (const row of rows) {
    const ts = Date.parse(row.created_at);
    if (Number.isNaN(ts) || ts < cutoff30d) continue;

    last30dCount += 1;
    if (ts >= cutoff7d) last7dCount += 1;

    const dateKey = toIstDateKey(ts);
    if (dateKey === todayKey) {
      todayCount += 1;
      if (row.ip_hash) todayUniqueIps.add(row.ip_hash);
    }
    if (dailyBuckets.has(dateKey)) {
      dailyBuckets.set(dateKey, (dailyBuckets.get(dateKey) ?? 0) + 1);
    }

    const placement = row.placement || "unknown";
    const page = row.page_path || "/";
    const intent = row.intent_tag || "general";
    const variant = row.caption_variant || "default";
    const device = row.device || "desktop";
    const referrer = row.referrer || "direct";

    byPlacement.set(placement, (byPlacement.get(placement) ?? 0) + 1);
    byPage.set(page, (byPage.get(page) ?? 0) + 1);
    byIntent.set(intent, (byIntent.get(intent) ?? 0) + 1);
    byCaptionVariant.set(variant, (byCaptionVariant.get(variant) ?? 0) + 1);
    byDevice.set(device, (byDevice.get(device) ?? 0) + 1);
    byReferrer.set(referrer, (byReferrer.get(referrer) ?? 0) + 1);
  }

  const dailySeries: DailyClickPoint[] = [...dailyBuckets.entries()].map(
    ([date, count]) => ({
      date,
      label: date.slice(5),
      count,
    }),
  );

  return {
    todayCount,
    todayUnique: todayUniqueIps.size,
    last7dCount,
    last30dCount,
    dailyAvg7d: Math.round((last7dCount / 7) * 10) / 10,
    dailySeries,
    byPlacement: rankCounts(byPlacement, last30dCount, 10),
    byPage: rankCounts(byPage, last30dCount, 10),
    byIntent: rankCounts(byIntent, last30dCount, 8),
    byCaptionVariant: rankCounts(byCaptionVariant, last30dCount, 8),
    byDevice: rankCounts(byDevice, last30dCount, 4),
    byReferrer: rankCounts(byReferrer, last30dCount, 8),
  };
}

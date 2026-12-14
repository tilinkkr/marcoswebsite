"use client";

import { useState } from "react";

import {
  formatDurationSeconds,
  type SiteAnalyticsSummary,
} from "@/lib/admin-analytics";
import type { DeskHandoffSummary } from "@/lib/desk-handoff-stats";

import styles from "./admin.module.css";

type ChartMode = "traffic" | "whatsapp" | "dwell" | "threats";

export function AnalyticsPanel({
  analytics,
  waStats,
}: {
  analytics: SiteAnalyticsSummary;
  waStats: DeskHandoffSummary;
}) {
  const [chartMode, setChartMode] = useState<ChartMode>("traffic");
  const [pageFilter, setPageFilter] = useState<"all" | "blogs">("all");

  const series = analytics.dailySeries;
  const rows = pageFilter === "blogs" ? analytics.topBlogs : analytics.topPages;

  const maxTraffic = Math.max(1, ...series.map((d) => d.pageViews));
  const maxWaClicks = Math.max(1, ...series.map((d) => d.waClicks));
  const maxDwell = Math.max(30, ...series.map((d) => d.avgDwellSeconds));
  const maxThreats = Math.max(1, ...series.map((d) => d.threats));

  // Build SVG polyline points for overlay trend line on 14-day chart
  const chartW = 700;
  const chartH = 160;
  const padX = 24;
  const padY = 18;
  const usableW = chartW - padX * 2;
  const usableH = chartH - padY * 2;

  const xAt = (idx: number) =>
    series.length > 1
      ? padX + (idx / (series.length - 1)) * usableW
      : chartW / 2;

  const linePoints = series
    .map((point, idx) => {
      let ratio = 0;
      if (chartMode === "traffic") {
        ratio = point.blogViews / maxTraffic;
      } else if (chartMode === "whatsapp") {
        ratio = Math.min(1, point.waClickRatePct / 25);
      } else if (chartMode === "dwell") {
        ratio = point.avgDwellSeconds / maxDwell;
      } else {
        ratio = point.threats / maxThreats;
      }
      const y = chartH - padY - ratio * usableH;
      return `${xAt(idx).toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <section id="sec-analytics" className={styles.panel}>
      <div className={styles.panelHeading}>
        <div>
          <p className={styles.eyebrow}>
            00 / LIVE FIRST-PARTY ANALYTICS &amp; WHATSAPP CONVERSION
          </p>
          <h2>TRAFFIC, BLOG RATIO, DWELL TIME &amp; WHATSAPP CTR</h2>
        </div>
        <span>
          30d views: {analytics.last30dViews} ({analytics.uniqueSessions30d}{" "}
          sessions) · Today: {analytics.todayViews} views ·{" "}
          {waStats.todayCount} WA clicks
        </span>
      </div>

      {/* Ratio & Engagement KPI Strip */}
      <div className={styles.kpiGrid}>
        <article className={styles.kpiCard}>
          <span>BLOG VIEW RATIO (30D)</span>
          <strong>{analytics.blogViewRatioPct}%</strong>
          <small>
            {analytics.blogViews30d} blog views / {analytics.last30dViews} total
            views
          </small>
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFillAmber}
              style={{ width: `${Math.min(100, analytics.blogViewRatioPct)}%` }}
            />
          </div>
        </article>

        <article className={styles.kpiCard}>
          <span>WHATSAPP CLICK RATE (ALL)</span>
          <strong>{analytics.overallWaClickRatePct}%</strong>
          <small>
            {analytics.waClicks30d} clicks / {analytics.last30dViews} views ·
            Blog CTR: {analytics.blogWaClickRatePct}%
          </small>
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFillGreen}
              style={{
                width: `${Math.min(100, analytics.overallWaClickRatePct * 4)}%`,
              }}
            />
          </div>
        </article>

        <article className={styles.kpiCard}>
          <span>AVG TIME ON PAGE</span>
          <strong>{formatDurationSeconds(analytics.avgDwellSecondsAll)}</strong>
          <small>
            Blogs: {formatDurationSeconds(analytics.avgDwellSecondsBlog)} ·
            Other: {formatDurationSeconds(analytics.avgDwellSecondsNonBlog)}
          </small>
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFillSand}
              style={{
                width: `${Math.min(100, Math.round((analytics.avgDwellSecondsAll / 180) * 100))}%`,
              }}
            />
          </div>
        </article>

        <article className={styles.kpiCard}>
          <span>AVG SCROLL DEPTH</span>
          <strong>{analytics.avgScrollDepthPct}%</strong>
          <small>
            7d views: {analytics.last7dViews} · 7d WA avg: {waStats.dailyAvg7d}
            /day
          </small>
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFillAmber}
              style={{ width: `${Math.min(100, analytics.avgScrollDepthPct)}%` }}
            />
          </div>
        </article>
      </div>

      {/* Interactive 14-Day SVG + Bar Graph */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <p className={styles.eyebrow}>14-DAY IST TREND GRAPH</p>
            <small className={styles.mutedText}>
              {chartMode === "traffic" &&
                "Bars = Total Page Views · Line = Blog Article Views"}
              {chartMode === "whatsapp" &&
                "Bars = WhatsApp Icon Clicks · Line = Daily Click Rate % (0-25% scale)"}
              {chartMode === "dwell" &&
                "Bars & Line = Average Active Time Spent on Page (seconds)"}
              {chartMode === "threats" &&
                "Bars & Line = Cyber Attacks & Malicious Probes Blocked"}
            </small>
          </div>
          <div className={styles.filterPills} role="tablist" aria-label="Chart metric">
            {(
              [
                ["traffic", "Views & Blogs"],
                ["whatsapp", "WhatsApp CTR"],
                ["dwell", "Avg Time"],
                ["threats", "Threats"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={chartMode === mode}
                className={
                  chartMode === mode ? styles.pillActive : styles.pillButton
                }
                onClick={() => setChartMode(mode)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.svgChartWrap}>
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className={styles.svgChart}
            role="img"
            aria-label={`14-day ${chartMode} trend chart`}
          >
            {/* Subtle horizontal grid lines */}
            {[0.25, 0.5, 0.75, 1].map((frac) => {
              const y = chartH - padY - frac * usableH;
              return (
                <line
                  key={frac}
                  x1={padX}
                  x2={chartW - padX}
                  y1={y}
                  y2={y}
                  stroke="#26211d"
                  strokeDasharray="3 4"
                />
              );
            })}

            {/* Daily Bars */}
            {series.map((point, idx) => {
              const barW = Math.max(12, usableW / series.length - 12);
              const cx = xAt(idx);
              let ratio = 0;
              let fill = "#d37345";
              let titleText = "";
              if (chartMode === "traffic") {
                ratio = point.pageViews / maxTraffic;
                fill = "#d37345";
                titleText = `${point.date}: ${point.pageViews} views (${point.blogViews} blog views)`;
              } else if (chartMode === "whatsapp") {
                ratio = point.waClicks / maxWaClicks;
                fill = "#22c55e";
                titleText = `${point.date}: ${point.waClicks} WA clicks (${point.waClickRatePct}% CTR)`;
              } else if (chartMode === "dwell") {
                ratio = point.avgDwellSeconds / maxDwell;
                fill = "#c8a96b";
                titleText = `${point.date}: avg ${formatDurationSeconds(point.avgDwellSeconds)} on page`;
              } else {
                ratio = point.threats / maxThreats;
                fill = "#ef4444";
                titleText = `${point.date}: ${point.threats} security threats blocked`;
              }
              const h = Math.max(point.pageViews > 0 || ratio > 0 ? 4 : 2, ratio * usableH);
              const y = chartH - padY - h;
              return (
                <g key={point.date}>
                  <title>{titleText}</title>
                  <rect
                    x={cx - barW / 2}
                    y={y}
                    width={barW}
                    height={h}
                    rx={2}
                    fill={ratio > 0 ? fill : "#221e1b"}
                    fillOpacity={ratio > 0 ? 0.72 : 1}
                  />
                </g>
              );
            })}

            {/* Overlay Trend Polyline */}
            <polyline
              fill="none"
              stroke={
                chartMode === "whatsapp"
                  ? "#f59e0b"
                  : chartMode === "threats"
                    ? "#fca5a5"
                    : "#62d899"
              }
              strokeWidth="2.2"
              points={linePoints}
            />

            {/* Data Dots */}
            {series.map((point, idx) => {
              let ratio = 0;
              if (chartMode === "traffic") ratio = point.blogViews / maxTraffic;
              else if (chartMode === "whatsapp")
                ratio = Math.min(1, point.waClickRatePct / 25);
              else if (chartMode === "dwell")
                ratio = point.avgDwellSeconds / maxDwell;
              else ratio = point.threats / maxThreats;
              const y = chartH - padY - ratio * usableH;
              return (
                <circle
                  key={`dot-${point.date}`}
                  cx={xAt(idx)}
                  cy={y}
                  r={3.2}
                  fill="#0c0e0d"
                  stroke={
                    chartMode === "whatsapp"
                      ? "#f59e0b"
                      : chartMode === "threats"
                        ? "#fca5a5"
                        : "#62d899"
                  }
                  strokeWidth="2"
                />
              );
            })}
          </svg>

          <div className={styles.chartAxisRow}>
            {series.map((point) => (
              <div key={`axis-${point.date}`} className={styles.chartAxisTick}>
                <span>{point.label}</span>
                <strong>
                  {chartMode === "traffic" && point.pageViews}
                  {chartMode === "whatsapp" && point.waClicks}
                  {chartMode === "dwell" && `${point.avgDwellSeconds}s`}
                  {chartMode === "threats" && point.threats}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Distribution Bars Grid */}
      <div className={styles.analyticsGrid}>
        <div className={styles.subCard}>
          <p className={styles.eyebrow}>TIME SPENT DISTRIBUTION (USER DWELL)</p>
          <div className={styles.barList}>
            {analytics.dwellBuckets.map((bucket) => (
              <div key={bucket.label} className={styles.barItem}>
                <div className={styles.barLabelRow}>
                  <span>{bucket.label}</span>
                  <strong>
                    {bucket.count} ({bucket.sharePct}%)
                  </strong>
                </div>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFillSand}
                    style={{ width: `${Math.min(100, bucket.sharePct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.subCard}>
          <p className={styles.eyebrow}>WHATSAPP A/B CAPTION &amp; PLACEMENTS</p>
          <div className={styles.barList}>
            {waStats.byCaptionVariant.length > 0 ? (
              waStats.byCaptionVariant.slice(0, 4).map((item) => (
                <div key={item.key} className={styles.barItem}>
                  <div className={styles.barLabelRow}>
                    <span>Variant: {item.key}</span>
                    <strong>
                      {item.count} ({item.sharePct}%)
                    </strong>
                  </div>
                  <div className={styles.progressTrack}>
                    <div
                      className={styles.progressFillGreen}
                      style={{ width: `${Math.min(100, item.sharePct)}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className={styles.mutedText}>
                Waiting for first WhatsApp clicks.
              </p>
            )}
            {waStats.byPlacement.slice(0, 4).map((item) => (
              <div key={`pl-${item.key}`} className={styles.barLabelRow}>
                <span className={styles.truncate}>{item.key}</span>
                <strong>{item.count} clicks</strong>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.subCard}>
          <p className={styles.eyebrow}>GEO, DEVICES &amp; REFERRERS (30D)</p>
          <div className={styles.barList}>
            {analytics.byCountry.length > 0 ? (
              analytics.byCountry.slice(0, 5).map((item) => (
                <div key={`geo-${item.key}`} className={styles.barLabelRow}>
                  <span>Country: {item.key}</span>
                  <strong>
                    {item.count} ({item.sharePct}%)
                  </strong>
                </div>
              ))
            ) : (
              <p className={styles.mutedText}>
                Live country &amp; dwell tracking populates as visitors browse.
              </p>
            )}
            {analytics.byDevice.map((item) => (
              <div key={`dev-${item.key}`} className={styles.barLabelRow}>
                <span>Device: {item.key}</span>
                <span>
                  {item.count} ({item.sharePct}%)
                </span>
              </div>
            ))}
            {analytics.byReferrer.slice(0, 3).map((item) => (
              <div key={`ref-${item.key}`} className={styles.barLabelRow}>
                <span className={styles.truncate}>Source: {item.key}</span>
                <span>{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Per-Page & Per-Blog Conversion Matrix */}
      <div className={styles.subHeaderRow}>
        <p className={styles.eyebrow}>
          PER-PAGE &amp; BLOG PERFORMANCE (VIEWS · AVG TIME · WHATSAPP CTR)
        </p>
        <div className={styles.filterPills}>
          <button
            type="button"
            className={pageFilter === "all" ? styles.pillActive : styles.pillButton}
            onClick={() => setPageFilter("all")}
          >
            All Pages ({analytics.topPages.length})
          </button>
          <button
            type="button"
            className={pageFilter === "blogs" ? styles.pillActive : styles.pillButton}
            onClick={() => setPageFilter("blogs")}
          >
            Blogs Only ({analytics.topBlogs.length})
          </button>
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table>
          <thead>
            <tr>
              <th>Page / Blog Path</th>
              <th>Type</th>
              <th>Views</th>
              <th>Unique Users</th>
              <th>Avg Time Spent</th>
              <th>Avg Scroll</th>
              <th>WA Clicks</th>
              <th>WA Click Rate</th>
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <tr key={row.pagePath}>
                  <td>
                    <code>{row.pagePath}</code>
                  </td>
                  <td>
                    <span
                      className={
                        row.isBlog ? styles.badgeMedium : styles.badgeNeutral
                      }
                    >
                      {row.isBlog ? "BLOG" : "PAGE"}
                    </span>
                  </td>
                  <td>{row.views}</td>
                  <td>{row.uniqueSessions}</td>
                  <td>
                    <strong>{formatDurationSeconds(row.avgDwellSeconds)}</strong>
                  </td>
                  <td>{row.avgScrollPct}%</td>
                  <td>
                    <strong>{row.waClicks}</strong>
                  </td>
                  <td>
                    <span
                      className={
                        row.waClickRatePct >= 5
                          ? styles.badgeSolved
                          : row.waClickRatePct > 0
                            ? styles.badgeMedium
                            : styles.badgeNeutral
                      }
                    >
                      {row.waClickRatePct}%
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className={styles.mutedText}>
                  No page view rows recorded yet. Apply the Supabase SQL
                  migration and browse markos.in to see live dwell time, blog
                  view ratio, and WhatsApp click rate here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

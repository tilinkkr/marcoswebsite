"use client";

import { Ban, CheckCircle2, ShieldAlert, ShieldCheck, Wrench } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type {
  BlockedIpRow,
  SecurityEventRow,
  SiteIssueRow,
} from "@/lib/admin-analytics";
import type { SiteSecurityControls } from "@/lib/security/ops";

import styles from "./admin.module.css";

type TriageFilter = "all" | "critical" | "unsolved" | "investigating" | "solved";

function severityClass(severity: string) {
  if (severity === "critical") return styles.badgeCritical;
  if (severity === "high") return styles.badgeHigh;
  if (severity === "medium") return styles.badgeMedium;
  return styles.badgeNeutral;
}

function statusClass(status: string) {
  if (status === "solved") return styles.badgeSolved;
  if (status === "investigating") return styles.badgeMedium;
  return styles.badgeCritical;
}

export function SecurityOpsPanel({
  events,
  issues,
  blockedIps,
  controls,
  schemaReady,
  onNotice,
}: {
  events: SecurityEventRow[];
  issues: SiteIssueRow[];
  blockedIps: BlockedIpRow[];
  controls: SiteSecurityControls;
  schemaReady: boolean;
  onNotice: (message: string) => void;
}) {
  const router = useRouter();
  const [eventFilter, setEventFilter] = useState<TriageFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [issueFilter, setIssueFilter] = useState<TriageFilter>("unsolved");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [manualIp, setManualIp] = useState("");
  const [manualReason, setManualReason] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const filteredEvents = events.filter((e) => {
    if (categoryFilter !== "all" && e.category !== categoryFilter) return false;
    if (eventFilter === "critical") return e.severity === "critical";
    if (eventFilter === "unsolved") return e.status === "unsolved";
    if (eventFilter === "investigating") return e.status === "investigating";
    if (eventFilter === "solved") return e.status === "solved";
    return true;
  });

  const filteredIssues = issues.filter((item) => {
    if (issueFilter === "critical") return item.severity === "critical";
    if (issueFilter === "unsolved") return item.status === "unsolved";
    if (issueFilter === "investigating") return item.status === "investigating";
    if (issueFilter === "solved") return item.status === "solved";
    return true;
  });

  async function patchEvent(
    id: string,
    payload: {
      status?: "unsolved" | "investigating" | "solved";
      severity?: "critical" | "high" | "medium" | "low";
      resolution_note?: string;
    },
  ) {
    setBusyId(id);
    const res = await fetch(`/api/admin/security/events/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusyId(null);
    onNotice(
      res.ok
        ? "Security event updated."
        : "Failed to update security event (ensure latest SQL migration is applied).",
    );
    if (res.ok) router.refresh();
  }

  async function patchIssue(
    id: string,
    payload: {
      status?: "unsolved" | "investigating" | "solved";
      severity?: "critical" | "high" | "medium" | "low";
      resolution_note?: string;
    },
  ) {
    setBusyId(id);
    const res = await fetch(`/api/admin/security/issues/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusyId(null);
    onNotice(
      res.ok
        ? "Site issue status updated."
        : "Failed to update site issue (ensure latest SQL migration is applied).",
    );
    if (res.ok) router.refresh();
  }

  async function blockIp(payload: {
    ip_hash?: string;
    raw_ip?: string;
    ip_masked?: string | null;
    reason: string;
  }) {
    setBusyId(payload.ip_hash ?? "manual-block");
    const res = await fetch("/api/admin/security/blocks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => null);
    setBusyId(null);
    if (res.ok) {
      setManualIp("");
      setManualReason("");
      onNotice("Attacker IP added to active blocklist.");
      router.refresh();
    } else {
      onNotice(body?.error ?? "Could not block IP.");
    }
  }

  async function toggleBlock(id: string, active: boolean) {
    setBusyId(id);
    const res = await fetch("/api/admin/security/blocks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active }),
    });
    setBusyId(null);
    onNotice(
      res.ok
        ? active
          ? "IP block re-enabled."
          : "IP unblocked."
        : "Could not update block entry.",
    );
    if (res.ok) router.refresh();
  }

  async function updateControls(payload: Record<string, unknown>, label: string) {
    setBusyId("controls");
    const res = await fetch("/api/admin/security/controls", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => null);
    setBusyId(null);
    onNotice(res.ok ? label : (body?.error ?? "Could not update defense controls."));
    if (res.ok) router.refresh();
  }

  async function resolveBlockedScanners() {
    setBusyId("bulk-scanners");
    const res = await fetch("/api/admin/security/events/resolve-scanners", {
      method: "POST",
    });
    const body = await res.json().catch(() => null);
    setBusyId(null);
    if (res.ok) {
      const n = Number(body?.resolvedCount ?? 0);
      onNotice(
        n > 0
          ? `Resolved ${n} already-blocked .env/.git/CMS scanner probe(s) as LOW / SOLVED.`
          : "No unsolved blocked scanner probes remaining.",
      );
      router.refresh();
    } else {
      onNotice(body?.error ?? "Could not bulk-resolve blocked scanner probes.");
    }
  }

  const unsolvedEvents = events.filter((e) => e.status !== "solved").length;
  const unsolvedScannerProbes = events.filter(
    (e) =>
      e.blocked &&
      e.status !== "solved" &&
      (e.signature === "probe:env-or-git" ||
        e.signature === "probe:cms-scanner"),
  ).length;
  const criticalEvents = events.filter(
    (e) => e.severity === "critical" && e.status !== "solved",
  ).length;
  const unsolvedIssues = issues.filter((i) => i.status !== "solved").length;
  const criticalIssues = issues.filter(
    (i) => i.severity === "critical" && i.status !== "solved",
  ).length;

  return (
    <>
      {!schemaReady && (
        <p className={styles.notice} role="status">
          Run{" "}
          <code>supabase/migrations/20261215_security_ops_analytics.sql</code>{" "}
          in your Supabase SQL Editor once to activate live page views, dwell
          time, cyber attack logs, IP blocking, and site error triage.
        </p>
      )}

      {/* Emergency Incident Defense & Recovery Panel */}
      <section id="sec-security" className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <p className={styles.eyebrow}>
              01 / CYBER DEFENSE &amp; INCIDENT RESPONSE (ZERO SEO IMPACT)
            </p>
            <h2>ATTACK LOGS, SQLi / XSS WAF &amp; EMERGENCY CONTROLS</h2>
          </div>
          <span>
            {criticalEvents} critical open · {unsolvedEvents} unsolved ·{" "}
            {blockedIps.filter((b) => b.active).length} blocked IPs
          </span>
        </div>

        {/* Emergency Action Controls */}
        <div className={styles.defenseGrid}>
          <article className={styles.defenseCard}>
            <div className={styles.defenseTop}>
              <span>PUBLIC FORM LOCKDOWN</span>
              <span
                className={
                  controls.lockdownPublicForms
                    ? styles.badgeCritical
                    : styles.badgeSolved
                }
              >
                {controls.lockdownPublicForms ? "LOCKED DOWN" : "NORMAL"}
              </span>
            </div>
            <p className={styles.mutedText}>
              Immediately pauses contact, team, checkout, and payment writes
              during an active attack while keeping all SEO pages and blogs live.
            </p>
            <button
              type="button"
              disabled={busyId === "controls"}
              className={
                controls.lockdownPublicForms
                  ? styles.dangerButtonActive
                  : styles.quietButton
              }
              onClick={() =>
                updateControls(
                  { lockdown_public_forms: !controls.lockdownPublicForms },
                  controls.lockdownPublicForms
                    ? "Public forms re-enabled."
                    : "Public forms locked down.",
                )
              }
            >
              {controls.lockdownPublicForms
                ? "Disable Form Lockdown"
                : "Enable Form Lockdown"}
            </button>
          </article>

          <article className={styles.defenseCard}>
            <div className={styles.defenseTop}>
              <span>STRICT RATE-LIMIT SHIELD</span>
              <span
                className={
                  controls.strictRateLimits
                    ? styles.badgeHigh
                    : styles.badgeSolved
                }
              >
                {controls.strictRateLimits ? "SHIELD ON" : "STANDARD"}
              </span>
            </div>
            <p className={styles.mutedText}>
              Cuts all mutation and login rate-limit budgets by 50% across every
              public endpoint to neutralize automated spam and brute-force waves.
            </p>
            <button
              type="button"
              disabled={busyId === "controls"}
              className={
                controls.strictRateLimits
                  ? styles.dangerButtonActive
                  : styles.quietButton
              }
              onClick={() =>
                updateControls(
                  { strict_rate_limits: !controls.strictRateLimits },
                  controls.strictRateLimits
                    ? "Rate limits restored to standard."
                    : "Strict rate-limit shield enabled.",
                )
              }
            >
              {controls.strictRateLimits
                ? "Return to Standard Limits"
                : "Activate Strict Shield"}
            </button>
          </article>

          <article className={styles.defenseCard}>
            <div className={styles.defenseTop}>
              <span>SESSION KILL SWITCH</span>
              <span className={styles.badgeNeutral}>
                {controls.adminSessionMinIat
                  ? `ROTATED ${new Date(controls.adminSessionMinIat).toLocaleDateString("en-IN")}`
                  : "READY"}
              </span>
            </div>
            <p className={styles.mutedText}>
              Suspect a compromised admin device? Invalidates every existing
              admin cookie immediately and forces a fresh password sign-in.
            </p>
            <button
              type="button"
              disabled={busyId === "controls"}
              className={styles.dangerButton}
              onClick={() => {
                if (
                  window.confirm(
                    "Force sign-out all active admin sessions immediately? You will also be asked to sign in again.",
                  )
                ) {
                  void updateControls(
                    { force_signout_all_admins: true },
                    "All existing admin sessions revoked.",
                  );
                }
              }}
            >
              <ShieldAlert size={14} /> Force Sign-Out All Admins
            </button>
          </article>
        </div>

        {/* Manual IP Block Form + Active Blocklist */}
        <div className={styles.subCard} style={{ marginBottom: "1.25rem" }}>
          <p className={styles.eyebrow}>
            ATTACKER IP BLOCKLIST (APPLIED TO /ADMIN &amp; ALL PUBLIC MUTATIONS)
          </p>
          <form
            className={styles.inlineBlockForm}
            onSubmit={(e) => {
              e.preventDefault();
              if (!manualIp.trim() || !manualReason.trim()) return;
              const isHash = /^[a-f0-9]{64}$/i.test(manualIp.trim());
              void blockIp(
                isHash
                  ? { ip_hash: manualIp.trim(), reason: manualReason.trim() }
                  : { raw_ip: manualIp.trim(), reason: manualReason.trim() },
              );
            }}
          >
            <input
              type="text"
              placeholder="IP address (e.g. 203.0.113.42) or 64-char IP hash"
              value={manualIp}
              onChange={(e) => setManualIp(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Reason (e.g. SQLi scanner / brute force)"
              value={manualReason}
              onChange={(e) => setManualReason(e.target.value)}
              required
            />
            <button type="submit" disabled={busyId === "manual-block"}>
              <Ban size={14} /> Block IP
            </button>
          </form>

          {blockedIps.length > 0 && (
            <div className={styles.blockChipList}>
              {blockedIps.slice(0, 12).map((b) => (
                <div key={b.id} className={styles.blockChip}>
                  <code>{b.ip_masked ?? `${b.ip_hash.slice(0, 12)}...`}</code>
                  <span>{b.reason}</span>
                  <button
                    type="button"
                    disabled={busyId === b.id}
                    className={styles.miniAction}
                    onClick={() => toggleBlock(b.id, !b.active)}
                  >
                    {b.active ? "Unblock" : "Reblock"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cyber Attack Log Filter Bar */}
        <div className={styles.subHeaderRow}>
          <div className={styles.filterPills}>
            {(
              [
                ["all", `All (${events.length})`],
                [
                  "critical",
                  `Critical (${events.filter((e) => e.severity === "critical").length})`,
                ],
                [
                  "unsolved",
                  `Unsolved (${events.filter((e) => e.status === "unsolved").length})`,
                ],
                [
                  "investigating",
                  `Investigating (${events.filter((e) => e.status === "investigating").length})`,
                ],
                [
                  "solved",
                  `Solved (${events.filter((e) => e.status === "solved").length})`,
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={
                  eventFilter === key ? styles.pillActive : styles.pillButton
                }
                onClick={() => setEventFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
            {unsolvedScannerProbes > 0 && (
              <button
                type="button"
                disabled={busyId === "bulk-scanners"}
                className={styles.miniActionSuccess}
                onClick={resolveBlockedScanners}
              >
                <CheckCircle2 size={14} /> Clear {unsolvedScannerProbes} Blocked Scanner Probe
                {unsolvedScannerProbes === 1 ? "" : "s"}
              </button>
            )}
            <select
              className={styles.compactSelect}
              aria-label="Filter attack category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All attack categories</option>
              <option value="sqli">SQL Injection (sqli)</option>
              <option value="xss">XSS Attempt (xss)</option>
              <option value="path_traversal">Path Traversal / Scanner</option>
              <option value="command_injection">Command Injection</option>
              <option value="ssrf_probe">SSRF Cloud Probe</option>
              <option value="brute_force">Brute Force Login</option>
              <option value="origin_violation">Origin / CSRF Violation</option>
              <option value="rate_limit_abuse">Rate Limit Burst</option>
              <option value="blocked_ip_attempt">Blocked IP Hit</option>
              <option value="auth_anomaly">Auth Anomaly</option>
            </select>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Time (IST)</th>
                <th>Severity</th>
                <th>Attack Type</th>
                <th>Route &amp; Origin</th>
                <th>Signature &amp; Payload</th>
                <th>Status &amp; Triage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.length > 0 ? (
                filteredEvents.map((ev) => (
                  <tr key={ev.id}>
                    <td>{new Date(ev.created_at).toLocaleString("en-IN")}</td>
                    <td>
                      <span className={severityClass(ev.severity)}>
                        {ev.severity.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <code>{ev.category}</code>
                      <div className={styles.tinyMeta}>
                        {ev.blocked ? "BLOCKED" : "LOGGED"}
                      </div>
                    </td>
                    <td>
                      <code>
                        {ev.http_method} {ev.route_path}
                      </code>
                      <div className={styles.tinyMeta}>
                        {ev.country ?? "--"} · {ev.ip_masked ?? "unknown"}
                      </div>
                    </td>
                    <td>
                      <strong>{ev.signature}</strong>
                      {ev.payload_snippet && (
                        <pre className={styles.snippetPre}>
                          {ev.payload_snippet}
                        </pre>
                      )}
                      {ev.resolution_note && (
                        <div className={styles.tinyMeta}>
                          Note: {ev.resolution_note}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={statusClass(ev.status)}>
                        {ev.status.toUpperCase()}
                      </span>
                      <div className={styles.triageNoteBox}>
                        <input
                          type="text"
                          placeholder="Resolution note..."
                          value={
                            noteDrafts[ev.id] ?? ev.resolution_note ?? ""
                          }
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [ev.id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </td>
                    <td>
                      <div className={styles.actionStack}>
                        {ev.status !== "solved" ? (
                          <button
                            type="button"
                            disabled={busyId === ev.id}
                            className={styles.miniActionSuccess}
                            onClick={() =>
                              patchEvent(ev.id, {
                                status: "solved",
                                resolution_note:
                                  noteDrafts[ev.id] ??
                                  ev.resolution_note ??
                                  undefined,
                              })
                            }
                          >
                            <CheckCircle2 size={12} /> Solved
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busyId === ev.id}
                            className={styles.miniAction}
                            onClick={() =>
                              patchEvent(ev.id, { status: "unsolved" })
                            }
                          >
                            Reopen
                          </button>
                        )}
                        {ev.severity !== "critical" && (
                          <button
                            type="button"
                            disabled={busyId === ev.id}
                            className={styles.miniActionDanger}
                            onClick={() =>
                              patchEvent(ev.id, { severity: "critical" })
                            }
                          >
                            Mark Critical
                          </button>
                        )}
                        {ev.ip_hash && (
                          <button
                            type="button"
                            disabled={busyId === ev.ip_hash}
                            className={styles.miniActionDanger}
                            onClick={() =>
                              blockIp({
                                ip_hash: ev.ip_hash ?? undefined,
                                ip_masked: ev.ip_masked,
                                reason: `${ev.category}: ${ev.signature}`,
                              })
                            }
                          >
                            <Ban size={12} /> Block IP
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className={styles.mutedText}>
                    <ShieldCheck
                      size={14}
                      style={{ display: "inline", marginRight: "0.4rem" }}
                    />
                    No security events matching this filter. All WAF sensors
                    (SQLi, XSS, path traversal, brute-force, origin) are armed.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Website Errors & Breakage Monitor */}
      <section id="sec-errors" className={styles.panel}>
        <div className={styles.panelHeading}>
          <div>
            <p className={styles.eyebrow}>
              02 / WEBSITE ERRORS, RUNTIME BREAKAGES &amp; FIX QUEUE
            </p>
            <h2>SITE HEALTH &amp; ERROR TRIAGE</h2>
          </div>
          <span>
            {criticalIssues} critical open · {unsolvedIssues} unsolved ·{" "}
            {issues.filter((i) => i.status === "solved").length} solved
          </span>
        </div>

        <div className={styles.subHeaderRow}>
          <div className={styles.filterPills}>
            {(
              [
                ["all", `All (${issues.length})`],
                [
                  "critical",
                  `Critical (${issues.filter((i) => i.severity === "critical").length})`,
                ],
                [
                  "unsolved",
                  `Unsolved (${issues.filter((i) => i.status === "unsolved").length})`,
                ],
                [
                  "investigating",
                  `Investigating (${issues.filter((i) => i.status === "investigating").length})`,
                ],
                [
                  "solved",
                  `Solved (${issues.filter((i) => i.status === "solved").length})`,
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={
                  issueFilter === key ? styles.pillActive : styles.pillButton
                }
                onClick={() => setIssueFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Last Seen (IST)</th>
                <th>Severity</th>
                <th>Hits</th>
                <th>Source &amp; Route</th>
                <th>Error &amp; Stack Detail</th>
                <th>Status &amp; Fix Note</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <tr key={issue.id}>
                    <td>{new Date(issue.last_seen_at).toLocaleString("en-IN")}</td>
                    <td>
                      <span className={severityClass(issue.severity)}>
                        {issue.severity.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <strong>x{issue.occurrence_count}</strong>
                    </td>
                    <td>
                      <code>{issue.source}</code>
                      <div className={styles.tinyMeta}>{issue.route_path}</div>
                      {issue.last_device && (
                        <div className={styles.tinyMeta}>
                          Device: {issue.last_device}
                        </div>
                      )}
                    </td>
                    <td>
                      <strong>{issue.message}</strong>
                      {issue.detail && (
                        <details>
                          <summary>Stack / Detail</summary>
                          <pre>{issue.detail}</pre>
                        </details>
                      )}
                    </td>
                    <td>
                      <span className={statusClass(issue.status)}>
                        {issue.status.toUpperCase()}
                      </span>
                      <div className={styles.triageNoteBox}>
                        <input
                          type="text"
                          placeholder="Fix / update note..."
                          value={
                            noteDrafts[issue.id] ?? issue.resolution_note ?? ""
                          }
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [issue.id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </td>
                    <td>
                      <div className={styles.actionStack}>
                        {issue.status !== "solved" ? (
                          <button
                            type="button"
                            disabled={busyId === issue.id}
                            className={styles.miniActionSuccess}
                            onClick={() =>
                              patchIssue(issue.id, {
                                status: "solved",
                                resolution_note:
                                  noteDrafts[issue.id] ??
                                  issue.resolution_note ??
                                  undefined,
                              })
                            }
                          >
                            <CheckCircle2 size={12} /> Mark Solved
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busyId === issue.id}
                            className={styles.miniAction}
                            onClick={() =>
                              patchIssue(issue.id, { status: "unsolved" })
                            }
                          >
                            Reopen
                          </button>
                        )}
                        {issue.status === "unsolved" && (
                          <button
                            type="button"
                            disabled={busyId === issue.id}
                            className={styles.miniAction}
                            onClick={() =>
                              patchIssue(issue.id, {
                                status: "investigating",
                                resolution_note:
                                  noteDrafts[issue.id] ??
                                  issue.resolution_note ??
                                  undefined,
                              })
                            }
                          >
                            <Wrench size={12} /> Investigating
                          </button>
                        )}
                        {issue.severity !== "critical" && (
                          <button
                            type="button"
                            disabled={busyId === issue.id}
                            className={styles.miniActionDanger}
                            onClick={() =>
                              patchIssue(issue.id, { severity: "critical" })
                            }
                          >
                            Mark Critical
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className={styles.mutedText}>
                    No site errors in this filter. Client JS errors, React
                    crashes, and API/DB failures appear here automatically.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

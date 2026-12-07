export type ReadingIntentState =
  | "IDLE"
  | "OBSERVING"
  | "ARMED"
  | "PRESENTED"
  | "DISMISSED"
  | "CONVERTED";

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface ReadingIntentConfig {
  /** Ring buffer size K (must be >= 2). Default: 6 */
  ringBufferSize: number;
  /** Minimum weighted score (0..100) required to arm. Default: 65 */
  triggerScore: number;
  /** Minimum active visible-tab dwell time in ms. Default: 18_000 (18s) */
  minDwellMs: number;
  /** Minimum scroll depth ratio (0..1). Default: 0.32 (32%) */
  minScrollDepth: number;
  /** Fast-skim veto threshold in px/sec. Default: 950 */
  fastSkimVelocityPxPerSec: number;
  /** Decelerated calm reading threshold in px/sec. Default: 180 */
  calmVelocityPxPerSec: number;
  /** Required quiet pause after last scroll in ms. Default: 700 */
  pauseConfirmMs: number;
  /** Recovery window after any fast-skim burst (> 950 px/s) in ms. Default: 1200 */
  fastSkimRecoveryMs: number;
  /** Idle window after which scroll velocity decays to 0 px/s. Default: 350 */
  velocityStaleWindowMs: number;
  /** Maximum dwell credit per tick (guards against tab sleep jumps). Default: 2000 */
  maxTickDeltaMs: number;
  /** Cooldown after explicit dismiss in ms. Default: 24h */
  dismissCooldownMs: number;
  /** Cooldown after conversion click in ms. Default: 72h */
  convertCooldownMs: number;
  /** Upward desktop pointer exit velocity threshold in px/sec (negative). Default: -250 */
  exitVelocityThresholdPxPerSec: number;
  /** Top viewport band for desktop exit intent in px. Default: 12 */
  exitTopBandPx: number;
  /** Clean editorial storage keys (zero ad/popup/widget substrings). */
  storageKey: string;
  sessionKey: string;
}

export const DEFAULT_READING_INTENT_CONFIG: ReadingIntentConfig = {
  ringBufferSize: 6,
  triggerScore: 65,
  minDwellMs: 18_000,
  minScrollDepth: 0.32,
  fastSkimVelocityPxPerSec: 950,
  calmVelocityPxPerSec: 180,
  pauseConfirmMs: 700,
  fastSkimRecoveryMs: 1200,
  velocityStaleWindowMs: 350,
  maxTickDeltaMs: 2000,
  dismissCooldownMs: 24 * 60 * 60 * 1000,
  convertCooldownMs: 72 * 60 * 60 * 1000,
  exitVelocityThresholdPxPerSec: -250,
  exitTopBandPx: 12,
  storageKey: "markos_desk_pref_v1",
  sessionKey: "markos_desk_seen_v1",
};

export interface ReadingIntentSnapshot {
  readonly state: ReadingIntentState;
  readonly score: number;
  readonly activeDwellMs: number;
  readonly maxScrollDepth: number;
  readonly speedPxPerSec: number;
  readonly signedVelocityPxPerSec: number;
}

export const SERVER_IDLE_SNAPSHOT: ReadingIntentSnapshot = {
  state: "IDLE",
  score: 0,
  activeDwellMs: 0,
  maxScrollDepth: 0,
  speedPxPerSec: 0,
  signedVelocityPxPerSec: 0,
};

interface PersistedCooldownRecord {
  dismissedAt?: number;
  convertedAt?: number;
}

/**
 * Safe storage wrapper that never throws in SSR, Safari Private Mode,
 * SecurityError sandboxes, or QuotaExceededError environments.
 */
export function createSafeStorage(
  getter: () => Storage | undefined,
): StorageAdapter {
  return {
    getItem(key: string): string | null {
      try {
        return getter()?.getItem(key) ?? null;
      } catch {
        return null;
      }
    },
    setItem(key: string, value: string): void {
      try {
        getter()?.setItem(key, value);
      } catch {
        // Degrade safely to in-memory session state
      }
    },
  };
}

/**
 * Fixed-size Circular Buffer (Ring Buffer, default K = 6) maintaining exact O(1)
 * sliding-window path displacement using integer-rounded pixels in Float64Arrays
 * (zero hot-path heap allocations, zero floating-point subtraction drift).
 */
export class ScrollVelocityRingBuffer {
  readonly capacity: number;
  private readonly timestamps: Float64Array;
  private readonly scrollYs: Float64Array;
  private readonly absDeltas: Float64Array;
  private head = 0;
  private count = 0;
  private windowPathPx = 0;

  constructor(capacity = 6) {
    if (!Number.isInteger(capacity) || capacity < 2) {
      throw new RangeError(
        "ScrollVelocityRingBuffer capacity must be an integer >= 2",
      );
    }
    this.capacity = capacity;
    this.timestamps = new Float64Array(capacity);
    this.scrollYs = new Float64Array(capacity);
    this.absDeltas = new Float64Array(capacity);
  }

  /** O(1) push with exact O(1) sliding window path-length maintenance. */
  push(timestampMs: number, scrollY: number): void {
    const y = Math.round(scrollY);

    if (this.count > 0) {
      const prevIdx = (this.head - 1 + this.capacity) % this.capacity;
      if (timestampMs <= this.timestamps[prevIdx]) {
        return;
      }

      const delta = Math.abs(y - this.scrollYs[prevIdx]);

      if (this.count === this.capacity) {
        const newOldestIdx = (this.head + 1) % this.capacity;
        this.windowPathPx -= this.absDeltas[newOldestIdx];
        this.absDeltas[newOldestIdx] = 0;
      }

      this.absDeltas[this.head] = delta;
      this.windowPathPx += delta;
    } else {
      this.absDeltas[this.head] = 0;
      this.windowPathPx = 0;
    }

    this.timestamps[this.head] = timestampMs;
    this.scrollYs[this.head] = y;
    this.head = (this.head + 1) % this.capacity;
    if (this.count < this.capacity) {
      this.count += 1;
    }
  }

  /**
   * O(1) instantaneous reading speed (px/sec) using total path displacement
   * with smooth staleness decay once scrolling stops.
   */
  getSpeedPxPerSec(nowMs: number, staleWindowMs = 350): number {
    if (this.count < 2) return 0;

    const newestIdx = (this.head - 1 + this.capacity) % this.capacity;
    const oldestIdx = this.count < this.capacity ? 0 : this.head;
    const idleMs = Math.max(0, nowMs - this.timestamps[newestIdx]);

    if (idleMs >= staleWindowMs) return 0;

    const dtMs = this.timestamps[newestIdx] - this.timestamps[oldestIdx];
    const effectiveSpanMs = Math.max(dtMs + idleMs, 16);
    return (Math.max(0, this.windowPathPx) / effectiveSpanMs) * 1000;
  }

  /** O(1) signed net velocity (px/sec): positive = down, negative = scrolling up. */
  getSignedVelocityPxPerSec(nowMs: number, staleWindowMs = 350): number {
    if (this.count < 2) return 0;

    const newestIdx = (this.head - 1 + this.capacity) % this.capacity;
    const oldestIdx = this.count < this.capacity ? 0 : this.head;
    const idleMs = Math.max(0, nowMs - this.timestamps[newestIdx]);

    if (idleMs >= staleWindowMs) return 0;

    const dtMs = this.timestamps[newestIdx] - this.timestamps[oldestIdx];
    const effectiveSpanMs = Math.max(dtMs + idleMs, 16);
    const netDy = this.scrollYs[newestIdx] - this.scrollYs[oldestIdx];
    return (netDy / effectiveSpanMs) * 1000;
  }

  getSampleCount(): number {
    return this.count;
  }

  reset(): void {
    this.timestamps.fill(0);
    this.scrollYs.fill(0);
    this.absDeltas.fill(0);
    this.head = 0;
    this.count = 0;
    this.windowPathPx = 0;
  }
}

export interface ReadingIntentEngineOptions {
  config?: Partial<ReadingIntentConfig>;
  persistentStorage?: StorageAdapter;
  sessionStorage?: StorageAdapter;
  clock?: () => number;
}

export class ReadingIntentEngine {
  readonly config: ReadingIntentConfig;
  private readonly ringBuffer: ScrollVelocityRingBuffer;
  private readonly persistentStorage: StorageAdapter;
  private readonly sessionStorage: StorageAdapter;
  private readonly clock: () => number;
  private readonly listeners = new Set<() => void>();

  private state: ReadingIntentState = "IDLE";
  private activeDwellMs = 0;
  private maxScrollDepth = 0;
  private lastTickAtMs: number | null = null;
  private lastScrollAtMs: number | null = null;
  private lastFastSkimAtMs: number | null = null;

  private readonly seenH2Ids = new Set<string>();
  private readonly seenTableIds = new Set<string>();
  private readonly seenCalcIds = new Set<string>();
  private textSignalScore = 0;
  private exitIntentAwarded = false;

  private cachedSnapshot: ReadingIntentSnapshot;

  constructor(options: ReadingIntentEngineOptions = {}) {
    this.config = { ...DEFAULT_READING_INTENT_CONFIG, ...options.config };
    this.ringBuffer = new ScrollVelocityRingBuffer(this.config.ringBufferSize);
    this.persistentStorage =
      options.persistentStorage ??
      createSafeStorage(() =>
        typeof window !== "undefined" ? window.localStorage : undefined,
      );
    this.sessionStorage =
      options.sessionStorage ??
      createSafeStorage(() =>
        typeof window !== "undefined" ? window.sessionStorage : undefined,
      );
    this.clock = options.clock ?? (() => Date.now());
    this.cachedSnapshot = this.buildSnapshot(this.clock());
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): ReadingIntentSnapshot => this.cachedSnapshot;

  getState(): ReadingIntentState {
    return this.state;
  }

  start(nowMs = this.clock()): ReadingIntentState {
    if (this.state !== "IDLE") return this.state;

    if (this.isCooldownActive(nowMs)) {
      this.transitionTo("DISMISSED", nowMs);
      return this.state;
    }

    this.lastTickAtMs = nowMs;
    this.transitionTo("OBSERVING", nowMs);
    return this.state;
  }

  recordScroll(
    scrollY: number,
    maxScrollablePx: number,
    nowMs = this.clock(),
  ): void {
    if (!this.isActiveState()) return;

    const clampedY = Math.max(0, scrollY);
    const depth =
      maxScrollablePx > 0 ? Math.min(1, clampedY / maxScrollablePx) : 0;
    if (depth > this.maxScrollDepth) {
      this.maxScrollDepth = depth;
    }

    this.ringBuffer.push(nowMs, clampedY);
    this.lastScrollAtMs = nowMs;

    const speed = this.ringBuffer.getSpeedPxPerSec(
      nowMs,
      this.config.velocityStaleWindowMs,
    );
    if (speed > this.config.fastSkimVelocityPxPerSec) {
      this.lastFastSkimAtMs = nowMs;
    }

    this.evaluate(nowMs, false);
  }

  tick(isDocumentVisible: boolean, nowMs = this.clock()): void {
    if (!this.isActiveState()) return;

    if (this.lastTickAtMs !== null && isDocumentVisible) {
      const rawDelta = Math.max(0, nowMs - this.lastTickAtMs);
      this.activeDwellMs += Math.min(rawDelta, this.config.maxTickDeltaMs);
    }
    this.lastTickAtMs = nowMs;

    this.evaluate(nowMs, false);
  }

  recordH2Milestone(sectionId: string, nowMs = this.clock()): void {
    if (
      !this.isActiveState() ||
      this.seenH2Ids.size >= 3 ||
      this.seenH2Ids.has(sectionId)
    ) {
      return;
    }
    this.seenH2Ids.add(sectionId);
    this.evaluate(nowMs, false);
  }

  recordTableView(tableId: string, nowMs = this.clock()): void {
    if (
      !this.isActiveState() ||
      this.seenTableIds.size >= 2 ||
      this.seenTableIds.has(tableId)
    ) {
      return;
    }
    this.seenTableIds.add(tableId);
    this.evaluate(nowMs, false);
  }

  recordCalculatorInteraction(controlId: string, nowMs = this.clock()): void {
    if (
      !this.isActiveState() ||
      this.seenCalcIds.size >= 2 ||
      this.seenCalcIds.has(controlId)
    ) {
      return;
    }
    this.seenCalcIds.add(controlId);
    this.evaluate(nowMs, false);
  }

  recordTextEngagement(
    kind: "copy" | "select",
    charLength: number,
    nowMs = this.clock(),
  ): void {
    if (!this.isActiveState() || this.textSignalScore >= 20) return;
    if (kind === "select" && charLength < 12) return;
    const pts = kind === "copy" ? 18 : 10;
    this.textSignalScore = Math.min(20, this.textSignalScore + pts);
    this.evaluate(nowMs, false);
  }

  recordDesktopExitIntent(
    clientY: number,
    pointerVyPxPerSec: number,
    nowMs = this.clock(),
  ): void {
    if (!this.isActiveState()) return;
    if (clientY > this.config.exitTopBandPx) return;
    if (pointerVyPxPerSec > this.config.exitVelocityThresholdPxPerSec) return;

    if (
      !this.exitIntentAwarded &&
      this.activeDwellMs >= 10_000 &&
      this.maxScrollDepth >= 0.2
    ) {
      this.exitIntentAwarded = true;
    }

    this.evaluate(nowMs, true);
  }

  dismiss(nowMs = this.clock()): void {
    if (this.state !== "PRESENTED") return;
    this.persistCooldown({ dismissedAt: nowMs }, nowMs);
    this.transitionTo("DISMISSED", nowMs);
  }

  convert(nowMs = this.clock()): void {
    if (this.state !== "PRESENTED") return;
    this.persistCooldown({ convertedAt: nowMs }, nowMs);
    this.transitionTo("CONVERTED", nowMs);
  }

  computeScore(): number {
    const h2Pts = Math.min(24, this.seenH2Ids.size * 8);
    const tablePts = Math.min(28, this.seenTableIds.size * 14);
    const calcPts =
      this.seenCalcIds.size === 0 ? 0 : this.seenCalcIds.size === 1 ? 25 : 35;
    const textPts = this.textSignalScore;
    const dwellPts = Math.min(25, Math.floor(this.activeDwellMs / 2000));
    const depthPts = Math.min(20, this.maxScrollDepth * 20);
    const exitPts = this.exitIntentAwarded ? 18 : 0;

    return Math.min(
      100,
      Math.round(
        h2Pts + tablePts + calcPts + textPts + dwellPts + depthPts + exitPts,
      ),
    );
  }

  private isActiveState(): boolean {
    return this.state === "OBSERVING" || this.state === "ARMED";
  }

  private evaluate(nowMs: number, isDesktopExitEvent: boolean): void {
    const score = this.computeScore();

    if (this.state === "OBSERVING") {
      const meetsReadiness =
        score >= this.config.triggerScore &&
        this.activeDwellMs >= this.config.minDwellMs &&
        this.maxScrollDepth >= this.config.minScrollDepth;

      if (meetsReadiness) {
        this.transitionTo("ARMED", nowMs);
      }
    }

    if (this.state === "ARMED") {
      const speed = this.ringBuffer.getSpeedPxPerSec(
        nowMs,
        this.config.velocityStaleWindowMs,
      );

      if (speed > this.config.fastSkimVelocityPxPerSec) {
        return;
      }

      const isCalm = speed <= this.config.calmVelocityPxPerSec;
      const pauseElapsed =
        this.lastScrollAtMs === null ||
        nowMs - this.lastScrollAtMs >= this.config.pauseConfirmMs;
      const recoveredFromSkim =
        this.lastFastSkimAtMs === null ||
        nowMs - this.lastFastSkimAtMs >= this.config.fastSkimRecoveryMs;

      if ((isCalm && pauseElapsed && recoveredFromSkim) || isDesktopExitEvent) {
        this.sessionStorage.setItem(this.config.sessionKey, String(nowMs));
        this.transitionTo("PRESENTED", nowMs);
      }
    }
  }

  private transitionTo(nextState: ReadingIntentState, nowMs: number): void {
    if (this.state === nextState) return;
    this.state = nextState;
    this.cachedSnapshot = this.buildSnapshot(nowMs);
    for (const listener of this.listeners) {
      listener();
    }
  }

  private buildSnapshot(nowMs: number): ReadingIntentSnapshot {
    return {
      state: this.state,
      score: this.computeScore(),
      activeDwellMs: this.activeDwellMs,
      maxScrollDepth: this.maxScrollDepth,
      speedPxPerSec: this.ringBuffer.getSpeedPxPerSec(
        nowMs,
        this.config.velocityStaleWindowMs,
      ),
      signedVelocityPxPerSec: this.ringBuffer.getSignedVelocityPxPerSec(
        nowMs,
        this.config.velocityStaleWindowMs,
      ),
    };
  }

  private isCooldownActive(nowMs: number): boolean {
    if (this.sessionStorage.getItem(this.config.sessionKey) !== null) {
      return true;
    }

    const raw = this.persistentStorage.getItem(this.config.storageKey);
    if (!raw) return false;

    try {
      const parsed = JSON.parse(raw) as PersistedCooldownRecord;
      if (
        typeof parsed.dismissedAt === "number" &&
        nowMs >= parsed.dismissedAt &&
        nowMs - parsed.dismissedAt < this.config.dismissCooldownMs
      ) {
        return true;
      }
      if (
        typeof parsed.convertedAt === "number" &&
        nowMs >= parsed.convertedAt &&
        nowMs - parsed.convertedAt < this.config.convertCooldownMs
      ) {
        return true;
      }
    } catch {
      return false;
    }

    return false;
  }

  private persistCooldown(patch: PersistedCooldownRecord, nowMs: number): void {
    this.sessionStorage.setItem(this.config.sessionKey, String(nowMs));
    let existing: PersistedCooldownRecord = {};
    const raw = this.persistentStorage.getItem(this.config.storageKey);
    if (raw) {
      try {
        existing = JSON.parse(raw) as PersistedCooldownRecord;
      } catch {
        existing = {};
      }
    }
    this.persistentStorage.setItem(
      this.config.storageKey,
      JSON.stringify({ ...existing, ...patch }),
    );
  }
}

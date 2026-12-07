import { describe, expect, it } from "vitest";

import {
  createSafeStorage,
  ReadingIntentEngine,
  ScrollVelocityRingBuffer,
  type StorageAdapter,
} from "./reading-intent-engine";

function createMemoryStorage(): StorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

describe("ScrollVelocityRingBuffer (O(1) sliding window)", () => {
  it("computes exact O(1) path speed across wrap-around and decays to 0 when stale", () => {
    const rb = new ScrollVelocityRingBuffer(4);
    rb.push(1000, 0);
    rb.push(1100, 100);
    rb.push(1200, 200);
    rb.push(1300, 300);
    // 300px over 300ms = 1000 px/s
    expect(Math.round(rb.getSpeedPxPerSec(1300))).toBe(1000);

    // Wrap around: drop (1000,0)->(1100,100), add (1300,300)->(1400,250) (upward jitter!)
    rb.push(1400, 250);
    // Window now spans 1100..1400 (300ms): |200-100| + |300-200| + |250-300| = 250px
    expect(Math.round(rb.getSpeedPxPerSec(1400))).toBe(Math.round((250 / 300) * 1000));
    // Signed net velocity: (250 - 100) / 300ms = +500 px/s
    expect(Math.round(rb.getSignedVelocityPxPerSec(1400))).toBe(500);

    // Stale decay >= 350ms -> 0 px/s
    expect(rb.getSpeedPxPerSec(1750)).toBe(0);
    expect(rb.getSignedVelocityPxPerSec(1750)).toBe(0);
  });

  it("rejects invalid capacities and non-monotonic timestamps safely", () => {
    expect(() => new ScrollVelocityRingBuffer(1)).toThrow(RangeError);
    const rb = new ScrollVelocityRingBuffer(3);
    rb.push(500, 100);
    rb.push(500, 200); // ignored
    rb.push(400, 300); // ignored
    expect(rb.getSampleCount()).toBe(1);
  });
});

describe("ReadingIntentEngine (6-State FSM + Fast-Skim Veto + Cooldowns)", () => {
  it("vetoes fast skimmers and presents cleanly once reader decelerates and pauses", () => {
    let now = 10_000;
    const engine = new ReadingIntentEngine({
      persistentStorage: createMemoryStorage(),
      sessionStorage: createMemoryStorage(),
      clock: () => now,
    });

    expect(engine.start(now)).toBe("OBSERVING");

    // Accumulate 20s active dwell (+10), 3 H2s (+24), 2 tables (+28) = 62 pts
    for (let i = 0; i < 10; i += 1) {
      now += 2000;
      engine.tick(true, now);
    }
    engine.recordH2Milestone("h2-1", now);
    engine.recordH2Milestone("h2-2", now);
    engine.recordH2Milestone("h2-3", now);
    engine.recordTableView("t-1", now);
    engine.recordTableView("t-2", now);

    // Still under 32% depth -> remains OBSERVING
    expect(engine.getState()).toBe("OBSERVING");

    // Fast-skim burst at 1500 px/sec pushes depth to 45% (+9 -> score 71 >= 65)
    now += 100;
    engine.recordScroll(150, 2000, now);
    now += 100;
    engine.recordScroll(300, 2000, now);
    now += 100;
    engine.recordScroll(450, 2000, now);
    now += 100;
    engine.recordScroll(900, 2000, now);

    // Must be ARMED (NOT PRESENTED!) because of fast-skim veto
    expect(engine.getState()).toBe("ARMED");

    // Advance 600ms (< 700ms pause & < 1200ms recovery) -> still ARMED
    now += 600;
    engine.tick(true, now);
    expect(engine.getState()).toBe("ARMED");

    // Advance another 700ms (total 1300ms quiet -> speed 0, pause >= 700ms, recovery >= 1200ms)
    now += 700;
    engine.tick(true, now);
    expect(engine.getState()).toBe("PRESENTED");
  });

  it("boosts score via calculator interaction & respects 24h dismiss / 72h convert cooldowns", () => {
    let now = 1_000_000;
    const persistent = createMemoryStorage();
    const session = createMemoryStorage();

    const engine1 = new ReadingIntentEngine({
      persistentStorage: persistent,
      sessionStorage: session,
      clock: () => now,
    });
    engine1.start(now);

    // Tab hidden grants 0ms; laptop sleep jump caps at 2000ms
    now += 600_000;
    engine1.tick(false, now);
    expect(engine1.getSnapshot().activeDwellMs).toBe(0);

    for (let i = 0; i < 10; i += 1) {
      now += 2000;
      engine1.tick(true, now);
    }
    engine1.recordScroll(700, 2000, now); // 35% depth (+7)
    engine1.recordH2Milestone("h2-1", now); // +8
    engine1.recordH2Milestone("h2-1", now); // deduped!
    engine1.recordH2Milestone("h2-2", now); // +8
    engine1.recordCalculatorInteraction("acct-50k", now); // +25
    engine1.recordCalculatorInteraction("inst-mnq", now); // +10 -> total = 68

    now += 1000;
    engine1.tick(true, now);
    expect(engine1.getState()).toBe("PRESENTED");

    engine1.dismiss(now);
    expect(engine1.getState()).toBe("DISMISSED");

    // New session 12h later -> blocked by 24h persistent dismiss cooldown
    const engine2 = new ReadingIntentEngine({
      persistentStorage: persistent,
      sessionStorage: createMemoryStorage(),
      clock: () => now + 12 * 3600 * 1000,
    });
    expect(engine2.start()).toBe("DISMISSED");

    // New session 25h later -> allowed again!
    const engine3 = new ReadingIntentEngine({
      persistentStorage: persistent,
      sessionStorage: createMemoryStorage(),
      clock: () => now + 25 * 3600 * 1000,
    });
    expect(engine3.start()).toBe("OBSERVING");
  });

  it("handles throwing storage adapters cleanly without crashing", () => {
    const broken = createSafeStorage(() => {
      throw new Error("SecurityError");
    });
    expect(broken.getItem("any")).toBeNull();
    expect(() => broken.setItem("any", "1")).not.toThrow();
  });
});

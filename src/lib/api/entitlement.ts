/**
 * Pack entitlement and credits. The backend ledger is the source of truth
 * (spec 3.5); the frontend only displays what this returns.
 */
import { MOCK_MODE, apiFetch, mockDelay } from "./client";
import { getDemoState } from "./mockDemo";
import { fetchPacks, TRIAL, type Tier } from "./packs";
import { mockTrialStart } from "./trial";

export type Entitlement = {
  status: "none" | "active" | "expired";
  pack: {
    id: string;
    tier: Tier;
    durationDays: number;
    startedAt: string; // ISO
    expiresAt: string; // ISO
    /** True when this is the free trial rather than a paid pack. */
    trial?: boolean;
  } | null;
  /**
   * Content units. `total` is null until pack contents are confirmed
   * (spec section 10); the UI must then avoid showing a number.
   */
  units: { total: number | null; used: number; remaining: number | null };
  /** Image credits, counted separately by the backend. */
  images?: { total: number; used: number; remaining: number };
};

/** Backend dates look like "2026-12-27 20:16:29.40688+00"; Safari can't parse that. */
export function toIso(value: string) {
  return new Date(value.replace(" ", "T").replace(/([+-]\d{2})$/, "$1:00")).toISOString();
}

type ApiEntitlement = {
  id: string;
  packId: string;
  unitsTotal: number;
  unitsUsed: number;
  unitsRemaining: number;
  imagesTotal: number;
  imagesUsed: number;
  imagesRemaining: number;
  activatedAt: string;
  expiresAt: string;
};

const DAY = 86_400_000;

function mockEntitlement(): Entitlement {
  const state = getDemoState();
  const now = Date.now();
  if (state === "none") {
    const started = mockTrialStart();
    if (started) {
      const end = started + TRIAL.days * DAY;
      const pack = { id: "trial", tier: "basic" as const, durationDays: TRIAL.days, startedAt: new Date(started).toISOString(), expiresAt: new Date(end).toISOString(), trial: true };
      return end > now
        ? { status: "active", pack, units: { total: TRIAL.credits, used: 0, remaining: TRIAL.credits } }
        : { status: "expired", pack: null, units: { total: null, used: 0, remaining: 0 } };
    }
    return { status: "none", pack: null, units: { total: null, used: 0, remaining: null } };
  }
  const daysLeft = state === "expiring" ? 2 : state === "expired" ? -3 : 19;
  const duration = 30;
  const expiresAt = now + daysLeft * DAY;
  return {
    status: state === "expired" ? "expired" : "active",
    pack: {
      id: "pro-30d",
      tier: "pro",
      durationDays: duration,
      startedAt: new Date(expiresAt - duration * DAY).toISOString(),
      expiresAt: new Date(expiresAt).toISOString(),
    },
    units: state === "expiring" ? { total: 20, used: 19, remaining: 1 } : { total: 20, used: 8, remaining: state === "expired" ? 0 : 12 },
  };
}

export async function getEntitlement(): Promise<Entitlement> {
  if (MOCK_MODE) {
    await mockDelay(450);
    return mockEntitlement();
  }
  const [credits, packs, history] = await Promise.all([
    apiFetch<{ entitlements: ApiEntitlement[] }>("/me/credits"),
    fetchPacks(),
    apiFetch<{ payments: { status: string }[] }>("/payments/history"),
  ]);
  // Several packs can be active at once; show the one that lasts longest, with all credits added up.
  const active = [...credits.entitlements].sort((a, b) => toIso(b.expiresAt).localeCompare(toIso(a.expiresAt)));
  const main = active[0];
  if (!main) {
    const paidBefore = history.payments.some((p) => p.status === "success");
    return { status: paidBefore ? "expired" : "none", pack: null, units: { total: null, used: 0, remaining: paidBefore ? 0 : null } };
  }
  const pack = packs.find((p) => p.id === main.packId);
  const sum = (k: keyof ApiEntitlement) => active.reduce((n, e) => n + (e[k] as number), 0);
  return {
    status: "active",
    pack: {
      id: pack?.code ?? main.packId,
      trial: /trial/i.test(pack?.code ?? ""),
      tier: pack?.tier ?? "basic",
      durationDays: pack?.durationDays ?? Math.round((Date.parse(toIso(main.expiresAt)) - Date.parse(toIso(main.activatedAt))) / DAY),
      startedAt: toIso(main.activatedAt),
      expiresAt: toIso(main.expiresAt),
    },
    units: { total: sum("unitsTotal"), used: sum("unitsUsed"), remaining: sum("unitsRemaining") },
    images: { total: sum("imagesTotal"), used: sum("imagesUsed"), remaining: sum("imagesRemaining") },
  };
}

export function daysLeft(expiresAt: string, now: number = Date.now()) {
  return Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now) / DAY));
}

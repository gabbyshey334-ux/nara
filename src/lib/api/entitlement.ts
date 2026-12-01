/**
 * Pack entitlement and credits. The backend ledger is the source of truth
 * (spec 3.5); the frontend only displays what this returns.
 */
import { MOCK_MODE, apiFetch, mockDelay } from "./client";
import { getDemoState } from "./mockDemo";
import type { Tier } from "./packs";

export type Entitlement = {
  status: "none" | "active" | "expired";
  pack: {
    id: string;
    tier: Tier;
    durationDays: number;
    startedAt: string; // ISO
    expiresAt: string; // ISO
  } | null;
  /**
   * Content units. `total` is null until pack contents are confirmed
   * (spec section 10); the UI must then avoid showing a number.
   */
  units: { total: number | null; used: number; remaining: number | null };
};

const DAY = 86_400_000;

function mockEntitlement(): Entitlement {
  const state = getDemoState();
  const now = Date.now();
  if (state === "none") {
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
  return apiFetch<Entitlement>("/me/entitlement");
}

export function daysLeft(expiresAt: string, now: number = Date.now()) {
  return Math.max(0, Math.ceil((new Date(expiresAt).getTime() - now) / DAY));
}

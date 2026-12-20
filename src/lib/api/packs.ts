import { apiFetch } from "./client";

/**
 * Pack pricing.
 *
 * The backend owns prices. This module is the single place the frontend
 * gets them from. Until the backend endpoint exists it returns mock data
 * matching the spec's approved price table; swap `getPacks` to call the
 * real API (e.g. GET /api/v1/packs) without touching any UI.
 */

export type Tier = "basic" | "pro";

export type Pack = {
  id: string;
  tier: Tier;
  durationDays: number;
  /** Price in whole Naira, as returned by the backend. */
  amount: number;
  currency: "NGN";
  /**
   * Credits included. A credit is used only when content is successfully
   * created; publishing uses none. `null` where not yet confirmed (Pro).
   */
  credits: number | null;
};

export const DURATIONS = [7, 14, 21, 30, 60, 90, 180, 365] as const;

const MOCK_PRICES: Record<number, { basic: number; pro: number }> = {
  7: { basic: 500, pro: 1200 },
  14: { basic: 1000, pro: 2500 },
  21: { basic: 1500, pro: 3500 },
  30: { basic: 2500, pro: 6000 },
  60: { basic: 5000, pro: 12000 },
  90: { basic: 7500, pro: 18000 },
  180: { basic: 15000, pro: 35000 },
  365: { basic: 30000, pro: 70000 },
};

/* Basic credits per duration, from the founder's brief. Pro allowances are not confirmed yet. */
const BASIC_CREDITS: Record<number, number> = { 7: 3, 14: 6, 21: 9, 30: 15, 60: 27, 90: 39, 180: 78, 365: 159 };

/** Free trial for eligible new users. The backend decides eligibility. */
export const TRIAL = { days: 14, credits: 6 } as const;

/** A pack as the backend returns it (GET /packs, public). */
export type ApiPack = {
  id: string;
  code: string;
  tier: Tier;
  durationDays: number;
  currency: "NGN";
  amount: number;
  contentUnits: number;
  imageUnits: number;
  regenerationLimit: number;
  active: boolean;
};

/** Live pack catalogue from the backend (browser or server). */
export async function fetchPacks(): Promise<ApiPack[]> {
  const res = await apiFetch<{ packs: ApiPack[] }>("/packs");
  return res.packs.filter((p) => p.active);
}

export async function getPacks(): Promise<Pack[]> {
  // TODO(backend): replace with `fetch(`${API_URL}/packs`)` once available.
  return DURATIONS.flatMap((days) =>
    (["basic", "pro"] as const).map((tier) => ({
      id: `${tier}-${days}d`,
      tier,
      durationDays: days,
      amount: MOCK_PRICES[days][tier],
      currency: "NGN" as const,
      credits: tier === "basic" ? BASIC_CREDITS[days] : null,
    })),
  );
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function formatDuration(days: number) {
  if (days === 365) return "1 year";
  return `${days} days`;
}

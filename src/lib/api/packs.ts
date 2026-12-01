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
   * Number of completed content units included. `null` until the product
   * owner confirms pack contents (spec section 10).
   */
  contentUnits: number | null;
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

export async function getPacks(): Promise<Pack[]> {
  // TODO(backend): replace with `fetch(`${API_URL}/packs`)` once available.
  return DURATIONS.flatMap((days) =>
    (["basic", "pro"] as const).map((tier) => ({
      id: `${tier}-${days}d`,
      tier,
      durationDays: days,
      amount: MOCK_PRICES[days][tier],
      currency: "NGN" as const,
      contentUnits: null,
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

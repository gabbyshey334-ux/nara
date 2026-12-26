/**
 * Free trial for new businesses: 14 days and 6 credits, no payment.
 *
 * The backend has no trial endpoint yet (checked against /api/docs.json on 27 Dec 2026).
 * Agreed shape to build against:
 *   GET  /me/trial        -> { state: "available" | "active" | "used", expiresAt?: string }
 *   POST /me/trial/start  -> same shape, state "active"
 * Once the trial is started the backend should grant a normal entitlement, so /me/credits
 * returns it like any pack and the rest of the app needs no special case.
 * Until the endpoint exists, real mode reports "pending" and the dashboard says so instead
 * of showing a button that does nothing.
 */
import { ApiError, MOCK_MODE, apiFetch, mockDelay } from "./client";
import { TRIAL } from "./packs";

export type TrialState = "available" | "active" | "used" | "pending";
export type Trial = { state: TrialState; expiresAt: string | null };

const DAY = 86_400_000;
const MOCK_KEY = "nara.mock.trial";

/** Mock mode: when the trial was started in this browser, or null. */
export function mockTrialStart(): number | null {
  const v = Number(localStorage.getItem(MOCK_KEY));
  return Number.isFinite(v) && v > 0 ? v : null;
}

function mockTrial(): Trial {
  const started = mockTrialStart();
  if (!started) return { state: "available", expiresAt: null };
  const end = started + TRIAL.days * DAY;
  return { state: end > Date.now() ? "active" : "used", expiresAt: new Date(end).toISOString() };
}

export async function getTrial(): Promise<Trial> {
  if (MOCK_MODE) {
    await mockDelay(200);
    return mockTrial();
  }
  try {
    const res = await apiFetch<{ state: Exclude<TrialState, "pending">; expiresAt?: string }>("/me/trial");
    return { state: res.state, expiresAt: res.expiresAt ?? null };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return { state: "pending", expiresAt: null };
    throw err;
  }
}

export async function startTrial(): Promise<Trial> {
  if (MOCK_MODE) {
    await mockDelay(500);
    if (!mockTrialStart()) localStorage.setItem(MOCK_KEY, String(Date.now()));
    return mockTrial();
  }
  const res = await apiFetch<{ state: Exclude<TrialState, "pending">; expiresAt?: string }>("/me/trial/start", { method: "POST" });
  return { state: res.state, expiresAt: res.expiresAt ?? null };
}

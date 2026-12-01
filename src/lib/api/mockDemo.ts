/**
 * Mock-mode only: lets the team preview dashboard states (no pack, active,
 * expiring, expired) before the backend exists. Not used when a real API
 * URL is configured.
 */
export type DemoState = "none" | "active" | "expiring" | "expired";

export const DEMO_STATES: { value: DemoState; label: string }[] = [
  { value: "none", label: "No pack" },
  { value: "active", label: "Active pack" },
  { value: "expiring", label: "Expiring soon" },
  { value: "expired", label: "Expired" },
];

const KEY = "nara.mock.demo";

export function getDemoState(): DemoState {
  return (localStorage.getItem(KEY) as DemoState | null) ?? "none";
}

export function setDemoState(s: DemoState) {
  localStorage.setItem(KEY, s);
}

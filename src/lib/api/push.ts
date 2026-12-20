/**
 * Push notifications (Web Push).
 *
 * The browser creates a subscription with the backend's public VAPID key; we
 * send it to the backend, which stores it and sends notifications from the
 * server. The private key never touches the frontend.
 *
 * Backend contract (proposed to the backend team, see docs/push-notifications.md):
 *   POST   /me/push-subscriptions          { subscription, userAgent }
 *   DELETE /me/push-subscriptions          { endpoint }
 *   POST   /me/push-subscriptions/test     sends a test notification
 *   GET    /me/notification-preferences    -> { preferences }
 *   PUT    /me/notification-preferences    { preferences }
 *
 * Real mode is only switched on when NEXT_PUBLIC_VAPID_PUBLIC_KEY is set,
 * i.e. once the backend side exists. Until then the UI says "coming soon".
 */
import { MOCK_MODE, apiFetch, mockDelay } from "./client";

export const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

/** Whether this deployment can actually deliver notifications. */
export const PUSH_AVAILABLE = MOCK_MODE || VAPID_PUBLIC_KEY !== "";

export type NotificationEvent = "story_ready" | "publish_result" | "approval_due" | "pack_expiring" | "credits_low";

export const NOTIFICATION_EVENTS: { id: NotificationEvent; label: string; detail: string }[] = [
  { id: "story_ready", label: "Your story is ready", detail: "When Nara finishes creating content" },
  { id: "publish_result", label: "Published or failed", detail: "When a post goes out, or needs attention" },
  { id: "approval_due", label: "Waiting for your approval", detail: "Before a scheduled post is due" },
  { id: "pack_expiring", label: "Pack ending soon", detail: "Two days before your pack ends" },
  { id: "credits_low", label: "Credits running low", detail: "When you have 2 credits left" },
];

export type Preferences = Record<NotificationEvent, boolean>;

export const DEFAULT_PREFERENCES: Preferences = {
  story_ready: true,
  publish_result: true,
  approval_due: true,
  pack_expiring: true,
  credits_low: true,
};

export type PushState =
  /** Browser can't do push at all. */
  | "unsupported"
  /** iPhone/iPad in a normal Safari tab: must add Nara to the home screen first. */
  | "needs_install"
  /** Backend side not ready yet. */
  | "coming_soon"
  /** The user blocked notifications in the browser. */
  | "blocked"
  | "off"
  | "on";

const MOCK_PREFS_KEY = "nara.mock.notificationPrefs";

function isIos() {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function supported() {
  return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

async function registration() {
  return (await navigator.serviceWorker.getRegistration("/")) ?? navigator.serviceWorker.register("/sw.js", { scope: "/" });
}

export async function getPushState(): Promise<PushState> {
  if (isIos() && !isStandalone()) return "needs_install";
  if (!supported()) return "unsupported";
  if (!PUSH_AVAILABLE) return "coming_soon";
  if (Notification.permission === "denied") return "blocked";
  if (Notification.permission !== "granted") return "off";
  const reg = await navigator.serviceWorker.getRegistration("/");
  if (!reg) return "off";
  if (MOCK_MODE) return localStorage.getItem("nara.mock.pushOn") === "1" ? "on" : "off";
  return (await reg.pushManager.getSubscription()) ? "on" : "off";
}

function keyToBytes(base64url: string) {
  const pad = "=".repeat((4 - (base64url.length % 4)) % 4);
  const raw = atob((base64url + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

/** Asks permission (must run from a click), subscribes and registers with the backend. */
export async function enablePush(): Promise<PushState> {
  const permission = await Notification.requestPermission();
  if (permission === "denied") return "blocked";
  if (permission !== "granted") return "off";
  const reg = await registration();
  await navigator.serviceWorker.ready;

  if (MOCK_MODE) {
    localStorage.setItem("nara.mock.pushOn", "1");
    return "on";
  }
  const sub =
    (await reg.pushManager.getSubscription()) ??
    (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(VAPID_PUBLIC_KEY) }));
  await apiFetch("/me/push-subscriptions", {
    method: "POST",
    body: JSON.stringify({ subscription: sub.toJSON(), userAgent: navigator.userAgent }),
  });
  return "on";
}

export async function disablePush(): Promise<PushState> {
  if (MOCK_MODE) {
    localStorage.removeItem("nara.mock.pushOn");
    return "off";
  }
  const reg = await navigator.serviceWorker.getRegistration("/");
  const sub = await reg?.pushManager.getSubscription();
  if (sub) {
    await apiFetch("/me/push-subscriptions", { method: "DELETE", body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {});
    await sub.unsubscribe();
  }
  return "off";
}

/** Sends a test notification to this device. */
export async function sendTestNotification(): Promise<void> {
  if (MOCK_MODE) {
    const reg = await registration();
    await reg.showNotification("Your story is ready", {
      body: "Iya Bisi's Agege Bread: “You said you'll eat just one slice…” Tap to review it.",
      icon: "/icons/icon-192.png",
      badge: "/icons/badge-96.png",
      tag: "test",
      data: { url: "/dashboard" },
    });
    return;
  }
  await apiFetch("/me/push-subscriptions/test", { method: "POST" });
}

export async function getPreferences(): Promise<Preferences> {
  if (MOCK_MODE) {
    const raw = localStorage.getItem(MOCK_PREFS_KEY);
    return raw ? { ...DEFAULT_PREFERENCES, ...(JSON.parse(raw) as Partial<Preferences>) } : DEFAULT_PREFERENCES;
  }
  const res = await apiFetch<{ preferences: Partial<Preferences> }>("/me/notification-preferences");
  return { ...DEFAULT_PREFERENCES, ...res.preferences };
}

export async function savePreferences(preferences: Preferences): Promise<void> {
  if (MOCK_MODE) {
    await mockDelay(250);
    localStorage.setItem(MOCK_PREFS_KEY, JSON.stringify(preferences));
    return;
  }
  await apiFetch("/me/notification-preferences", { method: "PUT", body: JSON.stringify({ preferences }) });
}

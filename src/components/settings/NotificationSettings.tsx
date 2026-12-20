"use client";

import { useEffect, useState } from "react";
import {
  NOTIFICATION_EVENTS,
  disablePush,
  enablePush,
  getPreferences,
  getPushState,
  savePreferences,
  sendTestNotification,
  type Preferences,
  type PushState,
} from "@/lib/api/push";

function Switch({ on, disabled, onChange, label }: { on: boolean; disabled?: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!on)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 ${on ? "bg-primary-500" : "bg-surface-2 ring-1 ring-line"}`}
    >
      <span className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
    </button>
  );
}

const MESSAGES: Partial<Record<PushState, { title: string; body: string }>> = {
  coming_soon: {
    title: "Coming soon",
    body: "Notifications on your phone or computer are being set up. We'll switch this on as soon as it's ready.",
  },
  needs_install: {
    title: "Add Nara to your home screen first",
    body: "On iPhone and iPad, notifications only work from the home screen. In Safari, tap the Share button, then “Add to Home Screen”, and open Nara from there.",
  },
  unsupported: {
    title: "Not available in this browser",
    body: "Try the latest Chrome, Edge, Firefox or Safari.",
  },
  blocked: {
    title: "Notifications are blocked",
    body: "You blocked notifications for Nara earlier. Allow them in your browser's site settings (the icon next to the address bar), then come back here.",
  },
};

export function NotificationSettings() {
  const [state, setState] = useState<PushState | null>(null);
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    getPushState().then(setState);
  }, []);

  useEffect(() => {
    if (state === "on" && !prefs) getPreferences().then(setPrefs).catch(() => setNote("We couldn't load your notification choices."));
  }, [state, prefs]);

  async function toggle(next: boolean) {
    setBusy(true);
    setNote(null);
    try {
      setState(next ? await enablePush() : await disablePush());
    } catch {
      setNote(next ? "We couldn't turn on notifications. Please try again." : "We couldn't turn off notifications. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function test() {
    setNote(null);
    try {
      await sendTestNotification();
      setNote("Test sent. It should appear in a few seconds.");
    } catch {
      setNote("We couldn't send a test notification. Please try again.");
    }
  }

  async function setPref(id: keyof Preferences, value: boolean) {
    if (!prefs) return;
    const next = { ...prefs, [id]: value };
    setPrefs(next);
    try {
      await savePreferences(next);
    } catch {
      setPrefs(prefs);
      setNote("We couldn't save that change. Please try again.");
    }
  }

  const message = state ? MESSAGES[state] : null;
  const canToggle = state === "on" || state === "off";

  return (
    <section aria-labelledby="notif-title" className="rounded-2xl bg-white p-6 ring-1 ring-line sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="notif-title" className="text-[20px] font-bold text-navy">
            Notifications
          </h2>
          <p className="mt-1 max-w-[460px] text-[15px] text-body">Get a notification on this phone or computer when something needs you, even when Nara isn&apos;t open.</p>
        </div>
        {state === null ? (
          <span className="mt-1 h-7 w-12 animate-pulse rounded-full bg-surface-2" aria-hidden="true" />
        ) : (
          <Switch on={state === "on"} disabled={!canToggle || busy} onChange={toggle} label="Notifications on this device" />
        )}
      </div>

      {message && (
        <div className={`mt-5 rounded-xl p-4 text-[14px] leading-relaxed ${state === "coming_soon" ? "bg-accent-soft text-navy ring-1 ring-accent" : "bg-surface text-body ring-1 ring-line"}`}>
          <p className="font-semibold text-navy">{message.title}</p>
          <p className="mt-1">{message.body}</p>
        </div>
      )}

      {state === "on" && (
        <>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {NOTIFICATION_EVENTS.map((ev) => (
              <li key={ev.id} className="flex items-center justify-between gap-4 py-3.5">
                <div>
                  <p className="text-[15px] font-medium text-navy">{ev.label}</p>
                  <p className="text-[13px] text-muted">{ev.detail}</p>
                </div>
                <Switch on={prefs?.[ev.id] ?? true} disabled={!prefs} onChange={(v) => setPref(ev.id, v)} label={ev.label} />
              </li>
            ))}
          </ul>
          <button type="button" onClick={test} className="mt-5 h-10 rounded-xl px-4 text-[14px] font-medium text-navy ring-1 ring-line hover:bg-surface">
            Send a test notification
          </button>
        </>
      )}

      {note && (
        <p role="status" className="mt-4 text-[14px] text-body">
          {note}
        </p>
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/app/StatusBadge";
import { PLATFORMS } from "@/components/icons/social";
import { approveContent, retryPublish, timeAgo, whenLabel, type Connection, type ContentItem } from "@/lib/api/content";
import { PostPreview } from "./PostPreview";

/** Value for <input type="datetime-local"> in the user's own time zone. */
function toLocalInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function StoryDrawer({
  item,
  businessName,
  now,
  connections,
  onClose,
  onUpdated,
  notify,
}: {
  item: ContentItem | null;
  businessName: string;
  now: number;
  connections: Connection[];
  onClose: () => void;
  onUpdated: (item: ContentItem) => void;
  notify: (message: string) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <button type="button" aria-label="Close preview" tabIndex={-1} onClick={onClose} className="absolute inset-0 animate-[fadeIn_.2s_ease] bg-ink/40 backdrop-blur-[2px]" />
      <div className="relative flex max-h-[92dvh] w-full animate-[sheetUp_.28s_cubic-bezier(.2,.8,.2,1)] flex-col rounded-t-3xl bg-card shadow-2xl sm:max-h-none sm:w-[480px] sm:animate-[drawerIn_.28s_cubic-bezier(.2,.8,.2,1)] sm:rounded-none sm:rounded-l-3xl">
        <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-line sm:hidden" />
        <StoryPanelHeader item={item} onClose={onClose} closeRef={closeRef} />

        {/* key: reset form state when another story opens */}
        <StoryPanelBody key={item.id} item={item} businessName={businessName} now={now} connections={connections} onUpdated={onUpdated} notify={notify} />
      </div>
    </div>
  );
}

export function StoryPanelHeader({
  item,
  onClose,
  closeRef,
}: {
  item: ContentItem;
  onClose?: () => void;
  closeRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <header className="flex items-center gap-3 border-b border-line px-5 py-4">
      <div className="min-w-0 flex-1">
        <p id="drawer-title" className="truncate text-[16px] font-medium text-navy">{item.hook}</p>
        <div className="mt-1 flex items-center gap-2">
          <StatusBadge status={item.status} />
          <span className="text-[12px] text-muted">{PLATFORMS[item.platform].name} · {item.format}</span>
        </div>
      </div>
      {onClose && (
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-lg text-body hover:bg-surface-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </header>
  );
}

export type StoryApi = {
  approve: (id: string, opts?: { scheduleFor?: string }) => Promise<ContentItem>;
  retry: (id: string) => Promise<ContentItem>;
};

const REAL_API: StoryApi = { approve: approveContent, retry: retryPublish };

export function StoryPanelBody({
  item,
  businessName,
  now,
  connections,
  onUpdated,
  notify,
  api = REAL_API,
}: {
  item: ContentItem;
  businessName: string;
  now: number;
  connections: Connection[];
  onUpdated: (item: ContentItem) => void;
  notify: (message: string) => void;
  /** Swappable so the landing page can run the same panel without calling the backend. */
  api?: StoryApi;
}) {
  const [mode, setMode] = useState<"now" | "schedule">(item.scheduledFor ? "schedule" : "now");
  const [when, setWhen] = useState(item.scheduledFor ? toLocalInput(item.scheduledFor) : toLocalInput(new Date(now + 86_400_000).toISOString()));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const conn = connections.find((c) => c.platform === item.platform);
  const needsReconnect = conn?.status === "needs_reconnect";
  const download = item.publishMode === "download";
  const caption = [item.hook, item.body, item.cta].filter(Boolean).join("\n\n");

  async function run(action: () => Promise<ContentItem>, done: (c: ContentItem) => string) {
    setBusy(true);
    setError(null);
    try {
      const updated = await action();
      onUpdated(updated);
      notify(done(updated));
    } catch {
      setError(navigator.onLine ? "That didn't work. Nothing was posted. Please try again." : "You're offline. Nothing was posted. Reconnect and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(caption);
      notify("Caption copied");
    } catch {
      notify("Couldn't copy. Select the text and copy it yourself.");
    }
  }

  const approveLabel = download ? "Approve" : mode === "schedule" ? "Approve and schedule" : "Approve and publish now";

  return (
    <>
      <div className="flex-1 overflow-y-auto px-5 py-5">
        <div className="mx-auto max-w-[340px]">
          <PostPreview item={item} businessName={businessName} />
        </div>

        {item.status === "failed" && item.error && (
          <p role="alert" className="mt-5 rounded-xl border border-danger/20 bg-danger-50 px-4 py-3 text-[13px] text-danger">
            {item.error}
          </p>
        )}

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-surface p-4 text-[13px]">
          {[
            ["Product", item.productName],
            ["Goal", item.objective],
            ["Goes to", download ? "You post it yourself" : item.account ?? "Not connected"],
            ["Created", timeAgo(item.createdAt, now)],
            ...(item.publishedAt ? [["Published", whenLabel(item.publishedAt, now)]] : []),
            ...(item.status === "scheduled" && item.scheduledFor ? [["Posts", whenLabel(item.scheduledFor, now)]] : []),
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[10px] tracking-wide text-muted uppercase">{k}</dt>
              <dd className="mt-0.5 font-medium text-navy">{v}</dd>
            </div>
          ))}
        </dl>

        {item.status === "ready_for_approval" && !download && (
          <fieldset className="mt-5">
            <legend className="text-[14px] font-medium text-navy">When should it go out?</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["now", "schedule"] as const).map((m) => (
                <label key={m} className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-[13px] transition-colors ${mode === m ? "border-primary-500 bg-primary-50 text-navy" : "border-line text-body hover:border-primary-200"}`}>
                  <input type="radio" name="when" value={m} checked={mode === m} onChange={() => setMode(m)} className="accent-[var(--primary)]" />
                  {m === "now" ? "Publish now" : "Schedule"}
                </label>
              ))}
            </div>
            {mode === "schedule" && (
              <label className="mt-2 block">
                <span className="sr-only">Date and time</span>
                <input
                  type="datetime-local"
                  value={when}
                  min={toLocalInput(new Date(now).toISOString())}
                  onChange={(e) => setWhen(e.target.value)}
                  className="h-11 w-full rounded-xl border border-line px-3 text-[14px] text-navy outline-none focus:border-primary-400"
                />
              </label>
            )}
            {needsReconnect && (
              <p className="mt-2 text-[12px] text-danger">
                {PLATFORMS[item.platform].name} needs reconnecting before Nara can post.{" "}
                <Link href="/settings" className="font-medium underline">Reconnect</Link>
              </p>
            )}
          </fieldset>
        )}
        {item.status === "ready_for_approval" && download && (
          <p className="mt-5 rounded-xl bg-primary-50 px-4 py-3 text-[13px] text-primary-700">
            {PLATFORMS[item.platform].name} doesn&apos;t allow posting from apps. After you approve, download it and post it yourself.
          </p>
        )}

        {error && (
          <p role="alert" className="mt-4 text-[13px] text-danger">{error}</p>
        )}
      </div>

      <footer className="grid grid-cols-2 gap-2 border-t border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] [&>*:only-child]:col-span-2 [&>*:last-child:nth-child(2)]:col-span-2">
        {item.status === "ready_for_approval" && (
          <button
            type="button"
            disabled={busy || (!download && needsReconnect) || (mode === "schedule" && !when)}
            onClick={() =>
              run(
                () => api.approve(item.id, mode === "schedule" && !download ? { scheduleFor: new Date(when).toISOString() } : {}),
                (c) => (c.status === "published" ? "Published" : c.status === "scheduled" ? `Scheduled for ${whenLabel(c.scheduledFor!, Date.now())}` : "Approved. Ready to download."),
              )
            }
            className="col-span-2 h-11 rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Working…" : approveLabel}
          </button>
        )}
        {item.status === "failed" && (
          needsReconnect ? (
            <Link href="/settings" className="col-span-2 flex h-11 items-center justify-center rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white hover:bg-primary-600">
              Reconnect {PLATFORMS[item.platform].name}
            </Link>
          ) : (
            <button type="button" disabled={busy} onClick={() => run(() => api.retry(item.id), () => "Published")} className="col-span-2 h-11 rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white hover:bg-primary-600 disabled:opacity-50">
              {busy ? "Trying again…" : "Try again"}
            </button>
          )
        )}
        {item.status === "draft" && (
          <Link href={`/create?draft=${item.id}`} className="col-span-2 flex h-11 items-center justify-center rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white hover:bg-primary-600">
            Continue editing
          </Link>
        )}
        <button type="button" onClick={copyCaption} className="h-11 rounded-xl border border-line px-4 text-[14px] font-medium text-navy hover:bg-surface">
          Copy caption
        </button>
        {(item.status === "ready_for_approval" || item.status === "approved") && (
          <Link href={`/create?draft=${item.id}`} className="flex h-11 items-center justify-center rounded-xl border border-line px-4 text-[14px] font-medium text-navy hover:bg-surface">
            Edit
          </Link>
        )}
      </footer>
    </>
  );
}

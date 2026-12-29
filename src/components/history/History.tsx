"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/components/app/AppShell";
import { StoryDrawer } from "@/components/dashboard/StoryDrawer";
import { RecentStories } from "@/components/dashboard/widgets";
import { getConnections, listContent, type Connection, type ContentItem } from "@/lib/api/content";

type Loaded = { items: ContentItem[]; connections: Connection[]; now: number };

export function History() {
  const { profile } = useSession();
  const [data, setData] = useState<Loaded | null>(null);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([listContent({ limit: 500 }), getConnections()])
      .then(([items, connections]) => !cancelled && setData({ items, connections, now: Date.now() }))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((message: string) => setToast({ id: Date.now(), message }), []);
  const close = useCallback(() => setOpenId(null), []);
  const open = useCallback((c: ContentItem) => setOpenId(c.id), []);
  const onUpdated = useCallback((c: ContentItem) => setData((d) => d && { ...d, items: d.items.map((x) => (x.id === c.id ? c : x)) }), []);

  return (
    <div className="mx-auto max-w-[1000px]">
      <h1 className="text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Content History</h1>
      <p className="mt-3 text-base leading-relaxed text-body">Every story you&apos;ve made. They stay here even after your pack ends.</p>

      <div className="mt-6">
        {error ? (
          <div className="rounded-2xl border border-danger/20 bg-danger-50 p-6 text-center" role="alert">
            <p className="font-medium text-danger">We couldn&apos;t load your stories.</p>
            <button
              type="button"
              onClick={() => {
                setError(false);
                setData(null);
                setReloadKey((k) => k + 1);
              }}
              className="mt-4 h-10 rounded-lg bg-primary-500 px-4 text-sm font-medium text-white hover:bg-primary-600"
            >
              Try again
            </button>
          </div>
        ) : !data ? (
          <div className="space-y-3" aria-busy="true" aria-label="Loading stories">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-2xl bg-surface-2" />
            ))}
          </div>
        ) : (
          <RecentStories
            items={data.items}
            businessName={profile.businessName}
            now={data.now}
            onOpen={open}
            showAll
            emptyAction={{ href: "/create", label: "Create a story", text: "You haven't made any stories yet." }}
          />
        )}
      </div>

      {data && (
        <StoryDrawer
          item={data.items.find((c) => c.id === openId) ?? null}
          businessName={profile.businessName}
          now={data.now}
          connections={data.connections}
          onClose={close}
          onUpdated={onUpdated}
          notify={notify}
        />
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
        {toast && <p key={toast.id} className="animate-[toastIn_.25s_ease] rounded-xl bg-ink px-4 py-3 text-[14px] text-white shadow-xl">{toast.message}</p>}
      </div>
    </div>
  );
}

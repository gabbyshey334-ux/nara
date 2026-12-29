"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/components/app/AppShell";
import { MOCK_MODE } from "@/lib/api/client";
import {
  getActivity,
  getConnections,
  listContent,
  resetMockContent,
  type ActivityDay,
  type Connection,
  type ContentItem,
} from "@/lib/api/content";
import { daysLeft, getEntitlement, type Entitlement } from "@/lib/api/entitlement";
import { DEMO_STATES, getDemoState, setDemoState, type DemoState } from "@/lib/api/mockDemo";
import { StreakCard } from "@/components/streak/StreakCard";
import { getTrial, type Trial } from "@/lib/api/trial";
import { StoryDrawer } from "./StoryDrawer";
import { TrialCard } from "./TrialCard";
import {
  ActivityChart,
  ApprovalQueue,
  BrandMemoryCard,
  ChannelsCard,
  NextSteps,
  QuickCreate,
  RecentStories,
  StatTiles,
  WeekPlanner,
  type Action,
} from "./widgets";

type Loaded = {
  entitlement: Entitlement;
  trial: Trial;
  content: ContentItem[];
  activity: ActivityDay[];
  connections: Connection[];
  now: number;
  welcome: boolean;
  pendingPack: string | null;
  demo: DemoState;
};

function greeting(now: number) {
  const h = new Date(now).getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

function nextActions(
  e: Entitlement,
  content: ContentItem[],
  hasObjections: boolean,
  now: number,
  open: (c: ContentItem) => void,
  trial: Trial,
): Action[] {
  const actions: Action[] = [];
  if (e.status === "none" && trial.state !== "used") {
    // The trial card above the tiles already covers this.
  } else if (e.pack?.trial) {
    const d = daysLeft(e.pack.expiresAt, now);
    if (d <= 3) actions.push({ title: `Free trial ends in ${d} day${d === 1 ? "" : "s"}`, body: "Choose a pack to keep creating without a break.", href: "/billing", cta: "See packs", tone: "warn" });
  } else if (e.status === "none") {
    actions.push({ title: "Choose a pack", body: "Pick how long you want Nara. Basic or Pro, paid once.", href: "/billing", cta: "See packs" });
  } else if (e.status === "expired") {
    actions.push({ title: "Your pack has ended", body: "Your stories are saved. Renew to keep creating.", href: "/billing", cta: "Renew", tone: "danger" });
  } else if (e.pack && daysLeft(e.pack.expiresAt, now) <= 3) {
    const d = daysLeft(e.pack.expiresAt, now);
    actions.push({ title: `Pack ends in ${d} day${d === 1 ? "" : "s"}`, body: "Use your remaining stories or extend now.", href: "/billing", cta: "Extend", tone: "warn" });
  }
  const failed = content.filter((c) => c.status === "failed");
  if (failed.length) {
    actions.push({ title: `${failed.length} post${failed.length === 1 ? "" : "s"} didn't publish`, body: "See what went wrong and fix it.", onClick: () => open(failed[0]), cta: "Fix", tone: "danger" });
  }
  const waiting = content.filter((c) => c.status === "ready_for_approval");
  if (waiting.length) {
    actions.push({ title: `Approve ${waiting.length} stor${waiting.length === 1 ? "y" : "ies"}`, body: "Check each post before it goes out.", onClick: () => open(waiting[0]), cta: "Review" });
  }
  if (e.status === "active" && content.length === 0) {
    actions.push({ title: "Create your first story", body: "Pick a product and a goal. Nara does the rest.", href: "/create", cta: "Start" });
  }
  if (!hasObjections) {
    actions.push({ title: "Tell Nara why customers hesitate", body: "Stories get better when Nara can answer doubts.", href: "/brand-memory", cta: "Add" });
  }
  return actions.slice(0, 3);
}

export function Dashboard() {
  const { user, profile } = useSession();
  const [data, setData] = useState<Loaded | null>(null);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [entitlement, trial, content, activity, connections] = await Promise.all([
          getEntitlement(),
          getTrial(),
          listContent({ limit: 50 }),
          getActivity(14),
          getConnections(),
        ]);
        if (cancelled) return;
        setData({
          entitlement,
          trial,
          content,
          activity,
          connections,
          now: Date.now(),
          welcome: new URLSearchParams(window.location.search).has("welcome"),
          pendingPack: sessionStorage.getItem("nara.pendingPack"),
          demo: MOCK_MODE ? getDemoState() : "none",
        });
      } catch {
        if (!cancelled) setError(true);
      }
    })();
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

  const reload = () => {
    setError(false);
    setData(null);
    setReloadKey((k) => k + 1);
  };

  if (error) {
    return (
      <div className="mx-auto max-w-[560px] rounded-2xl border border-danger/20 bg-danger-50 p-6 text-center" role="alert">
        <p className="font-medium text-danger">We couldn&apos;t load your dashboard.</p>
        <p className="mt-1 text-sm text-body">Check your connection and try again.</p>
        <button type="button" onClick={reload} className="mt-4 h-10 rounded-lg bg-primary-500 px-4 text-sm font-medium text-white hover:bg-primary-600">
          Try again
        </button>
      </div>
    );
  }

  if (!data) return <DashboardSkeleton />;

  const { entitlement: e, content, activity, connections, now } = data;
  const canCreate = e.status === "active" && e.units.remaining !== 0;
  const actions = nextActions(e, content, profile.objections.trim().length > 0, now, open, data.trial);
  const openItem = content.find((c) => c.id === openId) ?? null;
  const firstWaiting = content.find((c) => c.status === "ready_for_approval");

  const onUpdated = (updated: ContentItem) =>
    setData((d) => (d ? { ...d, content: d.content.map((c) => (c.id === updated.id ? updated : c)) } : d));

  return (
    <div className="mx-auto max-w-[1240px]">
      {data.welcome && (
        <p role="status" className="mb-6 rounded-xl bg-primary-50 px-4 py-3 text-[15px] text-primary-700">
          Your brand profile is saved. Nara is ready to write for {profile.businessName}.
        </p>
      )}
      {data.pendingPack && e.status !== "active" && (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-primary-200 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-navy">You picked a pack before signing in. Ready to finish buying it?</p>
          <Link href={`/billing?pack=${encodeURIComponent(data.pendingPack)}`} className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary-500 px-4 text-sm font-medium text-white hover:bg-primary-600">
            Continue to checkout
          </Link>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-body">
            {greeting(now)}, {user.name.split(" ")[0]}
          </p>
          <h1 className="mt-1 text-[30px] leading-tight font-medium tracking-[-1px] text-navy sm:text-[38px]">{profile.businessName}</h1>
        </div>
        <Link
          href={canCreate ? "/create" : "/billing"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 text-base font-medium text-white shadow-[0_10px_24px_-12px_rgba(59,130,246,0.8)] transition-colors hover:bg-primary-600"
        >
          {canCreate ? (
            <>
              <span aria-hidden="true" className="text-xl leading-none">+</span> Create Content
            </>
          ) : e.status === "active" ? (
            "Get more stories"
          ) : data.trial.state === "available" || data.trial.state === "pending" ? (
            "See packs"
          ) : (
            "Choose a pack"
          )}
        </Link>
      </div>

      {e.status !== "active" && !(e.status === "expired" && data.trial.state !== "used") && (
        <div className="mt-7">
          <TrialCard trial={data.trial} onStarted={reload} />
        </div>
      )}

      <div className="mt-7">
        <StatTiles entitlement={e} content={content} activity={activity} now={now} onReview={firstWaiting ? () => open(firstWaiting) : undefined} />
      </div>

      {actions.length > 0 && (
        <div className="mt-4">
          <NextSteps actions={actions} />
        </div>
      )}

      {content.length === 0 ? (
        <div className="mt-4">
          <GettingStarted businessName={profile.businessName} hasPlan={e.status === "active"} canCreate={canCreate} />
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <ActivityChart activity={activity} />
          <ApprovalQueue items={content} businessName={profile.businessName} now={now} onOpen={open} />
        </div>
      )}

      {content.length > 0 && (
        <div className="mt-4">
          <WeekPlanner items={content} now={now} onOpen={open} />
        </div>
      )}

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <RecentStories
          items={content}
          businessName={profile.businessName}
          now={now}
          onOpen={open}
          emptyAction={
            canCreate
              ? { href: "/create", label: "Create your first story", text: "Your saved stories will show up here." }
              : { href: "/billing", label: "Choose a pack", text: "Once you have a pack, the stories you create show up here." }
          }
        />
        <div className="flex flex-col gap-4">
          <StreakCard userId={user.id} content={content} now={now} />
          <QuickCreate profile={profile} canCreate={canCreate} />
          <ChannelsCard connections={connections} items={content} profilePlatforms={profile.platforms} tier={e.pack?.tier ?? null} />
        </div>
      </div>

      <div className="mt-4">
        <BrandMemoryCard profile={profile} wide />
      </div>

      {MOCK_MODE && (
        <DemoSwitcher
          value={data.demo}
          onChange={(s) => {
            setDemoState(s);
            resetMockContent();
            reload();
          }}
        />
      )}

      <StoryDrawer
        item={openItem}
        businessName={profile.businessName}
        now={now}
        connections={connections}
        onClose={close}
        onUpdated={onUpdated}
        notify={notify}
      />

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
        {toast && (
          <p key={toast.id} className="animate-[toastIn_.25s_ease] rounded-xl bg-ink px-4 py-3 text-[14px] text-white shadow-xl">
            {toast.message}
          </p>
        )}
      </div>
    </div>
  );
}

/** First-visit overview: what is done, and the one thing to do next. Shown until the first story exists. */
function GettingStarted({ businessName, hasPlan, canCreate }: { businessName: string; hasPlan: boolean; canCreate: boolean }) {
  const steps = [
    { title: "Brand Memory saved", body: `Nara knows ${businessName}. You can update it any time.`, done: true, href: "/brand-memory", cta: "Review" },
    { title: hasPlan ? "Your plan is active" : "Start your free trial or choose a plan", body: hasPlan ? "You are ready to create." : "You need a trial or a plan before Nara can write for you.", done: hasPlan, href: "/billing", cta: hasPlan ? "My Plan" : "See plans" },
    { title: "Create your first story", body: "Pick a product and what the post should do. It takes under a minute.", done: false, href: canCreate ? "/create" : null, cta: "Create Content" },
  ];
  const next = steps.findIndex((s) => !s.done);
  return (
    <section aria-labelledby="start-title" className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <h2 id="start-title" className="text-[20px] font-medium tracking-[-0.3px] text-navy">Get your first story out</h2>
      <p className="mt-1 text-[15px] text-body">Three steps. Your activity and posts to approve will show here once you have created something.</p>
      <ol className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className={`flex flex-col rounded-2xl bg-card p-5 ring-1 ${i === next ? "ring-primary-400" : "ring-line"}`}>
            <span className={`grid size-8 place-items-center rounded-full text-[13px] font-semibold ${s.done ? "bg-success-50 text-success" : i === next ? "bg-primary-500 text-white" : "bg-surface-2 text-muted"}`}>
              {s.done ? "✓" : i + 1}
            </span>
            <p className="mt-3 text-[16px] font-medium text-navy">{s.title}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-body">{s.body}</p>
            <div className="mt-auto pt-4">
              {s.href ? (
                <Link
                  href={s.href}
                  className={`inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium transition-colors ${i === next ? "bg-primary-500 text-white hover:bg-primary-600" : "text-primary-600 ring-1 ring-line hover:bg-surface"}`}
                >
                  {s.cta}
                </Link>
              ) : (
                <p className="text-[13px] text-muted">Available once your plan is active.</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function DemoSwitcher({ value, onChange }: { value: DemoState; onChange: (s: DemoState) => void }) {
  return (
    <aside className="mt-10 rounded-xl border border-dashed border-line p-4">
      <p className="font-mono text-[11px] text-muted uppercase">Preview mode · mock data only</p>
      <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Preview account state">
        {DEMO_STATES.map((s) => (
          <button
            key={s.value}
            type="button"
            role="radio"
            aria-checked={value === s.value}
            onClick={() => onChange(s.value)}
            className={`h-9 rounded-lg px-3 text-sm ${value === s.value ? "bg-ink text-white" : "bg-surface text-body hover:text-navy"}`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </aside>
  );
}

function DashboardSkeleton() {
  const block = "animate-pulse rounded-2xl bg-surface-2";
  return (
    <div className="mx-auto max-w-[1240px] space-y-4" aria-busy="true" aria-label="Loading dashboard">
      <div className="h-16 w-1/2 animate-pulse rounded-xl bg-surface-2" />
      <div className="grid grid-cols-2 gap-4 pt-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-32 ${block}`} />
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className={`h-72 ${block}`} />
        <div className={`h-72 ${block}`} />
      </div>
      <div className={`h-52 ${block}`} />
    </div>
  );
}

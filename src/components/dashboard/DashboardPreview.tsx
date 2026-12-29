"use client";

/*
 * Landing-page previews built from the real dashboard components with the sample business.
 * They render after mount because dates are shown in the visitor's own time zone.
 */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { NAV, SoonTag } from "@/components/app/AppShell";
import { NaraLogo } from "@/components/ui";
import type { ContentItem } from "@/lib/api/content";
import { SAMPLE_ACTIVITY, SAMPLE_CONNECTIONS, SAMPLE_CONTENT, SAMPLE_ENTITLEMENT, SAMPLE_NOW, SAMPLE_PROFILE } from "@/lib/api/sample";
import { PostPreview } from "./PostPreview";
import { StoryPanelBody, StoryPanelHeader, type StoryApi } from "./StoryDrawer";
import { ActivityChart, ApprovalQueue, BrandMemoryCard, QuickCreate, StatTiles } from "./widgets";

const noop = () => () => {};
function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}

export function sampleItem(id: string) {
  return SAMPLE_CONTENT.find((c) => c.id === id)!;
}

/**
 * Renders children at a fixed design width and scales them down to fit the container.
 * Without `height`, the frame takes the content's own height.
 */
export function ScaledFrame({ width, height, children, className = "" }: { width: number; height?: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [contentHeight, setContentHeight] = useState(height ?? 0);
  const mounted = useMounted();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  useEffect(() => {
    const el = inner.current;
    if (height || !el) return;
    const ro = new ResizeObserver(() => setContentHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [height, mounted, scale]);

  const style = height ? { aspectRatio: `${width} / ${height}` } : { height: contentHeight * scale || 360 };

  return (
    <div ref={ref} className={`relative w-full ${className}`} style={style}>
      {mounted && scale > 0 && (
        <div ref={inner} inert className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
          {children}
        </div>
      )}
    </div>
  );
}

/** The real dashboard home, as a signed-in Sunrise Bakehouse would see it. */
export function DashboardPreview({ frameClassName = "overflow-hidden rounded-2xl border border-white/60 bg-card shadow-[0_40px_100px_-40px_rgba(24,59,102,0.6)]" }: { frameClassName?: string }) {
  return (
    <ScaledFrame width={1280} height={820} className={frameClassName}>
      <div className="grid h-full grid-cols-[232px_1fr] bg-card text-left">
        <aside className="flex flex-col border-r border-line bg-surface px-4 py-5">
          <span className="px-2">
            <NaraLogo />
          </span>
          <span className="mt-7 flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-500 text-[15px] font-medium text-white">
            <span aria-hidden="true" className="text-lg leading-none">+</span> Create Content
          </span>
          <nav className="mt-6 flex flex-col gap-1">
            {NAV.filter((n) => n.href !== "/create").map((n, i) => (
              <span key={n.href} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] ${i === 0 ? "bg-card font-medium text-navy shadow-[0_1px_0_var(--line)]" : "text-body"}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className={i === 0 ? "text-primary-500" : ""}>
                  {n.svg}
                </svg>
                {n.label}
                {n.soon && <SoonTag />}
              </span>
            ))}
          </nav>
        </aside>
        <div className="overflow-hidden px-8 py-7">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-body">Good morning, Ada</p>
              <h2 className="mt-1 text-[34px] leading-tight font-medium tracking-[-1px] text-navy">{SAMPLE_PROFILE.businessName}</h2>
            </div>
            <span className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary-500 px-5 font-medium text-white">
              <span aria-hidden="true" className="text-xl leading-none">+</span> Create a story
            </span>
          </div>
          <div className="mt-6">
            <StatTiles entitlement={SAMPLE_ENTITLEMENT} content={SAMPLE_CONTENT} activity={SAMPLE_ACTIVITY} now={SAMPLE_NOW} onReview={() => {}} />
          </div>
          <div className="mt-4 grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-4">
            <ActivityChart activity={SAMPLE_ACTIVITY} />
            <ApprovalQueue items={SAMPLE_CONTENT} businessName={SAMPLE_PROFILE.businessName} now={SAMPLE_NOW} onOpen={() => {}} />
          </div>
        </div>
      </div>
    </ScaledFrame>
  );
}

/** The dashboard home as it looks on a phone: no sidebar, stats and the approval queue. */
export function DashboardPreviewMobile({ height, frameClassName = "overflow-hidden rounded-[26px] border border-white/60 bg-card shadow-[0_30px_80px_-30px_rgba(24,59,102,0.6)]" }: { height?: number; frameClassName?: string }) {
  return (
    <ScaledFrame width={420} height={height} className={frameClassName}>
      <div className={`bg-card px-4 pb-5 text-left ${height ? "h-full pt-12" : "pt-4"}`}>
        <div className="flex items-center justify-between">
          <NaraLogo className="h-6" />
          <span className="grid size-8 place-items-center rounded-full bg-primary-50 text-[12px] font-semibold text-primary-700">AD</span>
        </div>
        <p className="mt-5 text-[14px] text-body">Good morning, Ada</p>
        <h2 className="mt-0.5 text-[26px] leading-tight font-medium tracking-[-0.8px] text-navy">{SAMPLE_PROFILE.businessName}</h2>
        <div className="mt-4">
          <StatTiles entitlement={SAMPLE_ENTITLEMENT} content={SAMPLE_CONTENT} activity={SAMPLE_ACTIVITY} now={SAMPLE_NOW} onReview={() => {}} />
        </div>
        <div className="mt-3">
          <ApprovalQueue items={SAMPLE_CONTENT} businessName={SAMPLE_PROFILE.businessName} now={SAMPLE_NOW} limit={2} onOpen={() => {}} />
        </div>
      </div>
    </ScaledFrame>
  );
}

/** Post preview exactly as the dashboard shows it before approval. */
export function SamplePost({ id, className = "" }: { id: string; className?: string }) {
  return <PostPreview item={sampleItem(id)} businessName={SAMPLE_PROFILE.businessName} className={className} />;
}

export function SampleBrandMemory() {
  return <BrandMemoryCard profile={SAMPLE_PROFILE} editable={false} />;
}

export function SampleQuickCreate() {
  return <QuickCreate profile={SAMPLE_PROFILE} canCreate assets={{ logo: true, product: true, reference: false }} />;
}

export function SampleApprovalQueue({ limit = 3 }: { limit?: number }) {
  const mounted = useMounted();
  if (!mounted) return <div className="h-[300px] w-full rounded-2xl bg-card/70" />;
  return (
    <div inert className="w-full">
      <ApprovalQueue items={SAMPLE_CONTENT} businessName={SAMPLE_PROFILE.businessName} now={SAMPLE_NOW} limit={limit} onOpen={() => {}} />
    </div>
  );
}

/**
 * The real approval panel, working on a local copy of the sample story.
 * Nothing is sent anywhere: approving only changes what this preview shows.
 */
export function SampleApprovalPanel({ id = "c3" }: { id?: string }) {
  const mounted = useMounted();
  const [item, setItem] = useState<ContentItem>(() => sampleItem(id));
  const [note, setNote] = useState<string | null>(null);

  const demoApi: StoryApi = {
    approve: async (_id, opts) => {
      await new Promise((r) => setTimeout(r, 700));
      return opts?.scheduleFor
        ? { ...item, status: "scheduled", scheduledFor: opts.scheduleFor }
        : { ...item, status: "published", publishedAt: new Date().toISOString() };
    },
    retry: async () => ({ ...item, status: "published" }),
  };

  if (!mounted) return <div className="h-[560px] w-full max-w-[420px] rounded-2xl bg-card/70" />;

  return (
    <div className="relative flex h-[560px] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl bg-card text-left shadow-[0_30px_70px_-25px_rgba(24,59,102,0.55)]">
      <StoryPanelHeader item={item} />
      <StoryPanelBody
        key={item.status}
        item={item}
        businessName={SAMPLE_PROFILE.businessName}
        now={SAMPLE_NOW}
        connections={SAMPLE_CONNECTIONS}
        onUpdated={setItem}
        notify={setNote}
        api={demoApi}
      />
      {item.status !== "ready_for_approval" && (
        <button
          type="button"
          onClick={() => {
            setItem(sampleItem(id));
            setNote(null);
          }}
          className="absolute top-4 right-4 rounded-lg bg-surface-2 px-2.5 py-1 text-[12px] font-medium text-navy hover:bg-primary-100"
        >
          Reset demo
        </button>
      )}
      {note && (
        <p role="status" className="pointer-events-none absolute inset-x-0 bottom-20 mx-auto w-fit animate-[toastIn_.25s_ease] rounded-xl bg-ink px-4 py-2.5 text-[13px] text-white shadow-xl">
          {note}
        </p>
      )}
    </div>
  );
}

"use client";

/*
 * Dashboard building blocks. They take data as props and never fetch, so the
 * landing page renders the very same components with sample data.
 */
import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/app/StatusBadge";
import { PLATFORMS, PLATFORM_ORDER, SocialIcon, platformFromLabel, type PlatformId } from "@/components/icons/social";
import type { ActivityDay, Connection, ContentItem, PublishStatus } from "@/lib/api/content";
import { timeAgo, whenLabel } from "@/lib/api/content";
import { daysLeft, type Entitlement } from "@/lib/api/entitlement";
import type { BusinessProfile } from "@/lib/api/profile";
import { formatDuration } from "@/lib/api/packs";
import { initials } from "./PostPreview";
import { StoryVisual } from "./StoryVisual";

const DAY = 86_400_000;

export function Card({ children, className = "", tone = "line" }: { children: ReactNode; className?: string; tone?: "line" | "soft" }) {
  return (
    <section className={`rounded-2xl ${tone === "soft" ? "bg-surface" : "border border-line bg-card"} p-5 sm:p-6 ${className}`}>
      {children}
    </section>
  );
}

function CardTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-[17px] font-medium text-navy">{children}</h2>
      {action}
    </div>
  );
}

const linkCls = "text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline";

export function Thumb({ item, businessName, size = "size-12" }: { item: ContentItem; businessName: string; size?: string }) {
  return (
    <span className={`relative shrink-0 ${size}`}>
      {item.visual ? (
        <StoryVisual visual={item.visual} brand={initials(businessName)} thumb className="size-full rounded-lg" />
      ) : (
        <span className="grid size-full place-items-center rounded-lg bg-surface-2 font-mono text-[9px] text-muted">TEXT</span>
      )}
      <SocialIcon platform={item.platform} variant="tile" size={18} className="absolute -right-1.5 -bottom-1.5 ring-2 ring-white" />
    </span>
  );
}

/* ================= Stat tiles ================= */

function Ring({ value, total }: { value: number; total: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const pct = total ? value / total : 0;
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" className="-rotate-90">
      <circle cx="28" cy="28" r={r} fill="none" stroke="var(--line)" strokeWidth="6" />
      <circle cx="28" cy="28" r={r} fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
    </svg>
  );
}

const tile = "rounded-2xl border border-line bg-card p-4 sm:p-5";
const tileLabel = "font-mono text-[11px] tracking-wide text-muted uppercase";

export function StatTiles({
  entitlement: e,
  content,
  activity,
  now,
  onReview,
}: {
  entitlement: Entitlement;
  content: ContentItem[];
  activity: ActivityDay[];
  now: number;
  onReview?: () => void;
}) {
  const waiting = content.filter((c) => c.status === "ready_for_approval");
  const last7 = activity.slice(-7).reduce((s, d) => s + d.published, 0);
  const prev7 = activity.slice(-14, -7).reduce((s, d) => s + d.published, 0);
  const delta = last7 - prev7;
  const left = e.pack ? daysLeft(e.pack.expiresAt, now) : 0;
  const expired = e.status === "expired";
  const soon = e.status === "active" && left <= 3;
  const elapsed = e.pack ? Math.min(100, Math.round(((e.pack.durationDays - left) / e.pack.durationDays) * 100)) : 0;
  const { remaining, total, used } = e.units;
  const spark = activity.slice(-7);
  const sparkMax = Math.max(1, ...spark.map((d) => d.published));

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {/* Stories left */}
      <div className={tile}>
        <p className={tileLabel}>Stories left</p>
        {e.status === "none" ? (
          <>
            <p className="mt-3 text-[32px] leading-none font-medium text-navy">–</p>
            <p className="mt-2 text-[13px] text-body">Shown after you choose a pack.</p>
          </>
        ) : (
          <div className="mt-2 flex items-center gap-3">
            {total !== null && remaining !== null && <Ring value={remaining} total={total} />}
            <div>
              <p className="text-[32px] leading-none font-medium tracking-[-1px] text-navy">
                {remaining ?? "–"}
                {total !== null && <span className="text-base font-normal text-muted"> /{total}</span>}
              </p>
              <p className={`mt-1 text-[12px] ${remaining === 0 ? "text-danger" : "text-muted"}`}>
                {remaining === 0 ? "All used" : `${used} used · failures are free`}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Pack */}
      <div className={tile}>
        <div className="flex items-center justify-between gap-2">
          <p className={tileLabel}>Your pack</p>
          {e.pack && (
            <span className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${expired ? "bg-danger-50 text-danger" : soon ? "bg-warning-50 text-navy ring-1 ring-warning/50" : "bg-success-50 text-success"}`}>
              {expired ? "Ended" : soon ? "Ending soon" : "Active"}
            </span>
          )}
        </div>
        {e.pack ? (
          <>
            <p className="mt-3 text-[19px] leading-tight font-medium text-navy capitalize">
              {e.pack.trial ? "Free trial" : e.pack.tier} · {formatDuration(e.pack.durationDays)}
            </p>
            <p className="mt-1 text-[12px] text-muted">{expired ? "Renew to keep creating" : `${left} day${left === 1 ? "" : "s"} left`}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div className={`h-full rounded-full ${expired ? "bg-muted" : soon ? "bg-warning" : "bg-primary-500"}`} style={{ width: `${expired ? 100 : elapsed}%` }} />
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 text-[19px] font-medium text-navy">No pack yet</p>
            <Link href="/billing" className={`mt-2 inline-block ${linkCls}`}>See packs →</Link>
          </>
        )}
      </div>

      {/* Waiting */}
      <div className={tile}>
        <p className={tileLabel}>To approve</p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <p className="text-[32px] leading-none font-medium tracking-[-1px] text-navy">{waiting.length}</p>
          <span className="flex -space-x-1.5">
            {waiting.slice(0, 3).map((w) => (
              <SocialIcon key={w.id} platform={w.platform} variant="tile" size={22} className="ring-2 ring-white" />
            ))}
          </span>
        </div>
        {waiting.length > 0 && onReview ? (
          <button type="button" onClick={onReview} className={`mt-2 ${linkCls}`}>
            Review now →
          </button>
        ) : (
          <p className="mt-2 text-[12px] text-muted">{waiting.length ? "Waiting for your OK" : "All caught up"}</p>
        )}
      </div>

      {/* Published this week */}
      <div className={tile}>
        <p className={tileLabel}>Published · 7 days</p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <p className="text-[32px] leading-none font-medium tracking-[-1px] text-navy">{last7}</p>
          <span className="flex h-8 items-end gap-[3px]" aria-hidden="true">
            {spark.map((d) => (
              <span key={d.date} className="w-1.5 rounded-sm bg-primary-200" style={{ height: `${Math.max(12, (d.published / sparkMax) * 100)}%`, background: d.published ? "var(--primary)" : undefined }} />
            ))}
          </span>
        </div>
        <p className={`mt-2 text-[12px] ${delta > 0 ? "text-success" : "text-muted"}`}>
          {activity.length === 0 ? "No posts yet" : delta === 0 ? "Same as last week" : `${delta > 0 ? "▲" : "▼"} ${Math.abs(delta)} vs last week`}
        </p>
      </div>
    </div>
  );
}

/* ================= Activity chart ================= */

export function ActivityChart({ activity }: { activity: ActivityDay[] }) {
  const [range, setRange] = useState<7 | 14>(14);
  const [active, setActive] = useState<number | null>(null);
  const days = activity.slice(-range);
  const max = Math.max(1, ...days.map((d) => Math.max(d.created, d.published)));
  const created = days.reduce((s, d) => s + d.created, 0);
  const published = days.reduce((s, d) => s + d.published, 0);

  return (
    <Card className="flex flex-col">
      <CardTitle
        action={
          <div role="radiogroup" aria-label="Date range" className="flex rounded-lg bg-surface-2 p-0.5">
            {([7, 14] as const).map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={range === r}
                onClick={() => setRange(r)}
                className={`h-7 rounded-md px-2.5 text-[12px] font-medium transition-colors ${range === r ? "bg-card text-navy shadow-sm" : "text-muted hover:text-navy"}`}
              >
                {r} days
              </button>
            ))}
          </div>
        }
      >
        Activity
      </CardTitle>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span className="flex items-center gap-2 text-body">
          <span className="size-2.5 rounded-sm bg-primary-200" /> Created <b className="font-medium text-navy">{created}</b>
        </span>
        <span className="flex items-center gap-2 text-body">
          <span className="size-2.5 rounded-sm bg-primary-500" /> Published <b className="font-medium text-navy">{published}</b>
        </span>
      </div>

      {days.length === 0 ? (
        <div className="mt-6 grid flex-1 place-items-center rounded-xl border border-dashed border-line py-10 text-center text-sm text-body">
          Your first stories will show up here.
        </div>
      ) : (
        <div className="relative mt-6 flex h-[180px] flex-1 items-end gap-1 sm:gap-1.5" onMouseLeave={() => setActive(null)}>
          {/* gridlines */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2].map((i) => (
              <span key={i} className="border-t border-dashed border-line" />
            ))}
          </div>
          {days.map((d, i) => {
            const date = new Date(d.date);
            const label = date.toLocaleDateString("en-NG", { weekday: "short", day: "numeric", month: "short" });
            const on = active === i;
            return (
              <button
                key={d.date}
                type="button"
                aria-label={`${label}: ${d.created} created, ${d.published} published`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={`relative flex h-full flex-1 items-end justify-center gap-[2px] rounded-md pb-0 transition-colors outline-offset-2 ${on ? "bg-primary-50" : ""}`}
              >
                <span className="w-[38%] max-w-3 rounded-t-[3px] bg-primary-200 transition-all" style={{ height: `${(d.created / max) * 88}%`, minHeight: d.created ? 4 : 2 }} />
                <span className="w-[38%] max-w-3 rounded-t-[3px] bg-primary-500 transition-all" style={{ height: `${(d.published / max) * 88}%`, minHeight: d.published ? 4 : 2 }} />
                {on && (
                  <span
                    role="tooltip"
                    className={`absolute bottom-[calc(100%+6px)] z-10 rounded-lg bg-ink px-2.5 py-1.5 text-left text-[11px] whitespace-nowrap text-white shadow-lg ${i < 3 ? "left-0" : i > days.length - 4 ? "right-0" : "left-1/2 -translate-x-1/2"}`}
                  >
                    <span className="block font-medium">{label}</span>
                    <span className="block text-white/80">{d.created} created · {d.published} published</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
      {days.length > 0 && (
        <div className="mt-2 flex justify-between font-mono text-[10px] text-muted" aria-hidden="true">
          <span>{new Date(days[0].date).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</span>
          <span>Today</span>
        </div>
      )}
    </Card>
  );
}

/* ================= Approval queue ================= */

export function ApprovalQueue({
  items,
  businessName,
  now,
  onOpen,
  limit = 3,
}: {
  items: ContentItem[];
  businessName: string;
  now: number;
  onOpen?: (item: ContentItem) => void;
  limit?: number;
}) {
  const waiting = items.filter((c) => c.status === "ready_for_approval");
  return (
    <Card className="flex flex-col">
      <CardTitle action={waiting.length > 0 && <span className="rounded-full bg-primary-50 px-2 py-0.5 font-mono text-[11px] text-primary-700">{waiting.length} waiting</span>}>
        Ready for your approval
      </CardTitle>
      {waiting.length === 0 ? (
        <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-xl bg-surface py-8 text-center">
          <span className="grid size-10 place-items-center rounded-full bg-success-50 text-success" aria-hidden="true">✓</span>
          <p className="mt-3 font-medium text-navy">You&apos;re all caught up</p>
          <p className="mt-1 max-w-[240px] text-sm text-body">New stories land here for a final check before they go out.</p>
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-2.5">
          {waiting.slice(0, limit).map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onOpen?.(c)}
                className="group flex w-full items-center gap-3 rounded-xl border border-line bg-card p-3 text-left transition-all hover:border-primary-200 hover:shadow-[0_8px_24px_-16px_rgba(24,59,102,0.5)]"
              >
                <Thumb item={c} businessName={businessName} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-medium text-navy">{c.hook}</span>
                  <span className="mt-0.5 block truncate text-[12px] text-muted">
                    {PLATFORMS[c.platform].name} · {c.scheduledFor ? whenLabel(c.scheduledFor, now) : "Not scheduled"}
                  </span>
                </span>
                <span className="shrink-0 rounded-lg bg-primary-500 px-3 py-1.5 text-[12px] font-medium text-white transition-colors group-hover:bg-primary-600">
                  Preview
                </span>
              </button>
            </li>
          ))}
          {waiting.length > limit && (
            <li>
              <Link href="/history?status=ready_for_approval" className={`block pt-1 text-center ${linkCls}`}>
                +{waiting.length - limit} more
              </Link>
            </li>
          )}
        </ul>
      )}
    </Card>
  );
}

/* ================= Week planner ================= */

type PlanEntry = { item: ContentItem; at: string; kind: "scheduled" | "published" | "planned" };

export function WeekPlanner({ items, now, onOpen }: { items: ContentItem[]; now: number; onOpen?: (item: ContentItem) => void }) {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const start = today.getTime() - 2 * DAY; // two days back, today, four ahead
  const days = Array.from({ length: 7 }, (_, i) => new Date(start + i * DAY));

  const entries: PlanEntry[] = items.flatMap((c): PlanEntry[] => {
    if (c.status === "published" && c.publishedAt) return [{ item: c, at: c.publishedAt, kind: "published" }];
    if (c.status === "scheduled" && c.scheduledFor) return [{ item: c, at: c.scheduledFor, kind: "scheduled" }];
    if (c.status === "ready_for_approval" && c.scheduledFor) return [{ item: c, at: c.scheduledFor, kind: "planned" }];
    return [];
  });

  const kindStyle = {
    published: "border-success/25 bg-success-50",
    scheduled: "border-primary-200 bg-primary-50",
    planned: "border-dashed border-warning/60 bg-warning-50",
  } as const;

  return (
    <Card>
      <CardTitle
        action={
          <span className="hidden items-center gap-3 text-[12px] text-muted sm:flex">
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-success" />Published</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary-500" />Scheduled</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-warning" />Needs approval</span>
          </span>
        }
      >
        This week
      </CardTitle>
      <div className="-mx-5 mt-4 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
        <ol className="grid min-w-[700px] grid-cols-7 gap-2">
          {days.map((d) => {
            const isToday = d.getTime() === today.getTime();
            const dayEntries = entries
              .filter((e) => {
                const t = new Date(e.at);
                return t.getFullYear() === d.getFullYear() && t.getMonth() === d.getMonth() && t.getDate() === d.getDate();
              })
              .sort((a, b) => a.at.localeCompare(b.at));
            return (
              <li key={d.toISOString()} className={`flex min-h-[148px] flex-col rounded-xl p-2 ${isToday ? "bg-primary-50/60 ring-1 ring-primary-200" : "bg-surface"}`}>
                <p className="flex items-baseline justify-between px-1">
                  <span className={`text-[12px] ${isToday ? "font-medium text-primary-700" : "text-muted"}`}>
                    {isToday ? "Today" : d.toLocaleDateString("en-NG", { weekday: "short" })}
                  </span>
                  <span className={`text-[15px] font-medium ${isToday ? "text-primary-700" : "text-navy"}`}>{d.getDate()}</span>
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {dayEntries.map((e) => (
                    <li key={e.item.id}>
                      <button
                        type="button"
                        onClick={() => onOpen?.(e.item)}
                        className={`flex w-full flex-col gap-1 rounded-lg border p-1.5 text-left transition-transform hover:-translate-y-0.5 ${kindStyle[e.kind]}`}
                        aria-label={`${e.item.hook}, ${e.kind === "planned" ? "needs approval" : e.kind}, ${whenLabel(e.at, now)}`}
                      >
                        <span className="flex items-center gap-1.5">
                          <SocialIcon platform={e.item.platform} variant="tile" size={16} />
                          <span className="font-mono text-[10px] text-body">
                            {new Date(e.at).toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit" })}
                          </span>
                        </span>
                        <span className="line-clamp-2 text-[11px] leading-snug font-medium text-navy">{e.item.hook}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </Card>
  );
}

/* ================= Channels ================= */

export function ChannelsCard({
  connections,
  items,
  profilePlatforms,
  tier,
}: {
  connections: Connection[];
  items: ContentItem[];
  profilePlatforms: string[];
  tier: "basic" | "pro" | null;
}) {
  const wanted = new Set<PlatformId>([
    ...profilePlatforms.map(platformFromLabel).filter((p): p is PlatformId => p !== null),
    ...connections.map((c) => c.platform),
  ]);
  const rows = PLATFORM_ORDER.filter((p) => wanted.has(p));
  const counts = items.reduce<Record<string, number>>((m, c) => ({ ...m, [c.platform]: (m[c.platform] ?? 0) + 1 }), {});
  const max = Math.max(1, ...Object.values(counts));

  return (
    <Card>
      <CardTitle action={<Link href="/settings" className={linkCls}>Manage</Link>}>Your channels</CardTitle>
      <ul className="mt-4 flex flex-col gap-3">
        {rows.map((p) => {
          const conn = connections.find((c) => c.platform === p);
          const n = counts[p] ?? 0;
          let status: ReactNode;
          if (conn && !conn.canPublish) status = <span className="text-[11px] text-muted">Download &amp; post</span>;
          else if (conn?.status === "connected") status = <span className="flex items-center gap-1 text-[11px] text-success"><span className="size-1.5 rounded-full bg-success" />Connected</span>;
          else if (conn?.status === "needs_reconnect") status = <Link href="/settings" className="text-[11px] font-medium text-danger hover:underline">Reconnect</Link>;
          else if (tier === "pro") status = <Link href="/settings" className="text-[11px] font-medium text-primary-600 hover:underline">Connect</Link>;
          else status = <span className="rounded bg-primary-50 px-1.5 py-0.5 font-mono text-[10px] text-primary-700">Pro</span>;
          return (
            <li key={p} className="flex items-center gap-3">
              <SocialIcon platform={p} variant="tile" size={34} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-[14px] font-medium text-navy">{conn?.handle ?? PLATFORMS[p].name}</span>
                  {status}
                </span>
                <span className="mt-1.5 flex items-center gap-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                    <span className="block h-full rounded-full bg-primary-400" style={{ width: `${(n / max) * 100}%` }} />
                  </span>
                  <span className="w-14 text-right font-mono text-[10px] text-muted">{n} {n === 1 ? "story" : "stories"}</span>
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ================= Recent stories ================= */

const FILTERS: { id: "all" | PublishStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ready_for_approval", label: "To approve" },
  { id: "scheduled", label: "Scheduled" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Drafts" },
  { id: "failed", label: "Failed" },
];

export function RecentStories({
  items,
  businessName,
  now,
  onOpen,
  emptyAction,
  showAll = false,
}: {
  items: ContentItem[];
  businessName: string;
  now: number;
  onOpen?: (item: ContentItem) => void;
  emptyAction?: { href: string; label: string; text: string };
  /** History lists every story; the dashboard shows the latest six. */
  showAll?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [query, setQuery] = useState("");
  const counts = useMemo(() => items.reduce<Record<string, number>>((m, c) => ({ ...m, [c.status]: (m[c.status] ?? 0) + 1 }), {}), [items]);
  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (c) => (filter === "all" || c.status === filter) && (!q || `${c.hook} ${c.productName} ${PLATFORMS[c.platform].name}`.toLowerCase().includes(q)),
  );

  return (
    <section aria-labelledby="stories-heading" className="flex flex-col rounded-2xl border border-line bg-card">
      <div className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <h2 id="stories-heading" className="text-[17px] font-medium text-navy">Your stories</h2>
        {items.length > 0 && (
          <label className="relative block sm:w-56">
            <span className="sr-only">Search stories</span>
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute top-1/2 left-3 -translate-y-1/2 text-muted">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stories"
              className="h-9 w-full rounded-lg border border-line bg-surface pr-3 pl-9 text-sm text-navy outline-none placeholder:text-muted focus:border-primary-400 focus:bg-card"
            />
          </label>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-14 text-center">
          <div className="flex -space-x-3" aria-hidden="true">
            {(["wheat", "crust", "cream"] as const).map((t, i) => (
              <StoryVisual key={t} visual={{ tone: t, headline: "" }} thumb className={`size-14 rounded-xl ring-4 ring-white ${i === 1 ? "-translate-y-2" : ""}`} />
            ))}
          </div>
          <p className="mt-5 text-base font-medium text-navy">No stories yet</p>
          {emptyAction && (
            <>
              <p className="mt-1 max-w-[320px] text-sm text-body">{emptyAction.text}</p>
              <Link href={emptyAction.href} className="mt-5 inline-flex h-11 items-center rounded-xl bg-primary-500 px-5 text-sm font-medium text-white hover:bg-primary-600">
                {emptyAction.label}
              </Link>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="mt-4 overflow-x-auto border-b border-line px-5 sm:px-6">
            <div role="tablist" aria-label="Filter stories" className="flex min-w-max gap-1">
              {FILTERS.map((f) => {
                const n = f.id === "all" ? items.length : counts[f.id] ?? 0;
                if (f.id !== "all" && n === 0) return null;
                const on = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f.id)}
                    className={`-mb-px flex h-10 items-center gap-1.5 border-b-2 px-2.5 text-[13px] font-medium transition-colors ${on ? "border-primary-500 text-navy" : "border-transparent text-muted hover:text-navy"}`}
                  >
                    {f.label}
                    <span className={`rounded-full px-1.5 font-mono text-[10px] ${on ? "bg-primary-50 text-primary-700" : "bg-surface-2 text-muted"}`}>{n}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {shown.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-body">No stories match.{" "}
              <button type="button" className={linkCls} onClick={() => { setQuery(""); setFilter("all"); }}>Clear filters</button>
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {(showAll ? shown : shown.slice(0, 6)).map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => onOpen?.(c)} className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-surface sm:px-6">
                    <Thumb item={c} businessName={businessName} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-medium text-navy">{c.hook}</span>
                      <span className="mt-0.5 block truncate text-[12px] text-muted">
                        {c.productName} · {c.format}
                      </span>
                      <span className="mt-1.5 flex items-center gap-2 sm:hidden">
                        <StatusBadge status={c.status} />
                        <span className="text-[11px] text-muted">{timeAgo(c.createdAt, now)}</span>
                      </span>
                    </span>
                    <span className="hidden flex-col items-end gap-1.5 sm:flex">
                      <StatusBadge status={c.status} />
                      <span className="text-[11px] text-muted">{timeAgo(c.createdAt, now)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {!showAll && shown.length > 6 && (
            <Link href="/history" className={`block border-t border-line py-3 text-center ${linkCls}`}>
              View all {shown.length}
            </Link>
          )}
        </>
      )}
    </section>
  );
}

/* ================= Quick create ================= */

const GOALS = ["Drive orders", "Build trust", "Answer doubts", "Launch something"];

export function QuickCreate({
  profile,
  canCreate,
  assets,
  interactive = true,
}: {
  profile: BusinessProfile;
  canCreate: boolean;
  /** Only shown when known (sample previews). */
  assets?: { logo: boolean; product: boolean; reference: boolean };
  interactive?: boolean;
}) {
  const [product, setProduct] = useState(profile.offerings[0]?.name ?? "");
  const [goal, setGoal] = useState(GOALS[0]);
  const platforms = profile.platforms.map(platformFromLabel).filter((p): p is PlatformId => p !== null);
  const [platform, setPlatform] = useState<PlatformId | null>(platforms[0] ?? null);
  const href = canCreate
    ? `/create?${new URLSearchParams({ product, goal, ...(platform ? { platform } : {}) }).toString()}`
    : "/billing";

  const chip = (on: boolean) =>
    `h-8 rounded-full border px-3 text-[13px] transition-colors ${on ? "border-primary-500 bg-primary-500 text-white" : "border-line bg-card text-body hover:border-primary-200 hover:text-navy"}`;

  return (
    <section aria-labelledby="quick-heading" className="relative overflow-hidden rounded-2xl p-5 text-white sm:p-6" style={{ background: "radial-gradient(70% 90% at 100% 100%, rgba(185,230,248,0.55) 0%, transparent 60%), var(--gradient-brand)" }}>
      <h2 id="quick-heading" className="text-[17px] font-medium">What should Nara write about today?</h2>
      <p className="mt-1 text-sm text-white/80">Pick a product and a goal. Nara uses your brand memory for the rest.</p>

      <div className="mt-4 rounded-xl bg-card p-3.5 text-navy sm:p-4">
        <p className="font-mono text-[10px] tracking-wide text-muted uppercase">Product</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.offerings.slice(0, 5).map((o) => (
            <button key={o.id} type="button" tabIndex={interactive ? 0 : -1} aria-pressed={product === o.name} onClick={() => setProduct(o.name)} className={chip(product === o.name)}>
              {o.name}
            </button>
          ))}
        </div>
        <p className="mt-3.5 font-mono text-[10px] tracking-wide text-muted uppercase">Goal</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {GOALS.map((g) => (
            <button key={g} type="button" tabIndex={interactive ? 0 : -1} aria-pressed={goal === g} onClick={() => setGoal(g)} className={chip(goal === g)}>
              {g}
            </button>
          ))}
        </div>
        {platforms.length > 0 && (
          <>
            <p className="mt-3.5 font-mono text-[10px] tracking-wide text-muted uppercase">Post to</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {platforms.map((p) => (
                <button
                  key={p}
                  type="button"
                  tabIndex={interactive ? 0 : -1}
                  aria-pressed={platform === p}
                  onClick={() => setPlatform(p)}
                  className={`flex h-9 items-center gap-2 rounded-lg border px-2.5 text-[13px] transition-colors ${platform === p ? "border-primary-500 bg-primary-50 text-navy" : "border-line text-body hover:border-primary-200"}`}
                >
                  <SocialIcon platform={p} size={16} />
                  {PLATFORMS[p].name}
                </button>
              ))}
            </div>
          </>
        )}
        {assets && (
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {([["Logo", assets.logo], ["Product photo", assets.product], ["Reference", assets.reference]] as const).map(([label, done]) => (
              <span key={label} className={`flex h-12 items-center justify-center gap-1.5 rounded-lg border border-dashed text-[11px] ${done ? "border-primary-400 bg-primary-50 text-primary-700" : "border-line text-muted"}`}>
                {done ? "✓" : "+"} {label}
              </span>
            ))}
          </div>
        )}
        <Link
          href={href}
          tabIndex={interactive ? 0 : -1}
          className="mt-4 flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-500 text-[15px] font-medium text-white transition-colors hover:bg-primary-600"
        >
          {canCreate ? "Create this story" : "Choose a pack to start"} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

/* ================= Next steps ================= */

export type Action = { title: string; body: string; href?: string; onClick?: () => void; cta: string; tone?: "warn" | "danger" };

export function NextSteps({ actions }: { actions: Action[] }) {
  if (actions.length === 0) return null;
  return (
    <Card tone="soft">
      <CardTitle>Next steps</CardTitle>
      <ul className="mt-4 grid gap-2 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {actions.map((a) => {
          const cls = `flex h-full w-full items-center gap-3 rounded-xl border bg-card p-3 text-left transition-colors hover:border-primary-200 ${a.tone === "danger" ? "border-danger/25" : a.tone === "warn" ? "border-warning/40" : "border-line"}`;
          const inner = (
            <>
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${a.tone === "danger" ? "bg-danger" : a.tone === "warn" ? "bg-warning" : "bg-primary-400"}`} />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-medium text-navy">{a.title}</span>
                <span className="block text-[13px] text-body">{a.body}</span>
              </span>
              <span className="shrink-0 text-[13px] font-medium text-primary-600">{a.cta} →</span>
            </>
          );
          return (
            <li key={a.title}>
              {a.onClick ? (
                <button type="button" onClick={a.onClick} className={cls}>{inner}</button>
              ) : (
                <Link href={a.href ?? "#"} className={cls}>{inner}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ================= Brand memory ================= */

export function BrandMemoryCard({ profile, editable = true, wide = false }: { profile: BusinessProfile; editable?: boolean; wide?: boolean }) {
  const rows: [string, string][] = [
    ["Audience", profile.audience],
    ["Problem", profile.customerProblems],
    ["Different", profile.differentiators],
    ["Voice", profile.tone.join(", ")],
  ];
  return (
    <Card>
      <CardTitle action={editable && <Link href="/brand-memory" className={linkCls}>Edit</Link>}>Brand memory</CardTitle>
      <div className="mt-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-[#f7e3c2] text-[14px] font-semibold text-[#3b2412]">{initials(profile.businessName)}</span>
        <span className="min-w-0">
          <span className="block truncate font-medium text-navy">{profile.businessName}</span>
          <span className="block text-[13px] text-muted">{profile.category}</span>
        </span>
      </div>
      <dl className={`mt-4 text-[13px] ${wide ? "grid gap-x-8 border-t border-line sm:grid-cols-2 [&>div]:border-b [&>div]:border-line" : "divide-y divide-line"}`}>
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="flex gap-3 py-2.5">
            <dt className="w-20 shrink-0 pt-px font-mono text-[10px] tracking-wide text-muted uppercase">{k}</dt>
            <dd className="line-clamp-2 text-navy">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {profile.offerings.slice(0, wide ? 8 : 4).map((o) => (
          <span key={o.id} className="rounded-md bg-surface-2 px-2 py-1 text-[12px] text-navy">{o.name}</span>
        ))}
      </div>
    </Card>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSession } from "@/components/app/AppShell";
import { PLATFORMS, SocialIcon, type PlatformId } from "@/components/icons/social";
import type { ContentItem } from "@/lib/api/content";
import {
  MAX_WEEKLY_TARGET,
  getWeeklyTarget,
  loadPostingActivity,
  markPosted,
  setWeeklyTarget,
  unmarkPosted,
} from "@/lib/api/streak";
import { MILESTONES, dayKey, monthGrid, nextMilestone, summarise, type Post } from "@/lib/streak";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const OUTSIDE = "__outside__";

type Loaded = { posts: Post[]; content: ContentItem[]; today: string; target: number };

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function longDate(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long" });
}

function Flame({ lit }: { lit: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className={lit ? "text-primary-400" : "text-muted"}>
      <path
        d="M12 2.5c.6 3.2 2.2 4.6 3.6 6.2 1.4 1.6 2.4 3.3 2.4 5.6a6 6 0 0 1-12 0c0-1.8.7-3.2 1.7-4.4.3 1.3.9 2.2 1.9 2.7C9.300 9.200 10.200 5.500 12 2.500Z"
        fill="currentColor"
        fillOpacity={lit ? 0.9 : 0.35}
      />
    </svg>
  );
}

function Ring({ value, max }: { value: number; max: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, max ? value / max : 0);
  return (
    <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true" className="shrink-0 -rotate-90">
      <circle cx="34" cy="34" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="8" />
      <circle
        cx="34"
        cy="34"
        r={r}
        fill="none"
        stroke={pct >= 1 ? "var(--success)" : "var(--primary)"}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        className="transition-[stroke-dashoffset] duration-700"
      />
    </svg>
  );
}

const card = "rounded-2xl border border-line bg-card p-5 sm:p-6";
const label = "font-mono text-[11px] tracking-wide text-muted uppercase";

export function StreakDashboard() {
  const { user } = useSession();
  const [data, setData] = useState<Loaded | null>(null);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [month, setMonth] = useState<{ y: number; m: number } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadPostingActivity(user.id)
      .then(({ posts, content }) => {
        if (cancelled) return;
        const now = new Date();
        setData({ posts, content, today: dayKey(now), target: getWeeklyTarget(user.id) });
        setMonth((m) => m ?? { y: now.getFullYear(), m: now.getMonth() });
        setSelected((s) => s ?? dayKey(now));
      })
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, [user.id, reloadKey]);

  const summary = useMemo(() => (data ? summarise(data.posts, data.today) : null), [data]);

  if (error) {
    return (
      <div className="mx-auto max-w-[560px] rounded-2xl border border-danger/20 bg-danger-50 p-6 text-center" role="alert">
        <p className="font-medium text-danger">We couldn&apos;t load your posting streak.</p>
        <p className="mt-1 text-sm text-body">Check your connection and try again.</p>
        <button
          type="button"
          onClick={() => {
            setError(false);
            setReloadKey((k) => k + 1);
          }}
          className="mt-4 h-10 rounded-lg bg-primary-500 px-4 text-sm font-medium text-white hover:bg-primary-600"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!data || !summary || !month || !selected) return <StreakSkeleton />;

  const { today, target } = data;
  const refresh = () => setReloadKey((k) => k + 1);
  const changeTarget = (n: number) => {
    setWeeklyTarget(user.id, n);
    setData((d) => (d ? { ...d, target: getWeeklyTarget(user.id) } : d));
  };

  const next = nextMilestone(summary.current);
  const statusLine = summary.postedToday
    ? "You have posted today."
    : summary.current > 0
      ? "Post today to keep it going."
      : summary.total > 0
        ? "Post today to start a new streak."
        : "Your streak starts with your first published post.";

  const cells = monthGrid(month.y, month.m);
  const monthName = new Date(month.y, month.m, 1).toLocaleDateString("en-NG", { month: "long", year: "numeric" });
  const shift = (by: number) => setMonth({ y: month.m + by < 0 ? month.y - 1 : month.m + by > 11 ? month.y + 1 : month.y, m: (month.m + by + 12) % 12 });
  const atCurrentMonth = month.y === Number(today.slice(0, 4)) && month.m === Number(today.slice(5, 7)) - 1;

  return (
    <div className="mx-auto max-w-[1240px]">
      <h1 className="text-[30px] leading-tight font-medium tracking-[-1px] text-navy sm:text-[38px]">Posting streak</h1>
      <p className="mt-2 max-w-[620px] text-base leading-relaxed text-body">
        Showing up regularly is what keeps customers remembering you. A day counts when a post is actually published.
        Drafts and stories waiting for approval do not count.
      </p>

      <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
        <section className={`${card} relative overflow-hidden`} aria-label="Current streak">
          <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-16 size-48 rounded-full bg-primary-500/20 blur-3xl" />
          <p className={label}>Current streak</p>
          <div className="mt-3 flex items-center gap-3">
            <Flame lit={summary.current > 0} />
            <p className="text-[44px] leading-none font-bold tracking-[-1.5px] text-navy">
              {summary.current}
              <span className="ml-2 text-base font-medium tracking-normal text-body">{summary.current === 1 ? "day" : "days"}</span>
            </p>
          </div>
          <p className="mt-3 text-sm text-body">{statusLine}</p>
        </section>

        <section className={card} aria-label="Longest streak">
          <p className={label}>Longest streak</p>
          <p className="mt-3 text-[44px] leading-none font-bold tracking-[-1.5px] text-navy">
            {summary.longest}
            <span className="ml-2 text-base font-medium tracking-normal text-body">{summary.longest === 1 ? "day" : "days"}</span>
          </p>
          <p className="mt-3 text-sm text-body">
            {plural(summary.total, "post")} in total: {summary.viaNara} through Nara, {summary.manual} marked by you.
          </p>
        </section>

        <section className={card} aria-label="This week">
          <p className={label}>This week</p>
          <div className="mt-3 flex items-center gap-4">
            <Ring value={summary.thisWeek} max={target} />
            <div>
              <p className="text-[28px] leading-none font-bold tracking-[-0.8px] text-navy">
                {summary.thisWeek}
                <span className="text-base font-medium tracking-normal text-body"> of {target}</span>
              </p>
              <p className="mt-1.5 text-sm text-body">
                {summary.thisWeek >= target ? "Weekly target reached." : `${plural(target - summary.thisWeek, "post")} to go by Sunday.`}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
            <span className="text-sm text-body">Weekly target</span>
            <span className="flex items-center gap-1">
              <button type="button" onClick={() => changeTarget(target - 1)} disabled={target <= 1} aria-label="Lower weekly target" className="grid size-9 place-items-center rounded-lg bg-surface text-navy ring-1 ring-line hover:bg-surface-2 disabled:opacity-40">
                −
              </button>
              <span className="w-8 text-center text-sm font-medium text-navy" aria-live="polite">{target}</span>
              <button type="button" onClick={() => changeTarget(target + 1)} disabled={target >= MAX_WEEKLY_TARGET} aria-label="Raise weekly target" className="grid size-9 place-items-center rounded-lg bg-surface text-navy ring-1 ring-line hover:bg-surface-2 disabled:opacity-40">
                +
              </button>
            </span>
          </div>
        </section>
      </div>

      <section className={`${card} mt-4`} aria-label="Milestones">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[17px] font-medium text-navy">Milestones</h2>
          <p className="text-sm text-body">
            {next ? `${plural(next - summary.current, "more day")} in a row to reach ${next} days.` : "You have passed every milestone. Keep going."}
          </p>
        </div>
        <ol className="mt-5 grid grid-cols-4 gap-2 sm:gap-4">
          {MILESTONES.map((m, i) => {
            const prev = i === 0 ? 0 : MILESTONES[i - 1];
            const fill = Math.max(0, Math.min(1, (summary.current - prev) / (m - prev)));
            const reached = summary.longest >= m;
            return (
              <li key={m}>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-[linear-gradient(90deg,#3B82F6,#79D4F2)] transition-[width] duration-700" style={{ width: `${fill * 100}%` }} />
                </div>
                <p className="mt-2.5 text-[15px] font-semibold text-navy">{m} days</p>
                <p className={`text-[12px] ${reached ? "text-success" : "text-muted"}`}>{reached ? "Reached" : "Not yet"}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <section className={card} aria-label="Posting calendar">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[17px] font-medium text-navy" aria-live="polite">{monthName}</h2>
            <span className="flex items-center gap-1">
              {!atCurrentMonth && (
                <button
                  type="button"
                  onClick={() => {
                    setMonth({ y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) - 1 });
                    setSelected(today);
                  }}
                  className="mr-1 h-9 rounded-lg px-3 text-sm font-medium text-primary-600 hover:bg-surface-2"
                >
                  Today
                </button>
              )}
              <button type="button" onClick={() => shift(-1)} aria-label="Previous month" className="grid size-9 place-items-center rounded-lg text-body ring-1 ring-line hover:bg-surface-2 hover:text-navy">
                ‹
              </button>
              <button type="button" onClick={() => shift(1)} disabled={atCurrentMonth} aria-label="Next month" className="grid size-9 place-items-center rounded-lg text-body ring-1 ring-line hover:bg-surface-2 hover:text-navy disabled:opacity-40">
                ›
              </button>
            </span>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
            {WEEKDAYS.map((d) => (
              <span key={d} className="pb-1 font-mono text-[10px] tracking-wide text-muted uppercase sm:text-[11px]">{d}</span>
            ))}
            {cells.map((c) => {
              const posts = summary.byDay.get(c.key) ?? [];
              const nara = posts.some((p) => p.source === "nara");
              const manual = posts.some((p) => p.source === "manual");
              const future = c.key > today;
              const isToday = c.key === today;
              const on = selected === c.key;
              const tone = nara
                ? "bg-primary-500 text-white"
                : manual
                  ? "bg-[#0f3a4d] text-[#B9E6F8] ring-1 ring-[#79D4F2]"
                  : "bg-surface text-body";
              return (
                <button
                  key={c.key}
                  type="button"
                  disabled={future}
                  onClick={() => setSelected(c.key)}
                  aria-pressed={on}
                  aria-label={`${longDate(c.key)}${isToday ? ", today" : ""}: ${posts.length ? plural(posts.length, "post") : "no posts"}`}
                  className={`relative grid aspect-square place-items-center rounded-xl text-[13px] font-medium transition-[transform,box-shadow] sm:text-sm ${tone} ${c.inMonth ? "" : "opacity-35"} ${future ? "cursor-default opacity-30" : "hover:scale-[1.04]"} ${on ? "outline-2 outline-offset-2 outline-primary-400" : ""} ${isToday && !on ? "ring-2 ring-primary-400/70" : ""}`}
                >
                  {c.day}
                  {nara && manual && <span aria-hidden="true" className="absolute right-1.5 bottom-1.5 size-1.5 rounded-full bg-[#B9E6F8]" />}
                  {posts.length > 1 && <span aria-hidden="true" className="absolute top-1 right-1.5 text-[9px] font-semibold opacity-80">{posts.length}</span>}
                </button>
              );
            })}
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-body">
            <li className="flex items-center gap-2"><span className="size-3.5 rounded-[5px] bg-primary-500" /> Published through Nara</li>
            <li className="flex items-center gap-2"><span className="size-3.5 rounded-[5px] bg-[#0f3a4d] ring-1 ring-[#79D4F2]" /> Marked as published by you</li>
            <li className="flex items-center gap-2"><span className="size-3.5 rounded-[5px] bg-surface ring-1 ring-line" /> No post</li>
          </ul>
        </section>

        <DayPanel
          key={selected}
          day={selected}
          today={today}
          posts={summary.byDay.get(selected) ?? []}
          content={data.content}
          allPosts={data.posts}
          onMark={(p) => {
            markPosted(user.id, p);
            refresh();
          }}
          onRemove={(id) => {
            unmarkPosted(user.id, id);
            refresh();
          }}
        />
      </div>

      <p className="mt-4 rounded-xl bg-surface px-4 py-3 text-[13px] leading-relaxed text-body">
        Posts you mark yourself are saved on this device for now. Account-wide syncing arrives with the next backend update.
        Publishing from Nara to connected accounts is coming soon, and those posts will appear here on their own.
      </p>
    </div>
  );
}

function DayPanel({
  day,
  today,
  posts,
  content,
  allPosts,
  onMark,
  onRemove,
}: {
  day: string;
  today: string;
  posts: Post[];
  content: ContentItem[];
  allPosts: Post[];
  onMark: (p: { contentId: string | null; title: string; platform: string | null; at: string }) => void;
  onRemove: (id: string) => void;
}) {
  // Stories that can still be marked: not published by Nara and not already marked.
  const counted = new Set(allPosts.map((p) => p.contentId).filter(Boolean));
  const options = content.filter((c) => c.status !== "published" && c.status !== "failed" && !counted.has(c.id));
  const [choice, setChoice] = useState<string>(options[0]?.id ?? OUTSIDE);
  const [platform, setPlatform] = useState<PlatformId>("instagram");
  const [note, setNote] = useState("");

  const story = options.find((c) => c.id === choice);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const [y, m, d] = day.split("-").map(Number);
    // Today uses the current time; an earlier day is recorded at midday.
    const at = day === today ? new Date() : new Date(y, m - 1, d, 12);
    onMark(
      story
        ? { contentId: story.id, title: story.hook, platform: story.platform, at: at.toISOString() }
        : { contentId: null, title: note.trim() || "Post made outside Nara", platform, at: at.toISOString() },
    );
  }

  const field = "h-11 w-full rounded-xl border border-line bg-surface px-3 text-[14px] text-navy focus:border-primary-500 focus:outline-none";

  return (
    <section className={card} aria-label={`Posts on ${longDate(day)}`}>
      <p className={label}>{day === today ? "Today" : "Selected day"}</p>
      <h2 className="mt-1 text-[17px] font-medium text-navy">{longDate(day)}</h2>

      {posts.length === 0 ? (
        <p className="mt-4 rounded-xl bg-surface px-4 py-3 text-sm text-body">No posts recorded on this day.</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-2">
          {posts.map((p) => (
            <li key={p.id} className="flex items-start gap-3 rounded-xl bg-surface p-3">
              {p.platform && p.platform in PLATFORMS ? (
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-card ring-1 ring-line">
                  <SocialIcon platform={p.platform as PlatformId} size={15} />
                </span>
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium text-navy">{p.title}</p>
                <p className={`mt-0.5 text-[12px] ${p.source === "nara" ? "text-primary-600" : "text-[#79D4F2]"}`}>
                  {p.source === "nara" ? "Published through Nara" : "Marked as published by you"}
                </p>
              </div>
              {p.source === "manual" && (
                <button type="button" onClick={() => onRemove(p.id)} className="shrink-0 rounded-lg px-2 py-1 text-[12px] text-body hover:bg-surface-2 hover:text-navy" aria-label={`Remove ${p.title} from this day`}>
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="mt-5 border-t border-line pt-5">
        <h3 className="text-[15px] font-medium text-navy">Posted something {day === today ? "today" : "on this day"}?</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-body">Mark it only after it is live on your page. It will count towards your streak.</p>

        <label className="mt-4 block text-[13px] text-body" htmlFor="streak-story">Which post?</label>
        <select id="streak-story" value={choice} onChange={(e) => setChoice(e.target.value)} className={`mt-1.5 ${field}`}>
          {options.map((c) => (
            <option key={c.id} value={c.id}>
              {c.hook.length > 52 ? `${c.hook.slice(0, 52)}…` : c.hook} ({PLATFORMS[c.platform].name})
            </option>
          ))}
          <option value={OUTSIDE}>A post I made outside Nara</option>
        </select>

        {!story && (
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] text-body" htmlFor="streak-platform">Where?</label>
              <select id="streak-platform" value={platform} onChange={(e) => setPlatform(e.target.value as PlatformId)} className={`mt-1.5 ${field}`}>
                {(Object.keys(PLATFORMS) as PlatformId[]).map((id) => (
                  <option key={id} value={id}>{PLATFORMS[id].name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] text-body" htmlFor="streak-note">What was it about? (optional)</label>
              <input id="streak-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={80} placeholder="e.g. New arrivals video" className={`mt-1.5 ${field} placeholder:text-muted`} />
            </div>
          </div>
        )}

        <button type="submit" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white transition-colors hover:bg-primary-600">
          Mark as published
        </button>
        {options.length === 0 && (
          <p className="mt-3 text-[13px] text-body">
            No saved stories left to mark. <Link href="/create" className="font-medium text-primary-600 hover:underline">Create a story</Link>
          </p>
        )}
      </form>
    </section>
  );
}

function StreakSkeleton() {
  const block = "animate-pulse rounded-2xl bg-surface-2";
  return (
    <div className="mx-auto max-w-[1240px] space-y-4" aria-busy="true" aria-label="Loading posting streak">
      <div className="h-12 w-1/2 animate-pulse rounded-xl bg-surface-2" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 pt-3 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-40 ${block}`} />
        ))}
      </div>
      <div className={`h-28 ${block}`} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className={`h-96 ${block}`} />
        <div className={`h-96 ${block}`} />
      </div>
    </div>
  );
}

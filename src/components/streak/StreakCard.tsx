"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import type { ContentItem } from "@/lib/api/content";
import { getWeeklyTarget, listManualPosts, manualPosts, naraPosts } from "@/lib/api/streak";
import { addDays, dayKey, summarise, weekStart } from "@/lib/streak";

const noop = () => () => {};

/** Dashboard summary of the posting streak: streak length, this week's dots, and the weekly target. */
export function StreakCard({ userId, content, now }: { userId: string; content: ContentItem[]; now: number }) {
  // Marked posts live on this device, so they are read after the page loads in the browser.
  const stored = useSyncExternalStore(
    noop,
    () => `${localStorage.getItem(`nara.streak.posts.${userId}`) ?? ""}|${getWeeklyTarget(userId)}`,
    () => null,
  );

  const view = useMemo(() => {
    if (stored === null) return null;
    const today = dayKey(now);
    const nara = naraPosts(content);
    const published = new Set(nara.map((p) => p.contentId));
    const posts = [...nara, ...manualPosts(listManualPosts(userId)).filter((p) => !p.contentId || !published.has(p.contentId))];
    const start = weekStart(today);
    const s = summarise(posts, today);
    return { ...s, today, target: getWeeklyTarget(userId), week: Array.from({ length: 7 }, (_, i) => addDays(start, i)) };
  }, [stored, content, now, userId]);

  return (
    <section className="rounded-2xl border border-line bg-card p-5 sm:p-6" aria-label="Posting streak">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[17px] font-medium text-navy">Posting streak</h2>
        <Link href="/streak" className="text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline">
          Open calendar
        </Link>
      </div>
      {!view ? (
        <div className="mt-4 h-[92px] animate-pulse rounded-xl bg-surface-2" />
      ) : (
        <>
          <p className="mt-4 text-[34px] leading-none font-bold tracking-[-1px] text-navy">
            {view.current}
            <span className="ml-2 text-[15px] font-medium tracking-normal text-body">
              {view.current === 1 ? "day" : "days"} in a row
            </span>
          </p>
          <ol className="mt-4 grid grid-cols-7 gap-1.5" aria-label="This week">
            {view.week.map((k, i) => {
              const posts = view.byDay.get(k) ?? [];
              const nara = posts.some((p) => p.source === "nara");
              return (
                <li key={k} className="text-center">
                  <span
                    className={`mx-auto block h-2 rounded-full ${nara ? "bg-primary-500" : posts.length ? "bg-[#79D4F2]" : "bg-surface-2"} ${k === view.today ? "outline-2 outline-offset-2 outline-primary-400/60" : ""}`}
                  />
                  <span className="mt-1.5 block font-mono text-[10px] text-muted uppercase">{"MTWTFSS"[i]}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-[13px] text-body">
            {view.thisWeek} of {view.target} posts this week.{" "}
            {view.postedToday ? "You have posted today." : view.current > 0 ? "Post today to keep it going." : "Publish a post to start your streak."}
          </p>
        </>
      )}
    </section>
  );
}

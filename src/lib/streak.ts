/**
 * Posting streak rules. Pure functions, no storage and no network.
 *
 * What counts as a post:
 *   - "nara":   a story Nara published to a connected account (it has a publishedAt time).
 *   - "manual": a post the owner says they published themselves.
 * Generated drafts, approved stories and scheduled stories never count.
 *
 * A streak is a run of calendar days (in the user's own time zone) with at least one post.
 */

export type PostSource = "nara" | "manual";

export type Post = {
  id: string;
  source: PostSource;
  /** When it was published, ISO. */
  at: string;
  /** Short label for lists, e.g. the story's first line. */
  title: string;
  platform: string | null;
  /** Saved story this post came from, when there is one. */
  contentId: string | null;
};

export const MILESTONES = [3, 7, 14, 30] as const;

/** Local calendar day as YYYY-MM-DD. */
export function dayKey(d: Date | number | string): string {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}

/** The day `n` days from `key` (negative goes back). Noon avoids daylight-saving edges. */
export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + n, 12));
}

export function postsByDay(posts: Post[]): Map<string, Post[]> {
  const map = new Map<string, Post[]>();
  for (const p of posts) {
    const k = dayKey(p.at);
    map.set(k, [...(map.get(k) ?? []), p]);
  }
  return map;
}

/**
 * Days in a row ending today. If nothing is posted yet today, the streak that ended
 * yesterday is still alive, so it is counted and `postedToday` is false.
 */
export function currentStreak(days: Set<string>, today: string): { length: number; postedToday: boolean } {
  const postedToday = days.has(today);
  let cursor = postedToday ? today : addDays(today, -1);
  let length = 0;
  while (days.has(cursor)) {
    length += 1;
    cursor = addDays(cursor, -1);
  }
  return { length, postedToday };
}

export function longestStreak(days: Set<string>): number {
  let best = 0;
  for (const k of days) {
    if (days.has(addDays(k, -1))) continue; // not the start of a run
    let len = 1;
    while (days.has(addDays(k, len))) len += 1;
    best = Math.max(best, len);
  }
  return best;
}

/** Monday of the week that contains `key`. */
export function weekStart(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  const dow = (new Date(y, m - 1, d, 12).getDay() + 6) % 7; // Monday = 0
  return addDays(key, -dow);
}

/** Posts published from Monday to Sunday of the current week. */
export function postsThisWeek(byDay: Map<string, Post[]>, today: string): number {
  const start = weekStart(today);
  let n = 0;
  for (let i = 0; i < 7; i++) n += byDay.get(addDays(start, i))?.length ?? 0;
  return n;
}

/** The next milestone above the current streak, or null once past the last one. */
export function nextMilestone(current: number): number | null {
  return MILESTONES.find((m) => m > current) ?? null;
}

export type CalendarCell = { key: string; day: number; inMonth: boolean };

/** Whole weeks (Monday first) covering the given month. `month` is 0 to 11. */
export function monthGrid(year: number, month: number): CalendarCell[] {
  const first = dayKey(new Date(year, month, 1, 12));
  const start = weekStart(first);
  const lastDay = new Date(year, month + 1, 0).getDate();
  const end = addDays(weekStart(dayKey(new Date(year, month, lastDay, 12))), 6);
  const cells: CalendarCell[] = [];
  for (let k = start; ; k = addDays(k, 1)) {
    const [y, m, d] = k.split("-").map(Number);
    cells.push({ key: k, day: d, inMonth: y === year && m - 1 === month });
    if (k === end) break;
  }
  return cells;
}

export function summarise(posts: Post[], today: string) {
  const byDay = postsByDay(posts);
  const days = new Set(byDay.keys());
  const current = currentStreak(days, today);
  return {
    byDay,
    current: current.length,
    postedToday: current.postedToday,
    longest: longestStreak(days),
    thisWeek: postsThisWeek(byDay, today),
    total: posts.length,
    viaNara: posts.filter((p) => p.source === "nara").length,
    manual: posts.filter((p) => p.source === "manual").length,
  };
}

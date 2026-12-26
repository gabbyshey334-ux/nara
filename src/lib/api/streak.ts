/**
 * Posting activity for the streak.
 *
 * Posts published through Nara come from the saved stories (status "published").
 * Posts the owner marks as published themselves have no backend home yet: the API has
 * no endpoint for them, so they are kept on this device. When the backend adds one,
 * only the three functions marked "device storage" below need to change.
 */
import { listContent, type ContentItem } from "./content";
import type { Post } from "@/lib/streak";

export type ManualPost = {
  id: string;
  /** Saved story it came from, or null for a post made outside Nara. */
  contentId: string | null;
  title: string;
  platform: string | null;
  at: string; // ISO
};

const postsKey = (userId: string) => `nara.streak.posts.${userId}`;
const targetKey = (userId: string) => `nara.streak.target.${userId}`;

export const DEFAULT_WEEKLY_TARGET = 3;
export const MAX_WEEKLY_TARGET = 14;

/* ---- device storage ---- */
export function listManualPosts(userId: string): ManualPost[] {
  try {
    const raw = localStorage.getItem(postsKey(userId));
    const list = raw ? (JSON.parse(raw) as ManualPost[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveManualPosts(userId: string, posts: ManualPost[]) {
  localStorage.setItem(postsKey(userId), JSON.stringify(posts));
}

export function markPosted(userId: string, post: Omit<ManualPost, "id">): ManualPost {
  const saved: ManualPost = { ...post, id: `m_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` };
  saveManualPosts(userId, [...listManualPosts(userId), saved]);
  return saved;
}

export function unmarkPosted(userId: string, id: string) {
  saveManualPosts(userId, listManualPosts(userId).filter((p) => p.id !== id));
}
/* ---- end device storage ---- */

export function getWeeklyTarget(userId: string): number {
  const n = Number(localStorage.getItem(targetKey(userId)));
  return Number.isInteger(n) && n >= 1 && n <= MAX_WEEKLY_TARGET ? n : DEFAULT_WEEKLY_TARGET;
}

export function setWeeklyTarget(userId: string, n: number) {
  localStorage.setItem(targetKey(userId), String(Math.min(MAX_WEEKLY_TARGET, Math.max(1, Math.round(n)))));
}

/** Stories Nara itself published. Drafts, approved and scheduled stories are left out on purpose. */
export function naraPosts(content: ContentItem[]): Post[] {
  return content
    .filter((c) => c.status === "published" && c.publishedAt)
    .map((c) => ({ id: `n_${c.id}`, source: "nara" as const, at: c.publishedAt!, title: c.hook, platform: c.platform, contentId: c.id }));
}

export function manualPosts(list: ManualPost[]): Post[] {
  return list.map((m) => ({ id: m.id, source: "manual" as const, at: m.at, title: m.title, platform: m.platform, contentId: m.contentId }));
}

export async function loadPostingActivity(userId: string): Promise<{ posts: Post[]; content: ContentItem[] }> {
  const content = await listContent({ limit: 200 });
  const nara = naraPosts(content);
  // A story Nara published is never also counted as a manual post.
  const published = new Set(nara.map((p) => p.contentId));
  const manual = manualPosts(listManualPosts(userId)).filter((p) => !p.contentId || !published.has(p.contentId));
  return { posts: [...nara, ...manual], content };
}

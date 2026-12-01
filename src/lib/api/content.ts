/**
 * Saved content (generated stories), activity and social connections.
 * Status values follow spec 2.3. Publishing status, schedules and whether a platform
 * can be posted to directly always come from the backend; the UI only shows them.
 */
import type { PlatformId } from "@/components/icons/social";
import { MOCK_MODE, ApiError, apiFetch, mockDelay } from "./client";
import { getDemoState } from "./mockDemo";
import { SAMPLE_ACTIVITY, SAMPLE_CONNECTIONS, SAMPLE_CONTENT, SAMPLE_NOW } from "./sample";

export type PublishStatus =
  | "draft"
  | "ready_for_approval"
  | "approved"
  | "scheduled"
  | "published"
  | "failed";

export const STATUS_LABEL: Record<PublishStatus, string> = {
  draft: "Draft",
  ready_for_approval: "Ready for approval",
  approved: "Approved",
  scheduled: "Scheduled",
  published: "Published",
  failed: "Failed",
};

/** Look of a generated visual. Customer visuals use the customer's brand, not Nara's colours. */
export type VisualStyle = {
  tone: "wheat" | "crust" | "cream" | "berry" | "night";
  headline: string;
  /** Image URL returned by the backend. Without one, the tone gradient is shown. */
  image?: string;
};

export type ContentItem = {
  id: string;
  hook: string;
  body: string;
  cta: string;
  productName: string;
  platform: PlatformId;
  /** e.g. "Square post", "Story", "Status", "Caption only" */
  format: string;
  objective: string;
  status: PublishStatus;
  visual: VisualStyle | null;
  /** Destination account handle when the platform is connected. */
  account: string | null;
  /** "direct": Nara can post it. "download": the user posts it themselves. Decided by the backend. */
  publishMode: "direct" | "download";
  scheduledFor: string | null; // ISO
  publishedAt: string | null; // ISO
  error: string | null;
  createdAt: string; // ISO
};

export type ActivityDay = { date: string; created: number; published: number };

export type Connection = {
  platform: PlatformId;
  handle: string | null;
  status: "connected" | "not_connected" | "needs_reconnect";
  /** False when the platform only allows downloading and posting by hand. */
  canPublish: boolean;
};

/* ---------------- mock store ---------------- */

const KEY = "nara.mock.content.v2"; // bump when sample data changes

/** Moves the fixed sample timeline so it is relative to the real "now". */
function shift(iso: string | null, by: number) {
  return iso ? new Date(new Date(iso).getTime() + by).toISOString() : null;
}

function readMock(): ContentItem[] {
  if (getDemoState() === "none") return [];
  const saved = localStorage.getItem(KEY);
  if (saved) {
    try {
      return JSON.parse(saved) as ContentItem[];
    } catch {
      /* fall through and reseed */
    }
  }
  const by = Math.round((Date.now() - SAMPLE_NOW) / 3_600_000) * 3_600_000; // whole hours keep times tidy
  const seeded = SAMPLE_CONTENT.map((c) => ({
    ...c,
    createdAt: shift(c.createdAt, by)!,
    scheduledFor: shift(c.scheduledFor, by),
    publishedAt: shift(c.publishedAt, by),
  }));
  localStorage.setItem(KEY, JSON.stringify(seeded));
  return seeded;
}

function writeMock(items: ContentItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

/** Clears saved mock edits (used by the preview-mode switcher). */
export function resetMockContent() {
  localStorage.removeItem(KEY);
}

/* ---------------- API ---------------- */

export async function listContent({ limit = 50 }: { limit?: number } = {}): Promise<ContentItem[]> {
  if (MOCK_MODE) {
    await mockDelay(550);
    return readMock()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  }
  return apiFetch<ContentItem[]>(`/content?limit=${limit}`);
}

/**
 * Approve a story the user has previewed. With `scheduleFor` it is scheduled, otherwise it is
 * published now (direct) or marked approved and ready to download (download).
 * Returns the item as the backend now sees it.
 */
export async function approveContent(id: string, opts: { scheduleFor?: string } = {}): Promise<ContentItem> {
  if (MOCK_MODE) {
    await mockDelay(900);
    const items = readMock();
    const item = items.find((c) => c.id === id);
    if (!item) throw new ApiError("Story not found", 404, "not_found");
    if (opts.scheduleFor) {
      item.status = "scheduled";
      item.scheduledFor = opts.scheduleFor;
    } else if (item.publishMode === "direct") {
      item.status = "published";
      item.publishedAt = new Date().toISOString();
      item.scheduledFor = null;
    } else {
      item.status = "approved";
    }
    item.error = null;
    writeMock(items);
    return { ...item };
  }
  return apiFetch<ContentItem>(`/content/${id}/approve`, {
    method: "POST",
    body: JSON.stringify(opts),
  });
}

/** Try publishing a failed story again. */
export async function retryPublish(id: string): Promise<ContentItem> {
  if (MOCK_MODE) {
    await mockDelay(1100);
    const items = readMock();
    const item = items.find((c) => c.id === id);
    if (!item) throw new ApiError("Story not found", 404, "not_found");
    item.status = "published";
    item.publishedAt = new Date().toISOString();
    item.error = null;
    writeMock(items);
    return { ...item };
  }
  return apiFetch<ContentItem>(`/content/${id}/retry`, { method: "POST" });
}

/** Stories created and published per day, oldest first. */
export async function getActivity(days = 14): Promise<ActivityDay[]> {
  if (MOCK_MODE) {
    await mockDelay(400);
    if (getDemoState() === "none") return [];
    const by = Math.round((Date.now() - SAMPLE_NOW) / 3_600_000) * 3_600_000; // whole hours keep times tidy
    return SAMPLE_ACTIVITY.slice(-days).map((d) => ({ ...d, date: shift(d.date, by)! }));
  }
  return apiFetch<ActivityDay[]>(`/me/activity?days=${days}`);
}

export async function getConnections(): Promise<Connection[]> {
  if (MOCK_MODE) {
    await mockDelay(350);
    return SAMPLE_CONNECTIONS;
  }
  return apiFetch<Connection[]>("/me/connections");
}

/* ---------------- formatting helpers (pure: pass `now` in) ---------------- */

export function timeAgo(iso: string, now: number) {
  const mins = Math.round((now - new Date(iso).getTime()) / 60_000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return days === 1 ? "Yesterday" : `${days} days ago`;
}

export function whenLabel(iso: string, now: number) {
  const d = new Date(iso);
  const day = new Date(now);
  const diff = Math.round(
    (new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() -
      new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime()) /
      86_400_000,
  );
  const time = d.toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit" });
  if (diff === 0) return `Today, ${time}`;
  if (diff === 1) return `Tomorrow, ${time}`;
  if (diff === -1) return `Yesterday, ${time}`;
  return `${d.toLocaleDateString("en-NG", { weekday: "short", day: "numeric", month: "short" })}, ${time}`;
}

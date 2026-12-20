/**
 * Saved content (generated stories), activity and social connections.
 * Status values follow spec 2.3. Publishing status, schedules and whether a platform
 * can be posted to directly always come from the backend; the UI only shows them.
 */
import { PLATFORM_ORDER, PLATFORMS, type PlatformId } from "@/components/icons/social";
import { API_URL, MOCK_MODE, ApiError, apiFetch, mockDelay } from "./client";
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
  /** One line on the storytelling direction Nara took (brief section 13). */
  angle?: string;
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

/* ---------------- backend mapping ---------------- */

type ApiStoryBody = {
  title: string;
  hook: string;
  narrative: string;
  valueExplanation?: string;
  cta: string;
  angle?: string;
  cardAssetId?: string;
};
type ApiSavedContent = {
  id: string;
  generation_id: string;
  title: string;
  kind: "story" | "image";
  body: ApiStoryBody;
  created_at: string;
};
type ApiGeneration = {
  id: string;
  type: "story" | "image";
  status: "pending" | "processing" | "completed" | "failed";
  offering_id: string | null;
  input: { objective?: string; platform?: string } | null;
  created_at: string;
};

/*
 * The backend's designed card currently renders without fonts (every letter is a box),
 * so Nara's own visual is shown instead. Switch on once the backend card is fixed.
 */
const USE_BACKEND_CARD = false;

/** Approvals aren't stored by the backend yet; remembered on this device until they are. */
const APPROVED_KEY = "nara.approved";
const approvedIds = () => new Set<string>(JSON.parse(localStorage.getItem(APPROVED_KEY) ?? "[]"));

/**
 * The backend doesn't store platform or format yet, so Create writes them into the objective
 * ("For Instagram (Story). Goal: …") and they are read back from there.
 */
export function buildObjective(o: { platform: PlatformId; format: string; goal: string; notes?: string }) {
  const notes = o.notes?.trim();
  return `For ${PLATFORMS[o.platform].name} (${o.format}). Goal: ${o.goal}.${notes ? ` ${notes}` : ""}`;
}

function parseObjective(text: string | undefined): { platform: PlatformId; format: string; goal: string } {
  const t = text ?? "";
  const m = t.match(/^For (.+?) \((.+?)\)\. Goal: (.+?)\./);
  const platform = (m && PLATFORM_ORDER.find((p) => PLATFORMS[p].name === m[1])) || "instagram";
  return { platform, format: m?.[2] ?? "Post", goal: m?.[3] ?? t };
}

function fromApi(c: ApiSavedContent, gen: ApiGeneration | undefined, offerings: Map<string, string>, approved: Set<string>): ContentItem {
  const b = c.body;
  const parsed = parseObjective(gen?.input?.objective);
  return {
    id: c.id,
    angle: b.angle,
    hook: b.hook,
    body: [b.narrative, b.valueExplanation].filter(Boolean).join("\n\n"),
    cta: b.cta,
    productName: (gen?.offering_id && offerings.get(gen.offering_id)) || c.title,
    platform: parsed.platform,
    format: parsed.format,
    objective: parsed.goal,
    status: approved.has(c.id) ? "approved" : "ready_for_approval",
    visual: {
      tone: "night",
      headline: b.title || c.title,
      image: USE_BACKEND_CARD && b.cardAssetId ? `${API_URL}/assets/${b.cardAssetId}/download` : undefined,
    },
    account: null,
    // No accounts can be connected yet, so everything is downloaded and posted by hand for now.
    publishMode: "download",
    scheduledFor: null,
    publishedAt: null,
    error: null,
    createdAt: c.created_at,
  };
}

async function loadContent(): Promise<ContentItem[]> {
  const [{ content }, { generations }, { offerings }] = await Promise.all([
    apiFetch<{ content: ApiSavedContent[] }>("/generations/content"),
    apiFetch<{ generations: ApiGeneration[] }>("/generations"),
    apiFetch<{ offerings: { id: string; name: string }[] }>("/offerings"),
  ]);
  const gens = new Map(generations.map((g) => [g.id, g]));
  const names = new Map(offerings.map((o) => [o.id, o.name]));
  const approved = approvedIds();
  return content
    .filter((c) => c.kind === "story")
    .map((c) => fromApi(c, gens.get(c.generation_id), names, approved))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/* ---------------- API ---------------- */

export type CreateInput = {
  offeringId: string;
  productName: string;
  platform: PlatformId;
  format: string;
  goal: string;
  notes?: string;
};

/** Writes one story. Uses one credit, only when it succeeds. Takes a few seconds. */
export async function createStory(input: CreateInput, signal?: AbortSignal): Promise<ContentItem> {
  if (MOCK_MODE) {
    await mockDelay(3200);
    if (signal?.aborted) throw new DOMException("Cancelled", "AbortError");
    const item: ContentItem = {
      id: crypto.randomUUID(),
      angle: "A small everyday moment your customer will recognise",
      hook: `Still looking for the right ${input.productName.toLowerCase()}?`,
      body: `Here is why our customers keep coming back for ${input.productName}. It is made with care, it does what it promises, and it fits into a busy Lagos day without fuss.`,
      cta: "Send us a message to order yours today.",
      productName: input.productName,
      platform: input.platform,
      format: input.format,
      objective: input.goal,
      status: "ready_for_approval",
      visual: { tone: "wheat", headline: input.productName },
      account: null,
      publishMode: "download",
      scheduledFor: null,
      publishedAt: null,
      error: null,
      createdAt: new Date().toISOString(),
    };
    writeMock([item, ...readMock()]);
    return item;
  }
  const res = await apiFetch<{ content: ApiSavedContent }>("/generations/story", {
    method: "POST",
    body: JSON.stringify({ offeringId: input.offeringId, objective: buildObjective(input) }),
    signal,
  });
  const item = (await loadContent()).find((c) => c.id === res.content.id);
  if (!item) throw new ApiError("Your story was created but couldn't be loaded. Find it in History.", 500, "load_failed");
  return item;
}

/** Saves text changes. Free: editing never uses a credit. */
export async function editStory(id: string, edits: { hook: string; body: string; cta: string }): Promise<ContentItem> {
  if (MOCK_MODE) {
    await mockDelay(500);
    const items = readMock();
    const item = items.find((c) => c.id === id);
    if (!item) throw new ApiError("Story not found", 404, "not_found");
    Object.assign(item, edits);
    writeMock(items);
    return { ...item };
  }
  // PATCH replaces the whole body, so the current one is read first and merged.
  const { content } = await apiFetch<{ content: ApiSavedContent }>(`/generations/content/${id}`);
  await apiFetch(`/generations/content/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ body: { ...content.body, hook: edits.hook, narrative: edits.body, valueExplanation: "", cta: edits.cta } }),
  });
  const item = (await loadContent()).find((c) => c.id === id);
  if (!item) throw new ApiError("Story not found", 404, "not_found");
  return item;
}

export async function deleteStory(id: string): Promise<void> {
  if (MOCK_MODE) {
    await mockDelay(400);
    writeMock(readMock().filter((c) => c.id !== id));
    return;
  }
  await apiFetch(`/generations/content/${id}`, { method: "DELETE" });
}

export async function listContent({ limit = 50 }: { limit?: number } = {}): Promise<ContentItem[]> {
  if (MOCK_MODE) {
    await mockDelay(550);
    return readMock()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  }
  return (await loadContent()).slice(0, limit);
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
  // TODO(backend): approval and scheduling need connected accounts; until then approval is kept on this device.
  if (opts.scheduleFor) throw new ApiError("Scheduling becomes available once you can connect a social account.", 400, "not_available");
  const ids = approvedIds();
  ids.add(id);
  localStorage.setItem(APPROVED_KEY, JSON.stringify([...ids]));
  const item = (await loadContent()).find((c) => c.id === id);
  if (!item) throw new ApiError("Story not found", 404, "not_found");
  return item;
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
  void id;
  throw new ApiError("Publishing from Nara isn't available yet. Download the post and share it yourself for now.", 400, "not_available");
}

/** Stories created and published per day, oldest first. */
export async function getActivity(days = 14): Promise<ActivityDay[]> {
  if (MOCK_MODE) {
    await mockDelay(400);
    if (getDemoState() === "none") return [];
    const by = Math.round((Date.now() - SAMPLE_NOW) / 3_600_000) * 3_600_000; // whole hours keep times tidy
    return SAMPLE_ACTIVITY.slice(-days).map((d) => ({ ...d, date: shift(d.date, by)! }));
  }
  const { generations } = await apiFetch<{ generations: ApiGeneration[] }>("/generations");
  const out: ActivityDay[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = days - 1; i >= 0; i--) {
    const start = today.getTime() - i * 86_400_000;
    const created = generations.filter((g) => {
      const t = Date.parse(g.created_at);
      return g.status === "completed" && t >= start && t < start + 86_400_000;
    }).length;
    out.push({ date: new Date(start).toISOString(), created, published: 0 }); // TODO: published counts from /publishing/logs
  }
  return out;
}

export async function getConnections(): Promise<Connection[]> {
  if (MOCK_MODE) {
    await mockDelay(350);
    return SAMPLE_CONNECTIONS;
  }
  const [{ supported }, { connections }] = await Promise.all([
    apiFetch<{ supported: string[] }>("/publishing/platforms"),
    apiFetch<{ connections: { platform: string; handle?: string | null; username?: string | null }[] }>("/publishing/connections"),
  ]);
  return PLATFORM_ORDER.map((p) => {
    const c = connections.find((x) => x.platform === p);
    return {
      platform: p,
      handle: c ? (c.handle ?? c.username ?? null) : null,
      status: c ? "connected" : "not_connected",
      canPublish: supported.includes(p),
    };
  });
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

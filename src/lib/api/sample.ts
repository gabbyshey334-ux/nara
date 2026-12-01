/**
 * One sample business ("Sunrise Bakehouse") used in two places:
 *  - the landing page previews of the dashboard (as fixed data), and
 *  - mock mode, where the timeline is shifted to the real current time.
 * It is demo content only. Never shown as a real customer's data.
 */
import type { ActivityDay, Connection, ContentItem } from "./content";
import type { Entitlement } from "./entitlement";
import type { BusinessProfile } from "./profile";

/** 1 Dec 2026, 09:00 in Lagos. Fixed so server-rendered previews are deterministic. */
export const SAMPLE_NOW = Date.UTC(2026, 11, 1, 8, 0);

const HOUR = 3_600_000;
const at = (hours: number) => new Date(SAMPLE_NOW + hours * HOUR).toISOString();

export const SAMPLE_PROFILE: BusinessProfile = {
  businessName: "Sunrise Bakehouse",
  businessType: "products",
  category: "Food & drink",
  description: "We bake slow-fermented sourdough and pastries fresh every morning in Lekki.",
  offerings: [
    { id: "o1", name: "Classic sourdough loaf", description: "" },
    { id: "o2", name: "Butter croissants", description: "" },
    { id: "o3", name: "Weekend pastry box", description: "" },
    { id: "o4", name: "Family loaf", description: "" },
  ],
  audience: "Busy parents and office workers in Lagos",
  customerProblems: "Supermarket bread goes stale in a day",
  benefits: "Stays soft for days and is easy on the stomach",
  differentiators: "24-hour fermentation, no preservatives",
  objections: "",
  tone: ["Warm", "Friendly", "Down-to-earth"],
  goals: ["More sales or orders", "Build trust"],
  platforms: ["Instagram", "Facebook", "WhatsApp Status"],
};

export const SAMPLE_ENTITLEMENT: Entitlement = {
  status: "active",
  pack: { id: "pro-30d", tier: "pro", durationDays: 30, startedAt: at(-11 * 24), expiresAt: at(19 * 24) },
  units: { total: 20, used: 8, remaining: 12 },
};

const base = {
  body: "",
  cta: "",
  account: "@sunrisebakehouse",
  publishMode: "direct" as const,
  scheduledFor: null,
  publishedAt: null,
  error: null,
};

export const SAMPLE_CONTENT: ContentItem[] = [
  {
    ...base,
    id: "c1",
    hook: "The 5am loaf your mornings deserve.",
    body: "We start the dough the day before, so by 5am it's ready. Slow fermentation means it stays soft for days and sits easy on the stomach.",
    cta: "Order before 8pm for tomorrow's batch.",
    productName: "Classic sourdough loaf",
    platform: "instagram",
    format: "Square post",
    objective: "Drive orders",
    status: "ready_for_approval",
    visual: { tone: "wheat", headline: "The 5am loaf", image: "/samples/sb-c1.webp" },
    scheduledFor: at(23),
    createdAt: at(-3),
  },
  {
    ...base,
    id: "c2",
    hook: "Why our croissants take three days to make.",
    body: "Day one, the dough. Day two, 27 layers of butter. Day three, a slow rise and a hot oven. That's why they shatter when you bite.",
    cta: "Reserve a box for Saturday.",
    productName: "Butter croissants",
    platform: "instagram",
    format: "Story",
    objective: "Build trust",
    status: "ready_for_approval",
    visual: { tone: "crust", headline: "3 days. 27 layers.", image: "/samples/sb-c2.webp" },
    createdAt: at(-20),
  },
  {
    ...base,
    id: "c3",
    hook: "Sunday lunch, sorted by Friday.",
    body: "Our family loaf feeds six and slices clean for sandwiches. Order by Friday and we'll have it ready for pickup on Sunday morning.",
    cta: "Send us a message to order.",
    productName: "Family loaf",
    platform: "facebook",
    account: "Sunrise Bakehouse",
    format: "Feed post",
    objective: "Drive orders",
    status: "ready_for_approval",
    visual: { tone: "cream", headline: "Feeds six", image: "/samples/sb-c3.webp" },
    createdAt: at(-27),
  },
  {
    ...base,
    id: "c4",
    hook: "Meet the baker who starts at 3am.",
    body: "Tunde has baked with us for six years. He's the reason the first loaves are out before the school run.",
    cta: "Come say hi at the Lekki shop.",
    productName: "Classic sourdough loaf",
    platform: "instagram",
    format: "Square post",
    objective: "Build trust",
    status: "scheduled",
    visual: { tone: "night", headline: "Up at 3am", image: "/samples/sb-c4.webp" },
    scheduledFor: at(2 * 24 + 1),
    createdAt: at(-30),
  },
  {
    ...base,
    id: "c5",
    hook: "Bread that's still soft on Friday.",
    body: "Bought on Monday, still soft on Friday. No preservatives, just time.",
    cta: "Reply to this status to order.",
    productName: "Classic sourdough loaf",
    platform: "whatsapp",
    account: null,
    publishMode: "download",
    format: "Status",
    objective: "Drive orders",
    status: "published",
    visual: { tone: "wheat", headline: "Still soft on Friday", image: "/samples/sb-c5.webp" },
    publishedAt: at(-44),
    createdAt: at(-50),
  },
  {
    ...base,
    id: "c6",
    hook: "Why we never use preservatives.",
    body: "Long fermentation does the job preservatives do in supermarket bread. It keeps the crumb moist and the crust crisp.",
    cta: "Taste the difference this weekend.",
    productName: "Classic sourdough loaf",
    platform: "facebook",
    account: "Sunrise Bakehouse",
    format: "Feed post",
    objective: "Answer doubts",
    status: "published",
    visual: { tone: "cream", headline: "Nothing added", image: "/samples/sb-c6.webp" },
    publishedAt: at(-3 * 24),
    createdAt: at(-3 * 24 - 4),
  },
  {
    ...base,
    id: "c7",
    hook: "No preservatives. Here's how it still lasts.",
    body: "A quick look at what 24 hours of fermentation does to a loaf.",
    cta: "Follow for more from the bakehouse.",
    productName: "Classic sourdough loaf",
    platform: "tiktok",
    account: null,
    publishMode: "download",
    format: "Caption only",
    objective: "Answer doubts",
    status: "draft",
    visual: null,
    createdAt: at(-3 * 24 - 8),
  },
  {
    ...base,
    id: "c8",
    hook: "Weekend pastry box, back by demand.",
    body: "Four croissants, two pain au chocolat and two cinnamon knots. Only 40 boxes each Saturday.",
    cta: "Reserve yours before Thursday.",
    productName: "Weekend pastry box",
    platform: "instagram",
    format: "Square post",
    objective: "Launch",
    status: "failed",
    visual: { tone: "berry", headline: "The box is back", image: "/samples/sb-c8.webp" },
    error: "Instagram didn't accept the post this time. You can try again.",
    createdAt: at(-4 * 24),
  },
];

const CREATED = [1, 0, 2, 1, 0, 0, 3, 1, 2, 0, 1, 2, 1, 2];
const PUBLISHED = [0, 1, 1, 1, 0, 0, 1, 2, 1, 0, 0, 1, 1, 0];

/** Last 14 days, oldest first. */
export const SAMPLE_ACTIVITY: ActivityDay[] = CREATED.map((created, i) => ({
  date: at(-(13 - i) * 24),
  created,
  published: PUBLISHED[i],
}));

export const SAMPLE_CONNECTIONS: Connection[] = [
  { platform: "instagram", handle: "@sunrisebakehouse", status: "connected", canPublish: true },
  { platform: "facebook", handle: "Sunrise Bakehouse", status: "connected", canPublish: true },
  { platform: "whatsapp", handle: null, status: "not_connected", canPublish: false },
  { platform: "tiktok", handle: null, status: "not_connected", canPublish: true },
];

/**
 * Business profile ("brand memory"). Fields follow spec section 3.2.
 * The backend stores it and feeds the latest version into generation.
 */
import { MOCK_MODE, apiFetch, mockDelay } from "./client";

export type BusinessType = "products" | "services" | "both";

export type Offering = { id: string; name: string; description: string };

export type BusinessProfile = {
  businessName: string;
  businessType: BusinessType | null;
  category: string;
  description: string;
  offerings: Offering[];
  audience: string;
  customerProblems: string;
  benefits: string;
  differentiators: string;
  objections: string;
  tone: string[];
  goals: string[];
  platforms: string[];
};

export const EMPTY_PROFILE: BusinessProfile = {
  businessName: "",
  businessType: null,
  category: "",
  description: "",
  offerings: [],
  audience: "",
  customerProblems: "",
  benefits: "",
  differentiators: "",
  objections: "",
  tone: [],
  goals: [],
  platforms: [],
};

const MOCK_PROFILE_KEY = "nara.mock.profile";

/* ---------------- backend mapping ---------------- */

type ApiProfile = {
  business_type: "product" | "service" | null;
  business_name: string | null;
  category: string | null;
  description: string | null;
  audience: string | null;
  customer_problems: string | null;
  benefits: string | null;
  differentiators: string | null;
  objections: string | null;
  tone_personality: string | null;
  goals: string | null;
  platform_preferences: string | null;
};

type ApiOffering = { id: string; kind: "product" | "service"; name: string; description: string | null };

const list = (v: string | null) => (v ? v.split(",").map((x) => x.trim()).filter(Boolean) : []);
const join = (v: string[]) => v.join(", ");

function fromApi(p: ApiProfile, offerings: ApiOffering[]): BusinessProfile {
  const kinds = new Set(offerings.map((o) => o.kind));
  return {
    businessName: p.business_name ?? "",
    // The backend stores product or service; a mix of offering kinds means "both".
    businessType: kinds.size > 1 ? "both" : p.business_type === "service" ? "services" : p.business_type === "product" ? "products" : null,
    category: p.category ?? "",
    description: p.description ?? "",
    offerings: offerings.map((o) => ({ id: o.id, name: o.name, description: o.description ?? "" })),
    audience: p.audience ?? "",
    customerProblems: p.customer_problems ?? "",
    benefits: p.benefits ?? "",
    differentiators: p.differentiators ?? "",
    objections: p.objections ?? "",
    tone: list(p.tone_personality),
    goals: list(p.goals),
    platforms: list(p.platform_preferences),
  };
}

function toApi(p: BusinessProfile): Partial<ApiProfile> {
  return {
    // TODO(backend): business_type only accepts product|service; "both" is sent as product for now.
    business_type: p.businessType === "services" ? "service" : p.businessType ? "product" : undefined, // omitted when unanswered
    business_name: p.businessName,
    category: p.category,
    description: p.description,
    audience: p.audience,
    customer_problems: p.customerProblems,
    benefits: p.benefits,
    differentiators: p.differentiators,
    objections: p.objections,
    tone_personality: join(p.tone),
    goals: join(p.goals),
    platform_preferences: join(p.platforms),
  };
}

/** Brings the backend's offerings in line with the profile's list. */
async function syncOfferings(profile: BusinessProfile): Promise<void> {
  const { offerings: current } = await apiFetch<{ offerings: ApiOffering[] }>("/offerings");
  const byId = new Map(current.map((o) => [o.id, o]));
  const keep = new Set(profile.offerings.map((o) => o.id));
  const kind = profile.businessType === "services" ? "service" : "product";
  await Promise.all([
    ...profile.offerings.map((o) => {
      const existing = byId.get(o.id);
      const body = JSON.stringify({ kind: existing?.kind ?? kind, name: o.name, description: o.description });
      if (!existing) return apiFetch("/offerings", { method: "POST", body });
      if (existing.name !== o.name || (existing.description ?? "") !== o.description) {
        return apiFetch(`/offerings/${existing.id}`, { method: "PUT", body });
      }
      return null;
    }),
    ...current.filter((o) => !keep.has(o.id)).map((o) => apiFetch(`/offerings/${o.id}`, { method: "DELETE" })),
  ]);
}

async function loadFromApi(): Promise<BusinessProfile | null> {
  const [{ profile }, { offerings }] = await Promise.all([
    apiFetch<{ profile: ApiProfile | null }>("/me/business-profile"),
    apiFetch<{ offerings: ApiOffering[] }>("/offerings"),
  ]);
  return profile ? fromApi(profile, offerings) : null;
}

export async function getProfile(): Promise<BusinessProfile | null> {
  if (MOCK_MODE) {
    await mockDelay(300);
    const raw = localStorage.getItem(MOCK_PROFILE_KEY);
    return raw ? (JSON.parse(raw) as BusinessProfile) : null;
  }
  return loadFromApi();
}

export async function saveProfile(profile: BusinessProfile): Promise<BusinessProfile> {
  if (MOCK_MODE) {
    await mockDelay(1100);
    localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(profile));
    return profile;
  }
  await apiFetch("/me/business-profile", { method: "PUT", body: JSON.stringify(toApi(profile)) });
  await syncOfferings(profile);
  return (await loadFromApi()) ?? profile;
}

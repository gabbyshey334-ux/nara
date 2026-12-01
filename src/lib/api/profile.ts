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

export async function getProfile(): Promise<BusinessProfile | null> {
  if (MOCK_MODE) {
    await mockDelay(300);
    const raw = localStorage.getItem(MOCK_PROFILE_KEY);
    return raw ? (JSON.parse(raw) as BusinessProfile) : null;
  }
  return apiFetch<BusinessProfile | null>("/profile");
}

export async function saveProfile(profile: BusinessProfile): Promise<BusinessProfile> {
  if (MOCK_MODE) {
    await mockDelay(1100);
    localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(profile));
    return profile;
  }
  return apiFetch<BusinessProfile>("/profile", {
    method: "PUT",
    body: JSON.stringify(profile),
  });
}

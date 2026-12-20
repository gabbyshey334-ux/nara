/**
 * Authentication.
 *
 * Real mode: email + password. The backend sets an httpOnly `nara_session`
 * cookie on login; the frontend never sees it and only asks the backend who is
 * signed in (GET /auth/session). Google sign-in is currently suspended on the
 * backend, so it is only offered in mock mode.
 */
import { ApiError, MOCK_MODE, apiFetch, mockDelay } from "./client";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  /** Whether onboarding (the business profile) is complete. */
  hasProfile: boolean;
};

/** User as the backend returns it. */
type ApiUser = {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  role: "user" | "admin" | "deleted" | "unverified";
  created_at: string;
};

export const GOOGLE_SIGN_IN = MOCK_MODE;

const MOCK_SESSION_KEY = "nara.mock.session";

function readMockUser(): User | null {
  const raw = localStorage.getItem(MOCK_SESSION_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

/** Only same-site paths are allowed as a post-login destination. */
export function safeNext(next: string | null | undefined, fallback = "/dashboard") {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

async function onboardingComplete(): Promise<boolean> {
  try {
    const res = await apiFetch<{ complete: boolean }>("/me/onboarding");
    return res.complete;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return false; // no profile yet
    throw e;
  }
}

async function toUser(u: ApiUser): Promise<User> {
  return {
    id: u.id,
    name: u.name ?? u.email.split("@")[0],
    email: u.email,
    avatarUrl: u.avatar_url,
    hasProfile: await onboardingComplete(),
  };
}

/** Returns the signed-in user, or null if signed out. Browser only. */
export async function getCurrentUser(): Promise<User | null> {
  if (MOCK_MODE) {
    const user = readMockUser();
    if (!user) return null;
    return { ...user, hasProfile: localStorage.getItem("nara.mock.profile") !== null };
  }
  try {
    const { user } = await apiFetch<{ user: ApiUser }>("/auth/session");
    return await toUser(user);
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null;
    throw e;
  }
}

function mockSignIn(name = "Demo User", email = "demo@example.com"): User {
  const user: User = {
    id: "mock-user-1",
    name,
    email,
    avatarUrl: null,
    hasProfile: localStorage.getItem("nara.mock.profile") !== null,
  };
  localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(user));
  return user;
}

/** Signs in and returns the in-app path to go to next. */
export async function logIn(email: string, password: string, next: string | null): Promise<string> {
  if (MOCK_MODE) {
    await mockDelay(700);
    const user = mockSignIn(undefined, email);
    return user.hasProfile ? safeNext(next) : "/onboarding";
  }
  const { user } = await apiFetch<{ user: ApiUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const me = await toUser(user);
  return me.hasProfile ? safeNext(next) : "/onboarding";
}

export type RegisterResult = {
  /** Only returned by the backend in development, where no email is sent. */
  devVerifyToken: string | null;
};

export async function register(name: string, email: string, password: string): Promise<RegisterResult> {
  if (MOCK_MODE) {
    await mockDelay(800);
    return { devVerifyToken: "mock-token" };
  }
  const res = await apiFetch<{ devVerifyUrl?: string }>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
  return { devVerifyToken: tokenFrom(res.devVerifyUrl) };
}

export async function resendVerification(email: string): Promise<RegisterResult> {
  if (MOCK_MODE) {
    await mockDelay(600);
    return { devVerifyToken: "mock-token" };
  }
  const res = await apiFetch<{ devVerifyUrl?: string }>("/auth/resend-verification", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
  return { devVerifyToken: tokenFrom(res.devVerifyUrl) };
}

function tokenFrom(url: string | undefined) {
  if (!url) return null;
  try {
    return new URL(url).searchParams.get("token");
  } catch {
    return null;
  }
}

export async function verifyEmail(token: string): Promise<void> {
  if (MOCK_MODE) {
    await mockDelay(700);
    return;
  }
  await apiFetch(`/auth/verify-email?token=${encodeURIComponent(token)}`);
}

export async function forgotPassword(email: string): Promise<void> {
  if (MOCK_MODE) {
    await mockDelay(700);
    return;
  }
  await apiFetch("/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
}

export async function resetPassword(token: string, password: string): Promise<void> {
  if (MOCK_MODE) {
    await mockDelay(700);
    return;
  }
  await apiFetch("/auth/reset-password", { method: "POST", body: JSON.stringify({ token, password }) });
}

/** Mock mode only: Google sign-in is suspended on the backend. */
export async function signInWithGoogle(next: string): Promise<string | null> {
  await mockDelay(900);
  const user = mockSignIn();
  return user.hasProfile ? safeNext(next) : "/onboarding";
}

export async function signOut(): Promise<void> {
  if (MOCK_MODE) {
    localStorage.removeItem(MOCK_SESSION_KEY);
    return;
  }
  await apiFetch("/auth/logout", { method: "POST" });
}

/**
 * Authentication.
 *
 * Real flow: the browser is sent to the backend's Google OAuth endpoint; the
 * backend completes OAuth, sets an httpOnly session cookie and redirects
 * back. The frontend never sees Google tokens. It only asks the backend who
 * is signed in (GET /auth/me).
 */
import { API_URL, ApiError, MOCK_MODE, apiFetch, mockDelay } from "./client";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  /** Backend tells us whether this user still needs onboarding. */
  hasProfile: boolean;
};

const MOCK_SESSION_KEY = "nara.mock.session";

function readMockUser(): User | null {
  const raw = localStorage.getItem(MOCK_SESSION_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

/** Returns the signed-in user, or null if signed out. Browser only. */
export async function getCurrentUser(): Promise<User | null> {
  if (MOCK_MODE) {
    const user = readMockUser();
    if (!user) return null;
    // keep hasProfile in sync with mock profile storage
    return { ...user, hasProfile: localStorage.getItem("nara.mock.profile") !== null };
  }
  try {
    return await apiFetch<User>("/auth/me");
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null;
    throw e;
  }
}

/**
 * Starts Google sign-in. `next` is where to land afterwards (validated as a
 * same-site path). In real mode this leaves the page for the backend's OAuth
 * endpoint and never resolves with a path. In mock mode it signs in locally
 * and returns the in-app path the caller should navigate to.
 */
export async function signInWithGoogle(next: string): Promise<string | null> {
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  if (MOCK_MODE) {
    await mockDelay(900);
    const user: User = {
      id: "mock-user-1",
      name: "Demo User",
      email: "demo@example.com",
      avatarUrl: null,
      hasProfile: localStorage.getItem("nara.mock.profile") !== null,
    };
    localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(user));
    return user.hasProfile ? safeNext : "/onboarding";
  }
  // Full-page navigation to the backend's OAuth endpoint (another origin), not an app route.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.href = `${API_URL}/auth/google?next=${encodeURIComponent(safeNext)}`;
  return null;
}

export async function signOut(): Promise<void> {
  if (MOCK_MODE) {
    localStorage.removeItem(MOCK_SESSION_KEY);
    return;
  }
  await apiFetch("/auth/logout", { method: "POST" });
}

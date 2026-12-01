/**
 * Shared API settings.
 *
 * When NEXT_PUBLIC_API_URL is unset the frontend runs in mock mode: every
 * call in src/lib/api/* resolves against browser storage so screens can be
 * built and tested before the backend exists. Never put secrets here; this
 * file ships to the browser.
 */

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";
export const MOCK_MODE = API_URL === "";

/** Error shape every API call rejects with, mock or real. */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: "include", // backend owns the session cookie
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(body.message ?? "Something went wrong. Please try again.", res.status, body.code);
  }
  return res.json() as Promise<T>;
}

/** Small artificial delay so mock mode exercises loading states. */
export const mockDelay = (ms = 700) => new Promise((r) => setTimeout(r, ms));

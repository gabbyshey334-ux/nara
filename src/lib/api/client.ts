/**
 * Shared API settings.
 *
 * Real mode: set NEXT_PUBLIC_API_URL=/api/v1 and NARA_BACKEND_URL to the
 * backend's address. next.config.ts passes /api/v1 through to the backend so
 * the session cookie stays on this site's domain.
 *
 * When NEXT_PUBLIC_API_URL is unset the frontend runs in mock mode: every
 * call in src/lib/api/* resolves against browser storage. Never put secrets
 * here; this file ships to the browser.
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
  const isForm = typeof FormData !== "undefined" && init?.body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include", // backend owns the session cookie
      headers: isForm ? init?.headers : { "Content-Type": "application/json", ...init?.headers },
    });
  } catch {
    throw new ApiError("We couldn't reach Nara. Check your connection and try again.", 0, "network");
  }
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!res.ok) {
    // Backend errors look like { error: { message, code, reqId } }.
    const err = (body as { error?: { message?: string; code?: string } } | null)?.error;
    throw new ApiError(err?.message ?? friendlyStatus(res.status), res.status, err?.code);
  }
  return body as T;
}

function friendlyStatus(status: number) {
  if (status === 401) return "Please sign in to continue.";
  if (status === 429) return "Too many attempts. Please wait a moment and try again.";
  if (status >= 500) return "Nara is having trouble right now. Please try again shortly.";
  return "Something went wrong. Please try again.";
}

/** Small artificial delay so mock mode exercises loading states. */
export const mockDelay = (ms = 700) => new Promise((r) => setTimeout(r, ms));

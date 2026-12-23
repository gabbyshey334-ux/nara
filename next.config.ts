import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Lets a second dev server (mock mode) or a check build run beside the main one.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  /*
   * The backend's session cookie is SameSite=Lax, so the browser must talk to it
   * on this site's own domain. /api/v1/* is passed through to NARA_BACKEND_URL
   * (server-side only, never shipped to the browser).
   */
  async headers() {
    // Standard browser protections for every page.
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ];
    return [
      { source: "/:path*", headers: security },
      // The service worker must never be served stale, or notification fixes won't reach people.
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
    ];
  },
  async rewrites() {
    const backend = process.env.NARA_BACKEND_URL;
    return backend ? [{ source: "/api/v1/:path*", destination: `${backend.replace(/\/$/, "")}/api/v1/:path*` }] : [];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

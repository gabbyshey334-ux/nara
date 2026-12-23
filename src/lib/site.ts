/*
 * Public facts about the live site. The environment can override both.
 */

/** Full address of the live site, e.g. https://nara.ng (no trailing slash). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Contact address shown in the footer and on the legal pages (revision brief section 16). */
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "narawebsite01@gmail.com";

export const SITE_NAME = "Nara";
export const SITE_TAGLINE = "Business storytelling, where narratives flow";
export const SITE_DESCRIPTION =
  "Nara helps businesses turn what they know about their products and services into interesting, relatable stories and visual content that help customers understand what they offer and why it matters.";

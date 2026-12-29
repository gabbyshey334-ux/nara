import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* Search engines may read the public pages only. Account screens stay out of search results. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/create", "/history", "/profile", "/brand-memory", "/rescue", "/showcase", "/streak", "/billing", "/settings", "/onboarding", "/api/", "/verify-email", "/reset-password"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

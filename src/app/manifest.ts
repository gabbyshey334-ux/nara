import type { MetadataRoute } from "next";

/* Lets people add Nara to their home screen. On iPhone this is required for push notifications. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nara",
    short_name: "Nara",
    description: "Business storytelling, where narratives flow.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#183B66",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

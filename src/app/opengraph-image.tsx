import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/* The picture shown when a Nara link is shared on WhatsApp, X, Facebook or LinkedIn. */
export const alt = "Nara: your business has a story. Let's make people care about it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/nara-wordmark-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0a111d 0%, #183B66 55%, #1e6fd9 100%)",
          color: "#ffffff",
        }}
      >
        <img src={logoSrc} alt="" width={238} height={80} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 980 }}>
            Your business has a story. Let&apos;s make people care about it.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#bcd6f7" }}>Business storytelling. Where narratives flow.</div>
        </div>
      </div>
    ),
    size,
  );
}

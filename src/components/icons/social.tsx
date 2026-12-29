import { ICON_PATHS } from "./socialPaths";

export type PlatformId = "instagram" | "facebook" | "tiktok" | "linkedin" | "x" | "whatsapp";

export const PLATFORMS: Record<PlatformId, { name: string; color: string; short: string }> = {
  instagram: { name: "Instagram", color: "#FF0069", short: "IG" },
  facebook: { name: "Facebook", color: "#0866FF", short: "FB" },
  tiktok: { name: "TikTok", color: "#000000", short: "TT" },
  linkedin: { name: "LinkedIn", color: "#0A66C2", short: "in" },
  x: { name: "X", color: "#000000", short: "X" },
  whatsapp: { name: "WhatsApp Status", color: "#25D366", short: "WA" },
};

export const PLATFORM_ORDER: PlatformId[] = ["instagram", "facebook", "tiktok", "linkedin", "x", "whatsapp"];

/** The platforms Nara offers for now (founder, 29 Dec 2026). The others stay defined so older saved content still displays. */
export const SUPPORTED_PLATFORMS: PlatformId[] = ["instagram", "whatsapp", "facebook"];

/** Maps the labels used in onboarding ("WhatsApp Status") to a platform id. */
export function platformFromLabel(label: string): PlatformId | null {
  const l = label.toLowerCase();
  if (l.startsWith("whatsapp")) return "whatsapp";
  return (PLATFORM_ORDER.find((p) => PLATFORMS[p].name.toLowerCase() === l) ?? null) as PlatformId | null;
}

const LINKEDIN = (
  <>
    <rect width="24" height="24" rx="4" fill="currentColor" />
    <circle cx="7" cy="7.2" r="1.7" fill="white" />
    <rect x="5.4" y="9.6" width="3.2" height="8.9" fill="white" />
    <path
      fill="white"
      d="M10.6 9.6h3.05v1.3c.47-.86 1.6-1.6 3.12-1.6 2.75 0 3.53 1.75 3.53 4.35v4.85h-3.2v-4.3c0-1.17-.25-2.2-1.55-2.2-1.38 0-1.75 1-1.75 2.27v4.23h-3.2z"
    />
  </>
);

/**
 * A platform's logo. `variant="brand"` uses the platform colour, `"mono"` inherits currentColor,
 * `"tile"` draws a white logo on a rounded tile in the platform colour.
 */
export function SocialIcon({
  platform,
  size = 18,
  variant = "brand",
  className = "",
  title,
}: {
  platform: PlatformId;
  size?: number;
  variant?: "brand" | "mono" | "tile";
  className?: string;
  title?: string;
}) {
  const meta = PLATFORMS[platform];
  const label = title ?? meta.name;

  if (variant === "tile") {
    const bg = platform === "instagram"
      ? "linear-gradient(45deg,#FEDA75 0%,#FA7E1E 25%,#D62976 50%,#962FBF 75%,#4F5BD5 100%)"
      : meta.color;
    return (
      <span
        role="img"
        aria-label={label}
        className={`inline-grid shrink-0 place-items-center rounded-[28%] text-white ${className}`}
        style={{ width: size, height: size, background: bg }}
      >
        <Glyph platform={platform} size={Math.round(size * 0.56)} tile />
      </span>
    );
  }

  return (
    <span role="img" aria-label={label} className={`inline-flex shrink-0 ${className}`} style={{ color: variant === "brand" ? meta.color : undefined }}>
      <Glyph platform={platform} size={size} />
    </span>
  );
}

function Glyph({ platform, size, tile = false }: { platform: PlatformId; size: number; tile?: boolean }) {
  if (platform === "linkedin") {
    // On a tile the square itself is the tile, so draw only the letters.
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={tile ? { color: "transparent" } : undefined}>
        {LINKEDIN}
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={ICON_PATHS[platform]} />
    </svg>
  );
}

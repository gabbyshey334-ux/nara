import Image from "next/image";
import type { VisualStyle } from "@/lib/api/content";

/*
 * Stand-in for a generated story visual until the backend returns real image URLs.
 * Uses the customer's brand look (warm bakery tones in the sample), not Nara colours.
 */
const TONES: Record<
  VisualStyle["tone"],
  { bg: string; shape: string; text: string }
> = {
  wheat: {
    bg: "linear-gradient(150deg,#fdeccc 0%,#eebf7f 58%,#c98a4b 100%)",
    shape: "#f8d9a6",
    text: "#3b2412",
  },
  crust: {
    bg: "linear-gradient(150deg,#6e3518 0%,#b8692f 55%,#efb46c 100%)",
    shape: "#d78b47",
    text: "#fff7ea",
  },
  cream: {
    bg: "linear-gradient(150deg,#fffaf1 0%,#f7e3c2 60%,#ecc58e 100%)",
    shape: "#f3d3a0",
    text: "#3b2412",
  },
  berry: {
    bg: "linear-gradient(150deg,#4b1830 0%,#a3355a 55%,#ee8a78 100%)",
    shape: "#c85570",
    text: "#fff3f0",
  },
  night: {
    bg: "linear-gradient(160deg,#1c1a2b 0%,#3b3357 55%,#c98a4b 120%)",
    shape: "#5b4c78",
    text: "#fff7ea",
  },
};

export function StoryVisual({
  visual,
  brand = "SB",
  thumb = false,
  className = "",
}: {
  visual: VisualStyle;
  brand?: string;
  /** Small list thumbnail: hides the headline. */
  thumb?: boolean;
  className?: string;
}) {
  const t = TONES[visual.tone];
  return (
    <div
      aria-hidden="true"
      className={`@container relative overflow-hidden ${className}`}
      style={{ background: t.bg }}
    >
      {visual.image ? (
        <>
          <Image
            src={visual.image}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, 420px"
            className="object-cover"
          />
          {!thumb && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          )}
        </>
      ) : (
        <>
          <div
            className="absolute -right-[18%] -bottom-[24%] aspect-square w-[70%] rounded-full opacity-80"
            style={{ background: t.shape }}
          />
          <div className="absolute right-[14%] bottom-[18%] aspect-[5/3] w-[38%] rounded-[45%] bg-white/25 shadow-[inset_0_-6px_12px_rgba(0,0,0,0.12)]" />
          <div className="absolute top-[10%] right-[12%] aspect-square w-[10%] rounded-full bg-white/50" />
        </>
      )}
      {!thumb && (
        <>
          <span className="absolute top-[7%] left-[7%] grid aspect-square w-[13%] min-w-5 place-items-center rounded-[22%] bg-white text-[4.2cqw] font-semibold text-[#3b2412] shadow-sm">
            {brand}
          </span>
          <p
            className="absolute bottom-[9%] left-[7%] w-[60%] text-[9.5cqw] leading-[1.02] font-semibold tracking-[-0.03em] text-balance"
            style={{ color: visual.image ? "#ffffff" : t.text }}
          >
            {visual.headline}
          </p>
        </>
      )}
    </div>
  );
}

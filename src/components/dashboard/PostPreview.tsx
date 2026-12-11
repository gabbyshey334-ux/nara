import { PLATFORMS, SocialIcon } from "@/components/icons/social";
import type { ContentItem } from "@/lib/api/content";
import { StoryVisual } from "./StoryVisual";

export function initials(name: string) {
  return name
    .replace(/^@/, "")
    .split(/[\s._-]+/)
    .filter((w) => /^[\p{L}\p{N}]/u.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

const isVertical = (item: Pick<ContentItem, "format" | "platform">) =>
  item.platform === "tiktok" || /story|status|reel/i.test(item.format);

/**
 * How the post will look on its platform: a feed post, a vertical story/status, or a caption.
 * Shown before approval so the user sees exactly what goes out (spec: preview, then approve).
 */
export function PostPreview({
  item,
  businessName,
  className = "",
}: {
  item: Pick<ContentItem, "hook" | "body" | "cta" | "platform" | "format" | "visual" | "account">;
  businessName: string;
  className?: string;
}) {
  const brand = initials(businessName);
  const name = item.account ?? businessName;
  const platform = PLATFORMS[item.platform];

  if (item.visual && isVertical(item)) {
    return (
      <div className={`relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[22px] bg-navy text-white shadow-[0_24px_60px_-28px_rgba(24,59,102,0.6)] ${className}`}>
        <div className="absolute inset-0">
          <StoryVisual visual={item.visual} brand={brand} thumb className="size-full" />
        </div>
        <div className="absolute inset-x-3 top-3 flex gap-1" aria-hidden="true">
          <span className="h-0.5 flex-1 rounded-full bg-white" />
          <span className="h-0.5 flex-1 rounded-full bg-white/40" />
        </div>
        <div className="absolute inset-x-3 top-6 flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-full bg-white text-[10px] font-semibold text-[#3b2412]">{brand}</span>
          <span className="truncate text-[12px] font-medium drop-shadow">{name}</span>
          <SocialIcon platform={item.platform} variant="mono" size={14} className="ml-auto text-white drop-shadow" />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
          <p className="text-[14px] leading-snug font-semibold">{item.hook}</p>
          <p className="mt-1 text-[12px] text-white/85">{item.cta}</p>
        </div>
      </div>
    );
  }

  return (
    <article className={`overflow-hidden rounded-2xl border border-line bg-white text-left shadow-[0_24px_60px_-30px_rgba(24,59,102,0.45)] ${className}`}>
      <header className="flex items-center gap-2.5 px-3.5 py-3">
        <span className="grid size-8 place-items-center rounded-full bg-[#f7e3c2] text-[11px] font-semibold text-[#3b2412]">{brand}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-navy">{name}</span>
          <span className="block text-[11px] text-muted">{item.format}</span>
        </span>
        <SocialIcon platform={item.platform} size={16} title={platform.name} />
      </header>
      {item.visual ? (
        <StoryVisual visual={item.visual} brand={brand} className={item.platform === "instagram" ? "aspect-square" : "aspect-[4/3]"} />
      ) : (
        <div className="mx-3.5 rounded-xl bg-surface-2 px-4 py-6 text-center font-mono text-[11px] text-muted">Caption only, no visual</div>
      )}
      {item.platform === "instagram" && item.visual && (
        <div className="flex gap-3 px-3.5 pt-3 text-navy" aria-hidden="true">
          {["M12 20s-7-4.4-7-9.5A4 4 0 0112 8a4 4 0 017 2.5C19 15.6 12 20 12 20z", "M4 18l1.3-3.6A7.5 7.5 0 1112 19.5a7.6 7.6 0 01-4.3-1.3z", "M21 4L3 11l7 2.5L12.5 21z"].map((d) => (
            <svg key={d} width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
              <path d={d} />
            </svg>
          ))}
        </div>
      )}
      <div className="space-y-1 px-3.5 pt-2.5 pb-3.5 text-[13px] leading-relaxed">
        <p className="text-navy">
          <span className="font-semibold">{name} </span>
          <span className="font-medium">{item.hook}</span>
        </p>
        {item.body && <p className="line-clamp-3 text-body">{item.body}</p>}
        {item.cta && <p className="font-medium text-navy">{item.cta}</p>}
      </div>
    </article>
  );
}

import Image from "next/image";
import { initials } from "@/components/dashboard/PostPreview";
import { PLATFORMS, SocialIcon } from "@/components/icons/social";
import { example } from "@/lib/landing/examples";

const EX = example("bread");

function Action({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <span className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium ${primary ? "bg-primary-500 text-white" : "bg-surface text-navy ring-1 ring-line"}`}>
      {children}
    </span>
  );
}

/** Brand Memory, shown as a small floating card. */
function MemoryCard() {
  return (
    <div className="w-[250px] rounded-2xl bg-white/95 p-4 text-left shadow-[0_24px_60px_-28px_rgba(24,59,102,0.55)] ring-1 ring-line backdrop-blur">
      <p className="flex items-center gap-2 font-mono text-[10px] tracking-wide text-primary-600 uppercase">
        <span className="size-1.5 rounded-full bg-success" /> Brand memory
      </p>
      <p className="mt-2 text-[14px] font-semibold text-navy">{EX.business}</p>
      <dl className="mt-3 space-y-2 text-[12px]">
        {[
          ["Sells", "Agege bread, fresh every morning"],
          ["Customers", "Families and office workers nearby"],
          ["Voice", "Warm, playful, very Lagos"],
        ].map(([k, v]) => (
          <div key={k} className="grid grid-cols-[70px_1fr] gap-2">
            <dt className="text-muted">{k}</dt>
            <dd className="text-navy">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** "What needs improvement?" chips (brief section 13). */
function FeedbackCard() {
  return (
    <div className="w-[260px] rounded-2xl bg-white/95 p-4 text-left shadow-[0_24px_60px_-28px_rgba(24,59,102,0.55)] ring-1 ring-line backdrop-blur">
      <p className="text-[13px] font-medium text-navy">Want it different?</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {["Make it more Nigerian", "Shorter", "Try another angle", "Too formal"].map((c, i) => (
          <span key={c} className={`rounded-full px-2.5 py-1 text-[12px] ${i === 0 ? "bg-primary-500 text-white" : "bg-surface text-body ring-1 ring-line"}`}>
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The hero shows the product itself: a finished story on Nara's result screen,
 * with the business's Brand Memory and the feedback options around it.
 */
export function HeroVisual() {
  return (
    <div
      role="img"
      aria-label={`Nara's result screen showing a ${PLATFORMS[EX.platform].name} story for ${EX.business}, with options to edit, copy, save or regenerate it.`}
      className="relative mx-auto w-full max-w-[980px]"
    >
      <div className="absolute top-20 -left-[200px] z-10 hidden animate-float xl:block">
        <MemoryCard />
      </div>
      <div className="absolute -right-[200px] bottom-20 z-10 hidden animate-float [animation-delay:-3s] xl:block">
        <FeedbackCard />
      </div>

      <div className="overflow-hidden rounded-[28px] bg-white/70 p-2 shadow-[0_50px_120px_-50px_rgba(24,59,102,0.6)] ring-1 ring-white backdrop-blur">
        <div className="overflow-hidden rounded-[22px] bg-white text-left ring-1 ring-line">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
            <span className="grid size-8 place-items-center rounded-full bg-[#25D366]/10">
              <SocialIcon platform={EX.platform} size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold text-navy">Your story is ready</p>
              <p className="truncate text-[12px] text-muted">
                {EX.business} · {PLATFORMS[EX.platform].name}
              </p>
            </div>
            <span className="hidden rounded-full bg-success-50 px-2.5 py-1 font-mono text-[11px] text-success sm:inline">Saved</span>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[380px]">
              <Image src={EX.image} alt="" fill priority sizes="(max-width: 768px) 100vw, 440px" className="object-cover" style={{ objectPosition: EX.focus }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 grid size-10 place-items-center rounded-xl bg-white text-[12px] font-bold text-[#7c3f12] shadow-md">
                {initials(EX.business)}
              </span>
              <p className="absolute inset-x-4 bottom-4 text-[22px] leading-[1.1] font-bold tracking-[-0.5px] text-white sm:text-[26px]">
                Some breakfasts just need good Agege bread.
              </p>
            </div>

            <div className="flex flex-col p-5 sm:p-6">
              <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[12px] text-navy ring-1 ring-accent">
                <span aria-hidden="true">✦</span> Story direction: {EX.approach.toLowerCase().replace(/\.$/, "")}
              </p>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-body">
                {EX.after.map((p, i) => (
                  <p key={p} className={i === 0 ? "font-semibold text-navy" : ""}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <Action primary>Share to WhatsApp</Action>
                <Action>Edit</Action>
                <Action>Copy</Action>
                <Action>Regenerate</Action>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets: feedback options under the card. */}
      <div className="mt-4 flex justify-center xl:hidden">
        <FeedbackCard />
      </div>
    </div>
  );
}

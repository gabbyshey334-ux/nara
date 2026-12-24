import Image from "next/image";
import { initials } from "@/components/dashboard/PostPreview";
import { PLATFORMS, SocialIcon } from "@/components/icons/social";
import { EXAMPLES, type Example } from "@/lib/landing/examples";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

function Before({ ex }: { ex: Example }) {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-surface p-5 ring-1 ring-line">
      <p className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-muted uppercase">
        <span className="size-1.5 rounded-full bg-muted/60" /> Before Nara
      </p>
      <p className="mt-3 text-[15px] leading-relaxed text-body">{ex.before}</p>
      <p className="mt-auto pt-4 text-[12px] text-muted">Says it&apos;s available. Doesn&apos;t say why anyone should care.</p>
    </div>
  );
}

function After({ ex }: { ex: Example }) {
  return (
    <div className="relative flex h-full flex-col rounded-2xl bg-card p-5 shadow-[0_24px_60px_-30px_rgba(24,59,102,0.45)] ring-1 ring-primary-200 sm:p-6">
      <p className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-primary-600 uppercase">
        <span className="size-1.5 rounded-full bg-primary-500" /> After Nara
      </p>
      <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-body sm:text-[16px]">
        {ex.after.map((p, i) => (
          <p key={p} className={i === 0 ? "font-semibold text-navy" : i === ex.after.length - 1 ? "font-medium text-primary-600" : ""}>
            {p}
          </p>
        ))}
      </div>
      <p className="mt-auto flex items-start gap-2 pt-5 text-[12px] text-body">
        <span aria-hidden="true" className="text-primary-500">✦</span>
        {ex.approach}
      </p>
    </div>
  );
}

function Photo({ ex, className = "" }: { ex: Example; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-ink ${className}`}>
      <Image src={ex.image} alt={`${ex.kind}: example product photo`} fill sizes="(max-width: 1024px) 100vw, 340px" className="object-cover" style={{ objectPosition: ex.focus }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent via-70% to-black/55" />
      <div className="absolute inset-x-3 top-3 flex items-center gap-2 text-white">
        <span className="grid size-8 place-items-center rounded-full bg-card text-[11px] font-bold text-navy">{initials(ex.business)}</span>
        <span className="truncate text-[13px] font-medium drop-shadow">{ex.business}</span>
        <span className="ml-auto grid size-7 place-items-center rounded-full bg-card/90" title={PLATFORMS[ex.platform].name}>
          <SocialIcon platform={ex.platform} size={14} />
        </span>
      </div>
      <p className="absolute bottom-3 left-3 rounded-full bg-white/20 px-2.5 py-1 font-mono text-[10px] tracking-wide text-white uppercase backdrop-blur-sm">{ex.kind}</p>
    </div>
  );
}

/**
 * Brief section 5: three Nigerian businesses, each with its own photo and a before/after.
 * Desktop: photo, Before and After side by side. Phones: stacked, After first so the result leads.
 * The layout alternates so the three don't read as one repeated template.
 */
export function Transformation() {
  return (
    <section id="examples" aria-labelledby="examples-title" className="scroll-mt-24 bg-surface py-[90px] sm:py-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The Nara transformation"
            title={<span id="examples-title">Same business. A story worth reading.</span>}
            subtitle="Three Nigerian businesses, three different ways in. The difference isn't more words. It's the right ones."
          />
        </Reveal>

        <div className="mt-12 space-y-6 sm:mt-16 sm:space-y-8">
          {EXAMPLES.map((ex, i) => (
            <Reveal key={ex.id}>
              <article aria-label={ex.kind} className="rounded-[28px] bg-card p-3 ring-1 ring-line sm:p-4">
                <div
                  className={`grid grid-cols-[minmax(0,1fr)] gap-3 sm:gap-4 lg:items-stretch ${
                    i === 1
                      ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_300px]"
                      : "lg:grid-cols-[300px_minmax(0,1fr)_minmax(0,1.25fr)]"
                  }`}
                >
                  <Photo ex={ex} className={`order-1 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[340px] ${i === 1 ? "lg:order-3" : "lg:order-1"}`} />
                  <div className={`order-3 ${i === 1 ? "lg:order-1" : "lg:order-2"}`}>
                    <Before ex={ex} />
                  </div>
                  <div className={`order-2 ${i === 1 ? "lg:order-2" : "lg:order-3"}`}>
                    <After ex={ex} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-[620px] text-center text-[13px] leading-relaxed text-muted">
          Short demonstrations. Real Nara content is always built from the product details, prices and customer information your business gives it.
        </p>
      </Container>
    </section>
  );
}

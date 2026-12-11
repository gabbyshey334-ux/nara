import Image from "next/image";
import { initials } from "@/components/dashboard/PostPreview";
import { PLATFORMS, SocialIcon } from "@/components/icons/social";
import { INDUSTRY_STORIES, type IndustryStory } from "@/lib/landing/industries";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/** A finished story as it would appear in a feed: the business's photo, Nara's words. */
export function IndustryCard({ s, className = "" }: { s: IndustryStory; className?: string }) {
  return (
    <article
      className={`group relative aspect-[4/5] w-[240px] shrink-0 overflow-hidden rounded-[22px] bg-navy text-left text-white shadow-[0_24px_50px_-28px_rgba(24,59,102,0.55)] transition-transform duration-300 hover:-translate-y-1.5 sm:w-[270px] ${className}`}
    >
      <Image
        src={s.image}
        alt=""
        fill
        sizes="270px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ objectPosition: s.focus ?? "50% 50%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />
      <header className="absolute inset-x-3.5 top-3.5 flex items-center gap-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[11px] font-semibold text-navy">
          {initials(s.business)}
        </span>
        <span className="min-w-0 flex-1 truncate text-[13px] font-medium drop-shadow">{s.business}</span>
        <span className="grid size-7 place-items-center rounded-full bg-white/90" title={PLATFORMS[s.platform].name}>
          <SocialIcon platform={s.platform} size={15} />
        </span>
      </header>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <span className="inline-flex rounded-full bg-white/20 px-2.5 py-1 font-mono text-[10px] tracking-wide uppercase backdrop-blur-sm">
          {s.industry}
        </span>
        <p className="mt-2.5 text-[22px] leading-[1.1] font-semibold tracking-[-0.5px] text-balance">{s.headline}</p>
        <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-white/85">{s.hook}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-accent">
          {s.cta} <span aria-hidden="true">→</span>
        </p>
      </div>
    </article>
  );
}

function Row({ items, reverse = false }: { items: IndustryStory[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="group/row relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <ul
        className={`flex w-max gap-4 sm:gap-5 ${reverse ? "animate-marquee-reverse" : "animate-marquee-slow"} group-hover/row:[animation-play-state:paused]`}
      >
        {doubled.map((s, i) => (
          <li key={`${s.id}-${i}`} aria-hidden={i >= items.length}>
            <IndustryCard s={s} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Replaces the plain "made for" text strip with real example stories across industries. */
export function IndustryShowcase() {
  const half = Math.ceil(INDUSTRY_STORIES.length / 2);
  return (
    <section aria-labelledby="industries-title" className="pt-10 pb-[90px] sm:pt-16 sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Built for every business"
            title={<span id="industries-title">One Nara. Every kind of business.</span>}
            subtitle="Tailors, kitchens, salons, estate agents, skincare brands. Nara learns what makes each one different and tells that story. Sample stories below."
          />
        </Reveal>
      </Container>
      <div className="mt-10 space-y-1 sm:mt-14">
        <Row items={INDUSTRY_STORIES.slice(0, half)} />
        <Row items={INDUSTRY_STORIES.slice(half)} reverse />
      </div>
    </section>
  );
}

import { Container, NaraIcon, SectionHeading } from "@/components/ui";
import { PLATFORMS, PLATFORM_ORDER, SocialIcon } from "@/components/icons/social";
import { Reveal } from "@/components/Reveal";

// Launch platforms are still to be confirmed (spec section 10).
// Same list as onboarding. Which ones allow direct posting is decided by the backend.

export function Platforms() {
  return (
    <section className="pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Platforms"
            title="Made for the places your customers scroll"
            subtitle="Publish directly where the platform allows it. Everywhere else, download a ready-to-post version in the right format."
          />
        </Reveal>

        <Reveal className="mt-14">
          <div className="mx-auto flex max-w-[860px] flex-col items-center">
            <NaraIcon size={104} className="size-[88px] drop-shadow-[0_20px_30px_rgba(24,59,102,0.35)] sm:size-[104px]" />

            {/* connector lines: one drop per platform at the centre of each of 6 columns */}
            <svg viewBox="0 0 600 70" preserveAspectRatio="none" className="h-[56px] w-full" aria-hidden="true">
              <path d="M300 0v30" stroke="var(--primary-200)" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
              <path d="M50 70V42a12 12 0 0112-12h476a12 12 0 0112 12v28" stroke="var(--primary-200)" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
              <path d="M150 30v40M250 30v40M350 30v40M450 30v40" stroke="var(--primary-200)" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>

            <ul className="grid w-full grid-cols-6">
              {PLATFORM_ORDER.map((p) => (
                <li key={p} className="flex flex-col items-center gap-2 px-1">
                  <span className="grid size-12 place-items-center rounded-2xl border border-line bg-white shadow-[0_12px_30px_-18px_rgba(24,59,102,0.45)] transition-transform hover:-translate-y-1 sm:size-[76px]">
                    <SocialIcon platform={p} variant="tile" size={30} className="sm:hidden" />
                    <SocialIcon platform={p} variant="tile" size={44} className="hidden sm:inline-grid" />
                  </span>
                  <span className="text-center text-[11px] leading-tight text-body sm:text-sm">{PLATFORMS[p].name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

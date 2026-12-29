import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { SocialIcon, type PlatformId } from "@/components/icons/social";
import { Reveal } from "@/components/Reveal";
import { EXAMPLES } from "@/lib/landing/examples";

const WHEN = ["Today", "Yesterday", "3 days ago"];

export function FeatureHistory() {
  return (
    <section aria-labelledby="history-title" className="bg-surface py-[90px] sm:py-[130px]">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div aria-hidden="true" className="rounded-[28px] bg-card p-4 ring-1 ring-line sm:p-6">
              <p className="text-[20px] font-bold tracking-[-0.5px] text-navy">History</p>
              <p className="mt-1 text-[13px] text-muted">Every story you&apos;ve made.</p>
              <ul className="mt-4 space-y-2.5">
                {EXAMPLES.map((ex, i) => (
                  <li key={ex.id} className="lift flex items-center gap-3 rounded-2xl bg-surface p-3.5 ring-1 ring-line">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card ring-1 ring-line">
                      <SocialIcon platform={ex.platform as PlatformId} size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-navy">{ex.after[0]}</p>
                      <p className="mt-0.5 text-[12px] text-muted">
                        {ex.kind} · {WHEN[i]}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-card px-3 py-1.5 text-[12px] font-medium text-navy ring-1 ring-line">Open</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <Eyebrow>Content history</Eyebrow>
            <h2 id="history-title" className="mt-4 text-[32px] leading-[1.12] font-bold tracking-[-1px] text-balance text-navy sm:text-[46px]">
              Good ideas don&apos;t get lost.
            </h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-body">
              A caption that worked last month is hard to find in your phone notes. Everything you create in Nara is kept
              in one place, so you can open it again, edit it and reuse it.
            </p>
            <ButtonLink href="/signup" variant="light" className="mt-8">
              Start building your library
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

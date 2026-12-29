import { ButtonLink, Check, Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { FlowBackground } from "./FlowBackground";

/* What Nara remembers: the same eight things onboarding asks (brief sections 8 and 11). */
const MEMORY = [
  ["Business", "Owambe Threads"],
  ["Industry", "Ankara and native wear"],
  ["Sells", "Ready-to-wear and made-to-measure Ankara"],
  ["Customers", "Women 25 to 45 who love a good celebration"],
  ["Problem solved", "Standing out at owambes without overspending"],
  ["What's different", "Fittings in 48 hours, alterations free"],
  ["Voice", "Warm, confident, a little playful"],
  ["Goals", "More repeat buyers before December"],
];

export function BrandMemory() {
  return (
    <section aria-labelledby="memory-title" className="relative isolate overflow-hidden bg-ink py-[90px] text-white sm:py-[130px]">
      <FlowBackground className="-z-10 opacity-40 [&>div:last-child]:hidden" threads={false} />
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <Eyebrow className="border-white/20 bg-white/10 text-white">Brand memory</Eyebrow>
            <h2 id="memory-title" className="mt-4 text-[32px] leading-[1.12] font-bold tracking-[-1px] text-balance sm:text-[46px]">
              Explain your business once. Nara remembers it every time.
            </h2>
            <p className="mt-5 max-w-[500px] text-[17px] leading-relaxed text-white/75">
              What you sell, who buys it, the problems you solve and how you like to sound. Nara keeps it all, so every
              story is about your business, not a template with your name on it.
            </p>
            <ul className="mt-7 space-y-3">
              {["Built from a short, one-question-at-a-time chat", "Edit it any time and Nara uses the latest version", "Works for products and services"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[15px] font-medium">
                  <Check className="text-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <ButtonLink href="/signup" variant="light" className="mt-8">
              Set up your Brand Memory
            </ButtonLink>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[28px] bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur">
              <div className="rounded-[22px] bg-card p-5 text-navy sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[15px] font-semibold">Your brand memory</p>
                  <span className="rounded-full bg-success-50 px-2.5 py-1 font-mono text-[11px] text-success">Used in every story</span>
                </div>
                <dl className="mt-4 divide-y divide-line">
                  {MEMORY.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[minmax(0,110px)_minmax(0,1fr)] gap-3 py-2.5 sm:grid-cols-[140px_minmax(0,1fr)]">
                      <dt className="text-[13px] text-muted">{k}</dt>
                      <dd className="text-[14px] font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

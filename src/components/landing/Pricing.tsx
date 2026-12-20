import { getPacks, TRIAL } from "@/lib/api/packs";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PricingCards } from "./PricingCards";

export async function Pricing() {
  const packs = await getPacks();
  return (
    <section id="pricing" className="scroll-mt-24 pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Pay once for the time you need"
            subtitle="One-time packs, not subscriptions. Pick how long you want Nara for, then choose Basic or Pro."
          />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-[1220px]">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-accent-soft p-5 ring-1 ring-accent sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-[17px] font-semibold text-navy">Try Nara free for {TRIAL.days} days</p>
              <p className="mt-1 text-[15px] text-body">
                Eligible new businesses get {TRIAL.credits} credits to create their first stories before choosing a pack.
              </p>
            </div>
            <ButtonLink href="/signup" className="shrink-0">
              Create with Nara
            </ButtonLink>
          </div>
        </Reveal>
        <PricingCards packs={packs} />
      </Container>
    </section>
  );
}

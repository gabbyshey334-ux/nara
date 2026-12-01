import { getPacks } from "@/lib/api/packs";
import { Container, SectionHeading } from "@/components/ui";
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
        <PricingCards packs={packs} />
      </Container>
    </section>
  );
}

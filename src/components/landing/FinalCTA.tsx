import { ButtonLink } from "@/components/ui";
import { IndustryCard } from "./IndustryShowcase";
import { INDUSTRY_STORIES } from "@/lib/landing/industries";
import { Reveal } from "@/components/Reveal";

const FAN = ["salon", "jollof", "perfume"].map((id) => INDUSTRY_STORIES.find((s) => s.id === id)!);

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-5 py-[100px] sm:px-[30px]">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]"
      />
      <Reveal className="mx-auto flex max-w-[640px] flex-col items-center text-center">
        <div aria-hidden="true" className="mb-12 flex items-end justify-center">
          {FAN.map((s, i) => (
            <div
              key={s.id}
              className={`${i === 1 ? "z-10 -translate-y-4" : i === 0 ? "translate-x-10 -rotate-[8deg] sm:translate-x-12" : "-translate-x-10 rotate-[8deg] sm:-translate-x-12"}`}
            >
              <IndustryCard s={s} className="!w-[150px] sm:!w-[200px] [&_p+p]:hidden" />
            </div>
          ))}
        </div>
        <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-1px] text-balance sm:text-[48px]">
          Give every product a story worth sharing
        </h2>
        <p className="mt-4 max-w-[460px] text-base leading-relaxed text-body">
          Set up your brand in minutes and create your first story today.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/login">Get started with Google</ButtonLink>
          <ButtonLink href="#pricing" variant="light">
            See pricing
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

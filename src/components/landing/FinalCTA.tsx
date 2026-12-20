import { ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { FlowBackground } from "./FlowBackground";

export function FinalCTA() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-navy px-5 py-[90px] text-center text-white sm:py-[120px]">
        <FlowBackground className="-z-10 opacity-60 [&>div:last-child]:hidden" />
        <Reveal className="mx-auto flex max-w-[720px] flex-col items-center">
          <h2 className="text-[36px] leading-[1.08] font-extrabold tracking-[-1.4px] text-balance sm:text-[60px] sm:tracking-[-2.2px]">
            Your next post could say more.
          </h2>
          <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-white/80 sm:text-lg">
            Your business has stories worth telling. Let Nara help you tell them.
          </p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/signup" variant="brand">
              Create with Nara
            </ButtonLink>
            <ButtonLink href="#examples" variant="light">
              See what Nara can do
            </ButtonLink>
          </div>
          <p className="mt-12 font-mono text-[12px] tracking-[0.2em] text-accent uppercase">Where narratives flow</p>
        </Reveal>
      </div>
    </section>
  );
}

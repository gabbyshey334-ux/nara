import { ButtonLink } from "@/components/ui";
import { FlowBackground } from "./FlowBackground";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-surface pt-[120px] pb-20 sm:pt-[150px] sm:pb-28">
      <FlowBackground className="-z-10 opacity-60" />

      <div className="mx-auto flex max-w-[1340px] flex-col items-center px-5 text-center sm:px-[30px]">
        <h1 className="max-w-[880px] text-[40px] leading-[1.06] font-extrabold tracking-[-1.6px] text-balance text-navy sm:text-[64px] sm:tracking-[-2.6px] lg:text-[72px]">
          Your business has a story.{" "}
          <span className="bg-[linear-gradient(100deg,#183B66_0%,#3B82F6_60%,#4F8FF7_100%)] dark:bg-[linear-gradient(100deg,#B9E6F8_0%,#7CB0FB_55%,#4F8FF7_100%)] bg-clip-text text-transparent">Let&apos;s make people care about it.</span>
        </h1>
        <p className="mt-6 max-w-[620px] text-[17px] leading-[1.7] text-body sm:text-lg">
          You already know what you sell. Nara helps you turn that knowledge into interesting, relatable stories and
          visual content that help customers understand what you offer and why it matters.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href="/signup" className="shadow-[0_14px_30px_-12px_rgba(59,130,246,0.85)]">
            Create with Nara
          </ButtonLink>
          <ButtonLink href="#examples" variant="light">
            See what Nara can do
          </ButtonLink>
        </div>

        <div className="mt-14 w-full sm:mt-20">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

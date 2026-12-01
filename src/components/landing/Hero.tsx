import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { DashboardPreview, DashboardPreviewMobile, SamplePost } from "@/components/dashboard/DashboardPreview";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[120px] sm:pt-[147px]">
      {/* Full-bleed sky photo, like the reference hero. Swap /hero/nara-sky.webp for a real photo any time. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[820px] sm:h-[960px]">
        <Image src="/hero/nara-sky.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%]" />
        {/* Darkens the top so white text stays readable, then fades into the page. */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/45 via-navy/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent via-white/70 to-white" />
      </div>

      <div className="mx-auto flex max-w-[1340px] flex-col items-center px-5 text-center sm:px-[30px]">
        <h1 className="max-w-[760px] text-[38px] leading-[1.1] font-medium tracking-[-1.5px] text-balance text-white sm:text-[60px] sm:tracking-[-2px]">
          Tell the story behind what you sell
        </h1>
        <p className="mt-5 max-w-[560px] text-[17px] leading-[1.7] text-white/85 sm:text-lg">
          Nara learns your business once, then turns every product and service into a clear story
          and a matching visual that shows customers why it matters.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/login">Get started with Google</ButtonLink>
          <ButtonLink href="#how-it-works" variant="light">
            See how it works
          </ButtonLink>
        </div>

        <div className="relative mt-14 w-full max-w-[1240px] pb-16 sm:mt-20">
          {/* Phones get the phone layout of the dashboard so it stays readable. */}
          <div className="mx-auto w-full max-w-[360px] sm:hidden">
            <DashboardPreviewMobile />
          </div>
          <div className="mx-auto hidden w-full max-w-[1000px] sm:mr-auto sm:ml-0 sm:block sm:w-[80%] xl:w-full">
            <DashboardPreview />
          </div>
          <p className="mt-12 mb-4 font-mono text-[11px] tracking-wide text-muted uppercase sm:hidden">And the story it made</p>
          <div className="mx-auto w-full max-w-[220px] sm:absolute sm:top-[-30px] sm:right-0 sm:mt-0 sm:w-[190px] sm:max-w-none lg:w-[230px] xl:right-4 xl:w-[250px]">
            <div className="animate-float">
              <SamplePost id="c2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

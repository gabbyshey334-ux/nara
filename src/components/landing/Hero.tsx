import { ButtonLink, Check } from "@/components/ui";
import { FlowBackground } from "./FlowBackground";
import { HeroVisual } from "./HeroVisual";

/* Business types named in the founder's brief. Six entries: the rotation below is timed for six. */
const AUDIENCES = ["fashion brands", "jewellery sellers", "food businesses", "skincare brands", "retail shops", "service providers"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-surface pt-[120px] pb-20 sm:pt-[150px] sm:pb-28">
      <FlowBackground className="-z-10 opacity-60" />

      <div className="mx-auto flex max-w-[1340px] flex-col items-center px-5 text-center sm:px-[30px]">
        <p className="hero-rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/60 py-1.5 pr-4 pl-3 text-[14px] text-body backdrop-blur">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#79D4F2]" />
          Storytelling for
          <span className="rotator text-navy">
            {AUDIENCES.map((a, i) => (
              <span key={a} style={{ animationDelay: `${i * 2.4}s` }} aria-hidden={i > 0}>
                {a}
              </span>
            ))}
          </span>
        </p>
        <h1 className="max-w-[980px] text-[36px] leading-[1.06] font-extrabold tracking-[-1.6px] text-balance text-navy sm:text-[64px] sm:tracking-[-2.6px] lg:text-[72px]">
          <span className="hero-line block">Turn what you know about your business</span>{" "}
          <span className="hero-line block bg-[linear-gradient(100deg,#B9E6F8_0%,#7CB0FB_55%,#4F8FF7_100%)] bg-clip-text pb-[0.08em] text-transparent [animation-delay:160ms]">
            into content people connect with.
          </span>
        </h1>
        <p className="hero-rise mt-6 max-w-[620px] text-[17px] leading-[1.7] text-body [animation-delay:380ms] sm:text-lg">
          Nara learns your brand, your products and your customers, then helps you create personalised storytelling
          content for them. No more struggling every day to figure out what to post.
        </p>
        <div className="hero-rise mt-8 flex w-full flex-col justify-center gap-3 [animation-delay:520ms] sm:w-auto sm:flex-row">
          <ButtonLink href="/signup" className="shadow-[0_14px_30px_-12px_rgba(59,130,246,0.85)]">
            Get Started
          </ButtonLink>
          <ButtonLink href="#how-it-works" variant="light">
            See How It Works
          </ButtonLink>
        </div>
        <ul className="hero-rise mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-body [animation-delay:620ms]">
          {["Built for Nigerian businesses", "Remembers your brand", "Works on your phone"].map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check className="size-4 text-[#79D4F2]" />
              {t}
            </li>
          ))}
        </ul>

        <div className="hero-device mt-14 w-full [animation-delay:700ms] sm:mt-20">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

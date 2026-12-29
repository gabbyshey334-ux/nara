import Image from "next/image";
import { PLATFORMS, SocialIcon, type PlatformId } from "@/components/icons/social";
import { example } from "@/lib/landing/examples";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const EX = example("ankara");

/* The three platforms Nara supports for now. */
const SHOWN: PlatformId[] = ["instagram", "facebook", "whatsapp"];

/* Brief section 10: the Nara Showcase flow. */
const FLOW = [
  ["Upload", "A product photo or short video"],
  ["Choose a platform", "Nara writes for how each one works"],
  ["Generate", "Story and caption built around your product"],
  ["Review", "Edit anything before it goes anywhere"],
  ["Approve", "Nothing is shared without your say-so"],
  ["Download", "Save the visual and copy the caption, ready to share"],
];

export function Showcase() {
  return (
    <section aria-labelledby="showcase-title" className="py-[90px] sm:py-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Nara Showcase"
            title={<span id="showcase-title">Your products have a story. Let&apos;s bring it to life.</span>}
            subtitle="Upload what you sell and Nara builds the content around it. Your product stays your product: same shape, packaging, logo and labels."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-8 sm:mt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14">
          <Reveal>
            <div className="relative mx-auto grid max-w-[560px] grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-3 rounded-[28px] bg-surface p-3 ring-1 ring-line sm:gap-4 sm:p-4">
              <div className="relative overflow-hidden rounded-2xl bg-ink">
                <Image src={EX.image} alt="Ankara outfits uploaded as the product photo" fill sizes="240px" className="object-cover" style={{ objectPosition: "50% 30%" }} />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-card/90 px-2.5 py-1 font-mono text-[10px] tracking-wide text-navy uppercase">Your upload</span>
              </div>
              <div className="flex flex-col gap-3 py-1">
                <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Platform</p>
                <div className="flex flex-wrap gap-1.5">
                  {SHOWN.map((p) => (
                    <span key={p} className={`grid size-9 place-items-center rounded-xl ${p === "instagram" ? "bg-card shadow-md ring-2 ring-primary-500" : "bg-card ring-1 ring-line"}`} title={PLATFORMS[p].name}>
                      <SocialIcon platform={p} size={18} />
                    </span>
                  ))}
                </div>
                <div className="mt-1 rounded-xl bg-card p-3.5 text-[13px] leading-relaxed text-body ring-1 ring-line">
                  <p className="font-semibold text-navy">{EX.after[0]}</p>
                  <p className="mt-1.5">{EX.after[1]}</p>
                  <p className="mt-2 text-primary-600">#Owambe #AnkaraStyles #LagosFashion</p>
                </div>
                <div className="mt-auto flex gap-2 text-[12px] font-medium" aria-hidden="true">
                  <span className="flex-1 rounded-lg bg-primary-500 py-2 text-center text-white">Approve</span>
                  <span className="flex-1 rounded-lg bg-card py-2 text-center text-navy ring-1 ring-line">Edit</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ol className="relative space-y-1">
              {FLOW.map(([title, body], i) => (
                <li key={title} className="relative flex gap-4 rounded-2xl p-3 transition-colors hover:bg-surface">
                  <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-primary-50 font-mono text-[13px] font-semibold text-primary-600 ring-4 ring-white">
                    {i + 1}
                  </span>
                  {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute top-12 left-[29px] h-[calc(100%-24px)] w-px bg-primary-100" />}
                  <div>
                    <p className="text-[16px] font-semibold text-navy">{title}</p>
                    <p className="text-[14px] text-body">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-2xl bg-surface p-4 text-[13px] leading-relaxed text-body ring-1 ring-line">
              Today you download your content and share it yourself, which is also how WhatsApp Status works. Publishing
              from Nara to connected accounts is coming soon, through each platform&apos;s official sign-in and never your password.
            </p>
            <ButtonLink href="/signup" className="mt-6">
              Showcase a product
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

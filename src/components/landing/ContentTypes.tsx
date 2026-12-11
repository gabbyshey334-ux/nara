import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/* Brief section 9: ten kinds of content. Each sample line is a short illustration, not a full output. */
const TYPES = [
  { name: "Product storytelling", sample: "The necklace that completes your outfit." },
  { name: "Service explanations", sample: "What actually happens during a deep-cleaning visit, step by step." },
  { name: "Educational content", sample: "Three signs your hair needs a break from braids." },
  { name: "Promotional content", sample: "This weekend only: a free gele with every aso-ebi order." },
  { name: "Trust-building content", sample: "Why we bake before 6am, every single day." },
  { name: "Customer-focused content", sample: "Planning a wedding on a budget? Start here." },
  { name: "Product introductions", sample: "Meet our new sardine bread. Same softness, more breakfast." },
  { name: "Engagement content", sample: "Tea or akara with your Agege bread? Settle it in the comments." },
  { name: "Launch announcements", sample: "Our December collection drops Friday. Here's the story behind it." },
  { name: "Campaign content", sample: "Five days of Detty December looks, one outfit a day." },
];

const TONES = ["bg-primary-50 text-primary-600", "bg-accent-soft text-navy", "bg-success-50 text-success", "bg-surface-2 text-navy"];

export function ContentTypes() {
  return (
    <section aria-labelledby="types-title" className="py-[90px] sm:py-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What Nara creates"
            title={<span id="types-title">More than just captions. Better ways to communicate your business.</span>}
            subtitle="Introduce a product, explain a service, teach, build trust or run a campaign. Nara picks the right shape for what you want to say."
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-3 sm:mt-16 sm:grid-cols-2 lg:grid-cols-5">
          {TYPES.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 5) * 60}>
              <div className="group flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(24,59,102,0.5)]">
                <span className={`w-fit rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wide uppercase ${TONES[i % TONES.length]}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[16px] leading-snug font-semibold text-navy">{t.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-body italic">&ldquo;{t.sample}&rdquo;</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

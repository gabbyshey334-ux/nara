import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* Brief: why Nara. */
const REASONS = [
  {
    title: "It remembers your business",
    body: "Brand memory means you explain yourself once, and every story starts from what's true about your business.",
    icon: <path {...ico} d="M12 3a6 6 0 016 6c0 2.5-1.5 4-3 5v3H9v-3c-1.5-1-3-2.5-3-5a6 6 0 016-6zM9 21h6" />,
    wide: true,
  },
  {
    title: "Stories about you, not anyone",
    body: "Built from your products, customers and voice, so it couldn't be posted by the shop next door.",
    icon: <path {...ico} d="M4 5h16v11H8l-4 4V5zM8 9h8M8 12h5" />,
  },
  {
    title: "More than captions",
    body: "Product stories, explainers, trust-building posts, launches and campaigns.",
    icon: <path {...ico} d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  },
  {
    title: "Visuals to match",
    body: "Images built around your real product and logo, in your brand's look.",
    icon: <path {...ico} d="M3 5h18v14H3zM8 11a2 2 0 100-4 2 2 0 000 4zM21 15l-5-5-9 9" />,
    wide: true,
  },
  {
    title: "You stay in control",
    body: "Edit, refine or regenerate. Nothing is shared or published until you approve it.",
    icon: <path {...ico} d="M5 4h14v16H5zM9 12l2 2 4-4" />,
    wide: true,
  },
];

export function WhyNara() {
  return (
    <section aria-labelledby="why-title" className="py-[90px] sm:py-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Nara"
            title={<span id="why-title">Built for businesses with more to say</span>}
            subtitle="Not a caption generator or a flyer maker. A storytelling partner that helps customers understand what you offer and why it matters."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 80} className={`${r.wide ? "lg:col-span-2" : ""} ${i === REASONS.length - 1 ? "sm:col-span-2" : ""}`}>
              <div className={`lift flex h-full flex-col rounded-[24px] p-6 sm:p-7 ${i === 0 ? "bg-ink text-white" : "bg-surface ring-1 ring-line"}`}>
                <span className={`grid size-11 place-items-center rounded-xl ${i === 0 ? "bg-white/10 text-accent" : "bg-card text-primary-500 ring-1 ring-line"}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                    {r.icon}
                  </svg>
                </span>
                <h3 className={`mt-6 text-[20px] leading-snug font-bold tracking-[-0.3px] ${i === 0 ? "text-white" : "text-navy"}`}>{r.title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? "text-white/75" : "text-body"}`}>{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

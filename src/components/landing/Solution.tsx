import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/* Each problem from the section above, answered by the part of Nara that deals with it. */
const PAIRS = [
  {
    problem: "Not sure what to post",
    answer: "Tell Nara what you want to say",
    detail: "Pick a product and a goal. Nara develops the story with you, so you never start from a blank page.",
  },
  {
    problem: "The same caption every time",
    answer: "A fresh angle for every post",
    detail: "Each story opens differently and focuses on a different reason to care, not a template with your name on it.",
  },
  {
    problem: "Hard to explain what makes you different",
    answer: "Brand Memory keeps it for you",
    detail: "Explain your products, customers and difference once. Nara brings them into every story.",
  },
  {
    problem: "No time to write while running the business",
    answer: "From idea to finished content in a few taps",
    detail: "Review it, edit anything, then copy or save it. Your past content stays in your history to reuse.",
  },
];

export function Solution() {
  return (
    <section aria-labelledby="solution-title" className="bg-surface py-[90px] sm:py-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How Nara helps"
            title={<span id="solution-title">You bring the knowledge. Nara turns it into content.</span>}
            subtitle="Nara is not another caption generator. It works from what it understands about your brand, your products, your audience and how you like to sound."
          />
        </Reveal>

        <ul className="mx-auto mt-12 max-w-[1000px] space-y-3 sm:mt-16">
          {PAIRS.map((p, i) => (
            <Reveal as="li" key={p.problem} delay={i * 70}>
              <div className="lift grid grid-cols-[minmax(0,1fr)] items-center gap-3 rounded-3xl bg-card p-4 ring-1 ring-line sm:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.4fr)] sm:gap-5 sm:p-5">
                <p className="rounded-2xl bg-surface px-4 py-3 text-[15px] font-medium text-muted line-through decoration-muted/50">{p.problem}</p>
                <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto rotate-90 text-primary-500 sm:rotate-0">
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
                <div className="px-1">
                  <p className="text-[18px] leading-snug font-bold text-navy">{p.answer}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-body">{p.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

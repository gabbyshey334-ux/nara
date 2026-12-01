import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SampleApprovalQueue, SamplePost, SampleQuickCreate } from "@/components/dashboard/DashboardPreview";

function StepPill({ n }: { n: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-2.5 py-1 font-mono text-[12px] text-body">
      <span className="size-1.5 rounded-full bg-primary-500" />
      Step {n}
    </span>
  );
}

const CARDS = [
  {
    n: "01",
    title: "Add your brand assets",
    body: "Upload your logo, a product photo and an optional reference image, each in its own clearly labelled slot.",
    widget: <SampleQuickCreate />,
  },
  {
    n: "02",
    title: "Generate and refine",
    body: "Watch each part of the story come together. Change the words without touching the image, or redo either one.",
    widget: (
      <div className="mx-auto max-w-[220px]">
        <SamplePost id="c2" />
      </div>
    ),
  },
  {
    n: "03",
    title: "Approve, then post",
    body: "Check the final post and where it's going. Publish when you're happy, or download it to post yourself.",
    widget: <SampleApprovalQueue limit={2} />,
  },
];

export function Steps() {
  return (
    <section className="pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            align="left"
            title="Let's break down how each story gets made"
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 sm:mt-14 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.n} delay={i * 120}>
              <article className="flex h-full flex-col rounded-3xl bg-surface p-6 sm:p-8">
                <StepPill n={c.n} />
                <h3 className="mt-5 text-lg font-medium">{c.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-body">{c.body}</p>
                <div className="mt-6 flex-1 content-end">{c.widget}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SamplePost } from "@/components/dashboard/DashboardPreview";

const BENEFITS = [
  "Turns product details into reasons customers care",
  "Keeps every post on-brand without starting from scratch",
  "Never invents prices, reviews or claims you didn't give it",
  "Saves every story so you can reuse and build on it",
];

export function StoryBand() {
  return (
    <section className="pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <div
            className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl px-4 py-12 sm:min-h-[560px]"
            style={{
              background:
                "radial-gradient(60% 70% at 80% 90%, var(--accent) 0%, transparent 60%), radial-gradient(50% 60% at 10% 10%, var(--primary-100) 0%, transparent 70%), var(--surface-2)",
            }}
          >
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-6">
              <SamplePost id="c1" className="w-[230px] sm:mt-16 sm:w-[250px] sm:-rotate-3" />
              <div className="w-[200px] animate-float sm:w-[220px]">
                <SamplePost id="c5" />
              </div>
              <SamplePost id="c6" className="hidden w-[250px] sm:mt-10 sm:block sm:rotate-3" />
            </div>
          </div>
        </Reveal>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b} delay={i * 80}>
              <p className="h-full rounded-2xl bg-surface p-6 text-lg leading-snug font-medium">{b}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const stroke = {
  fill: "none",
  stroke: "var(--body)",
  strokeWidth: 1.5,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

function ChatArt() {
  return (
    <svg viewBox="0 0 200 140" className="h-[140px] w-auto" aria-hidden="true">
      <rect x="30" y="20" width="110" height="46" rx="12" {...stroke} />
      <path d="M50 66l-8 14 22-14" {...stroke} />
      <path d="M48 38h70M48 50h48" {...stroke} />
      <rect x="70" y="78" width="100" height="42" rx="12" {...stroke} fill="var(--primary-50)" />
      <path d="M150 120l10 12-2-12" {...stroke} />
      <path d="M86 94h66M86 105h40" {...stroke} />
    </svg>
  );
}

function PickArt() {
  return (
    <svg viewBox="0 0 200 140" className="h-[140px] w-auto" aria-hidden="true">
      <rect x="30" y="18" width="140" height="28" rx="8" {...stroke} />
      <rect x="30" y="56" width="140" height="28" rx="8" {...stroke} fill="var(--primary-50)" />
      <rect x="30" y="94" width="140" height="28" rx="8" {...stroke} />
      <circle cx="48" cy="70" r="6" {...stroke} fill="var(--primary-400)" />
      <circle cx="48" cy="32" r="6" {...stroke} />
      <circle cx="48" cy="108" r="6" {...stroke} />
      <path d="M64 32h60M64 70h78M64 108h50" {...stroke} />
    </svg>
  );
}

function StoryArt() {
  return (
    <svg viewBox="0 0 200 140" className="h-[140px] w-auto" aria-hidden="true">
      <rect x="55" y="8" width="90" height="124" rx="12" {...stroke} />
      <rect x="65" y="20" width="70" height="54" rx="6" {...stroke} fill="var(--primary-50)" />
      <circle cx="100" cy="47" r="12" {...stroke} />
      <path d="M67 88h66M67 100h46M67 116h30" {...stroke} />
      <path d="M150 40l18-8M150 60h22M150 80l18 8" {...stroke} />
    </svg>
  );
}

const STEPS = [
  {
    art: <ChatArt />,
    title: "Tell Nara about your business",
    body: "A short chat covers what you sell, who buys it, what problems you solve and how you like to sound. Nara remembers it.",
  },
  {
    art: <PickArt />,
    title: "Pick a product and a goal",
    body: "Choose what to talk about, what you want customers to do, the platform and the style.",
  },
  {
    art: <StoryArt />,
    title: "Get a story ready to post",
    body: "Nara writes the hook, the story and the call to action, and creates a matching visual with your real logo.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From what you sell to a story people care about"
            subtitle="No marketing degree needed. Nara asks the right questions, then does the writing and the design."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <article className="flex h-full flex-col rounded-3xl bg-surface px-7 pt-12 pb-8 sm:px-8 sm:pt-[61px] sm:pb-8">
                <div className="flex justify-center">{s.art}</div>
                <h3 className="mt-10 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-body">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

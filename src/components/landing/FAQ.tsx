import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    q: "Is Nara just a caption generator?",
    a: "No. Nara learns what you sell, who it's for and what problems it solves, then writes stories that explain why your product or service matters, with a hook, the story itself and a clear call to action.",
  },
  {
    q: "Is this a subscription?",
    a: "No. Packs are one-time payments for a set number of days. Nothing renews automatically. When a pack ends, you can buy another whenever you like.",
  },
  {
    q: "What happens to my content when my pack ends?",
    a: "Your business profile and saved stories stay in your account. You just need an active pack to create new ones.",
  },
  {
    q: "Will Nara use my exact logo?",
    a: "Yes. Nara places your original logo file on the finished visual, keeping its shape and transparency. It never asks the AI to redraw your logo.",
  },
  {
    q: "Does Nara post without asking me?",
    a: "Never. You always see the final post and where it's going, and nothing is published until you approve it. Where a platform doesn't allow direct posting, you can download it instead.",
  },
  {
    q: "Do I lose a credit if generation fails?",
    a: "No. Credits are only used when a story is successfully completed. Editing text doesn't cost an image credit.",
  },
  {
    q: "How do I pay?",
    a: "Payments are handled securely by Paystack. Nara never sees or stores your card details.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            title="Got questions?"
            subtitle="Helpful answers about how Nara works and how packs are priced."
          />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-[820px]">
          <div className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-xl border border-line bg-white p-5 open:bg-surface"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-medium sm:text-[17px]">
                  {f.q}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                    className="shrink-0 transition-transform group-open:rotate-180"
                  >
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="mt-3 max-w-[640px] text-base leading-relaxed text-body">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-body">
            Still have questions?{" "}
            <a href="mailto:hello@nara.example" className="text-primary-600 hover:underline">
              Contact us
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

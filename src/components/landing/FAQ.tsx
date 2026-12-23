import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    q: "How does Nara work?",
    a: "You tell Nara about your business once: what you sell, who buys it, what makes you different and how you like to sound. Then you choose what you want to communicate and where, and Nara develops a story and matching visual from those details. You review, refine and decide what happens next.",
  },
  {
    q: "Is Nara just a caption generator?",
    a: "No. Nara is a business storytelling platform. It helps you explain what you offer and why it matters, through product stories, service explainers, educational and trust-building posts, launches, campaigns and more.",
  },
  {
    q: "What kinds of businesses is Nara for?",
    a: "Product sellers, service providers, startup founders, FMCG brands and established organisations: fashion, jewellery, food, beauty, real estate, salons, logistics, consumer goods and many more. If people need to understand what you offer, Nara can help you explain it.",
  },
  {
    q: "Can I edit what Nara creates?",
    a: "Yes. Edit the text directly, or use quick notes like “make it more Nigerian”, “shorter” or “try another angle”. You can also paste content you already have into Content Rescue and improve it.",
  },
  {
    q: "How do credits work?",
    a: "Each pack comes with credits. A credit is used only when content is created successfully, never for a failed attempt. Your balance is always visible in your dashboard.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Eligible new businesses get a 14-day trial with 6 credits, so you can see what Nara creates for your business before choosing a pack.",
  },
  {
    q: "How do I pay? Is it a subscription?",
    a: "Packs are one-time payments for a set number of days. Nothing renews automatically. Payments are handled securely by Paystack, and Nara never sees or stores your card details.",
  },
  {
    q: "Does Nara post without asking me?",
    a: "Never. Nothing leaves Nara until you approve it. Today you download your content and share it yourself. Publishing from Nara to connected accounts is coming soon, and it will use each platform's official sign-in, never your social media passwords.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            title="Got questions?"
            subtitle="How Nara works, what it costs and what stays in your control."
          />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-[820px]">
          <div className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-xl border border-line bg-card p-5 open:bg-surface"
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
        </Reveal>
      </Container>
    </section>
  );
}

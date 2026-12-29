import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/* Brief section 10: the Content Rescue actions. */
const ACTIONS = [
  "Make it more interesting",
  "Turn it into a story",
  "Explain the product better",
  "Stronger opening",
  "Make it more natural",
  "More persuasive",
  "Shorten it",
  "WhatsApp Status sequence",
  "Try another angle",
];

const PASTED = "We do all types of braids. Knotless, cornrows, twists, locs. Good prices. Book your appointment now.";

const RESCUED = [
  "Your Monday meeting is at 9. Your braids can be done by Saturday evening.",
  "Knotless, cornrows, twists or locs, neat enough to last and light enough to forget you're wearing them.",
  "Send us a message and pick the time that suits your week.",
];

export function ContentRescue() {
  return (
    <section aria-labelledby="rescue-title" className="bg-surface py-[90px] sm:py-[130px]">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>Content rescue · coming soon</Eyebrow>
            <h2 id="rescue-title" className="mt-4 text-[32px] leading-[1.12] font-bold tracking-[-1px] text-balance text-navy sm:text-[46px]">
              Already have something written? Let&apos;s make it better.
            </h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-body">
              Soon you will be able to paste a caption, a broadcast message or a product description, choose what it
              needs, and have Nara rewrite it with your brand memory so it still sounds like you.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Rescue options">
              {ACTIONS.map((a) => (
                <li key={a} className={`rounded-full px-3.5 py-2 text-[13px] font-medium ${a === "Turn it into a story" ? "bg-primary-500 text-white" : "bg-card text-navy ring-1 ring-line"}`}>
                  {a}
                </li>
              ))}
            </ul>
            <ButtonLink href="/signup" variant="light" className="mt-8">
              Get Started
            </ButtonLink>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative grid gap-4">
              <div className="rounded-2xl bg-card p-5 ring-1 ring-line sm:mr-16">
                <p className="font-mono text-[11px] tracking-wide text-muted uppercase">What you pasted</p>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{PASTED}</p>
              </div>

              <div className="flex items-center gap-2 pl-5 text-[13px] font-medium text-primary-600" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 4v16M6 14l6 6 6-6" />
                </svg>
                Turn it into a story
              </div>

              <div className="rounded-2xl bg-card p-5 shadow-[0_30px_70px_-36px_rgba(24,59,102,0.55)] ring-1 ring-primary-200 sm:ml-16 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] tracking-wide text-primary-600 uppercase">Rescued</p>
                  <p className="text-[12px] text-muted">Crown &amp; Coils · hair studio</p>
                </div>
                <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-body sm:text-[16px]">
                  {RESCUED.map((p, i) => (
                    <p key={p} className={i === 0 ? "font-semibold text-navy" : ""}>
                      {p}
                    </p>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2 text-[13px] font-medium" aria-hidden="true">
                  {["Edit", "Copy", "Save"].map((b) => (
                    <span key={b} className="rounded-lg bg-surface px-3 py-1.5 text-navy ring-1 ring-line">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

import { Check, Container, Cross, NaraLogo, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const ROWS: { label: string; nara: string; other: string; otherOk: boolean }[] = [
  { label: "Knows your business", nara: "Remembers your brand profile", other: "Starts from zero every time", otherOk: false },
  { label: "What it writes", nara: "Hook, story, value and call to action", other: "Generic captions", otherOk: true },
  { label: "Accuracy", nara: "Never invents prices or claims", other: "Can make things up", otherOk: false },
  { label: "Your logo", nara: "Original file, placed exactly", other: "Redrawn or left out", otherOk: false },
  { label: "Editing", nara: "Change text without redoing the image", other: "Regenerate everything", otherOk: true },
  { label: "Publishing", nara: "Preview and approve first", other: "Copy and paste yourself", otherOk: true },
];

export function Comparison() {
  return (
    <section className="pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Nara?"
            title="Nara vs generic caption tools"
          />
        </Reveal>

        <Reveal className="mt-12 sm:mt-16">
          <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="mx-auto grid min-w-[720px] max-w-[1000px] grid-cols-[1fr_1.2fr_1fr] items-stretch">
              {/* Feature column */}
              <div className="flex flex-col pt-[72px]">
                {ROWS.map((r) => (
                  <div key={r.label} className="flex h-[60px] items-center border-b border-line pr-4 font-medium">
                    {r.label}
                  </div>
                ))}
              </div>

              {/* Nara column */}
              <div className="relative z-10 -my-3 flex flex-col rounded-2xl border-[1.5px] border-primary-400 bg-surface px-5 pb-3 shadow-[0_24px_60px_-30px_var(--primary-600)]">
                <div className="flex h-[84px] items-center justify-center">
                  <NaraLogo />
                </div>
                {ROWS.map((r) => (
                  <div key={r.label} className="flex h-[60px] items-center gap-2.5 border-b border-line text-[15px] last:border-b-0">
                    <Check className="text-primary-500" />
                    {r.nara}
                  </div>
                ))}
              </div>

              {/* Others column */}
              <div className="flex flex-col pl-6">
                <div className="flex h-[72px] items-center text-lg text-body">Others</div>
                {ROWS.map((r) => (
                  <div key={r.label} className="flex h-[60px] items-center gap-2.5 border-b border-line text-[15px] text-body">
                    {r.otherOk ? <Check className="text-muted" /> : <Cross className="text-muted" />}
                    {r.other}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

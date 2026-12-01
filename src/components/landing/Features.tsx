import type { ReactNode } from "react";
import { Check, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SampleApprovalPanel, SampleBrandMemory, SamplePost } from "@/components/dashboard/DashboardPreview";

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-11 place-items-center rounded-xl border border-line bg-white text-primary-500">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </span>
  );
}

const FEATURES = [
  {
    icon: (
      <Icon>
        <path d="M12 3a6 6 0 016 6c0 2.5-1.5 4-3 5v3H9v-3c-1.5-1-3-2.5-3-5a6 6 0 016-6zM9 21h6" />
      </Icon>
    ),
    title: "Brand memory that does the explaining",
    body: "Describe your business once. Nara keeps your products, audience, customer problems and voice on file, and uses the latest version every time it writes.",
    points: ["Works for products and services", "Edit your profile any time", "No repeating yourself"],
    mock: (
      <div className="w-full max-w-[420px]">
        <SampleBrandMemory />
      </div>
    ),
  },
  {
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M21 16l-5-5-8 8" />
      </Icon>
    ),
    title: "Visuals that match the story",
    body: "Upload your logo, a product photo and an optional style reference. Nara creates a visual in your brand's look and places your real logo on it, never a redrawn copy.",
    points: ["Your original logo, undistorted", "Product photo used as reference", "Edit text without redoing the image"],
    mock: (
      <div className="w-full max-w-[360px]">
        <SamplePost id="c1" />
      </div>
    ),
  },
  {
    icon: (
      <Icon>
        <path d="M9 12l2 2 4-4" />
        <rect x="3" y="3" width="18" height="18" rx="4" />
      </Icon>
    ),
    title: "Nothing posts until you approve it",
    body: "See the exact post, the account it's going to and the format before anything goes out. Where a platform can't post directly, Nara prepares it for you to download and post.",
    points: ["Full preview before publishing", "Clear status on every post", "Download when posting isn't available"],
    mock: <SampleApprovalPanel id="c3" />,
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 pb-[80px] sm:pb-[120px]">
      <Container>
        <Reveal>
          <SectionHeading
            align="left"
            title="Everything you need to tell a better story"
          />
        </Reveal>
        <div className="mt-10 flex flex-col gap-5 sm:mt-14">
          {FEATURES.map((f) => (
            <Reveal key={f.title}>
              <article className="grid overflow-hidden rounded-3xl bg-surface md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <div className="flex flex-col justify-center gap-5 p-7 sm:p-12">
                  {f.icon}
                  <h3 className="text-[26px] leading-[1.2] font-medium sm:text-[32px]">{f.title}</h3>
                  <p className="text-base leading-relaxed text-body">{f.body}</p>
                  <ul className="mt-2 flex flex-col gap-3">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 font-medium">
                        <Check className="text-primary-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className="relative m-2 flex min-h-[380px] items-center justify-center overflow-hidden rounded-[18px] p-6 sm:min-h-[480px] sm:p-10"
                  style={{
                    background:
                      "radial-gradient(90% 80% at 80% 85%, var(--accent) 0%, transparent 60%), linear-gradient(160deg, var(--navy) 0%, var(--primary) 100%)",
                  }}
                >
                  {f.mock}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

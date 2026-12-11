import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const STRUGGLES = [
  {
    text: "Staring at your phone, not sure what to post today.",
    icon: <path {...ico} d="M8 3h8a2 2 0 012 2v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2zM10 9h.01M14 9h.01M10 14c1.2-.8 2.8-.8 4 0" />,
  },
  {
    text: "Knowing your product is good, but not how to explain why.",
    icon: <path {...ico} d="M12 3a6 6 0 00-3.5 10.9V17h7v-3.1A6 6 0 0012 3zM9.5 21h5" />,
  },
  {
    text: "A beautiful flyer, and customers still asking what it is.",
    icon: <path {...ico} d="M5 4h14v16H5zM8 8h8M8 12h5M14 17h.01" />,
  },
  {
    text: "Posting every day one week, then nothing for a month.",
    icon: <path {...ico} d="M4 6h16v14H4zM4 10h16M9 3v4M15 3v4M8 14h2M14 14h2M8 17h2" />,
  },
  {
    text: "Plenty of ideas that never become good content.",
    icon: <path {...ico} d="M4 18c3-6 5 2 8-4s5-2 8-8M4 6h4M16 18h4" />,
  },
];

/** "Available now, DM to order", over and over. */
function RepeatedCaptions() {
  const caption = "New stock available!! 🔥 Different sizes and colours. DM to order.";
  return (
    <div className="relative mt-6 h-[150px]" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute inset-x-0 rounded-xl bg-white px-4 py-3 text-[13px] text-body shadow-[0_10px_24px_-16px_rgba(24,59,102,0.5)] ring-1 ring-line"
          style={{ top: i * 34, transform: `scale(${1 - (2 - i) * 0.04})`, opacity: 0.55 + i * 0.22 }}
        >
          <span className="mr-2 font-mono text-[10px] text-muted">{["Mon", "Wed", "Fri"][i]}</span>
          {caption}
        </div>
      ))}
    </div>
  );
}

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="py-[90px] sm:py-[130px]">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>Sound familiar?</Eyebrow>
            <h2 id="problem-title" className="mt-4 text-[32px] leading-[1.12] font-bold tracking-[-1px] text-balance text-navy sm:text-[46px]">
              You&apos;re not short of things to sell.{" "}
              <span className="text-primary-500">You&apos;re short of interesting ways to talk about them.</span>
            </h2>
            <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-body">
              Every business owner knows the feeling. The products are good. The posts don&apos;t say enough.
            </p>
          </Reveal>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
            <Reveal className="sm:col-span-2">
              <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
                <p className="text-[17px] font-semibold text-navy">The same caption, again and again.</p>
                <p className="mt-1 text-[14px] text-body">Customers scroll past what they&apos;ve already seen.</p>
                <RepeatedCaptions />
              </div>
            </Reveal>
            {STRUGGLES.map((s, i) => (
              <Reveal key={s.text} delay={(i % 2) * 80} className={i === STRUGGLES.length - 1 ? "sm:col-span-2" : ""}>
                <div className="flex h-full items-start gap-4 rounded-3xl bg-white p-5 ring-1 ring-line transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(24,59,102,0.45)]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600">
                    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </span>
                  <p className="text-[16px] leading-snug font-medium text-navy">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

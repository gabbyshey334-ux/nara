"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { initials } from "@/components/dashboard/PostPreview";
import { SocialIcon } from "@/components/icons/social";
import { example } from "@/lib/landing/examples";
import { Container, Eyebrow } from "@/components/ui";

const STORY = example("bread");

/* Brief section 6: five simple steps. */
const STEPS = [
  { title: "Tell Nara about your business", body: "A short chat. Nara keeps what you sell, who buys it and how you like to sound.", ms: 3000 },
  { title: "Choose what you want to communicate", body: "Pick a product or service, what you want to say and where it's going.", ms: 2800 },
  { title: "Nara develops your story", body: "An opening worth stopping for, a clear idea and a natural next step.", ms: 4200 },
  { title: "Review, edit and refine your content", body: "Edit anything, or tap a quick note like \u201cmake it more Nigerian\u201d.", ms: 3000 },
  { title: "Download your content or publish through supported connected accounts", body: "Download the visual and copy the caption today. Publishing from Nara to connected accounts is coming soon.", ms: 3200 },
];

const TICK = 50;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    const t = setTimeout(update, 0);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", update);
    };
  }, []);
  return reduced;
}

/* ---------------- the app window ---------------- */

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-wide text-muted uppercase">{children}</p>;
}

function Chip({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-all duration-300 ${on ? "scale-[1.03] bg-primary-500 text-white shadow-[0_8px_20px_-8px_rgba(59,130,246,0.9)]" : "bg-surface text-body ring-1 ring-line"}`}>
      {children}
    </span>
  );
}

function MemoryStage({ t }: { t: number }) {
  const rows = [
    ["Business", STORY.business],
    ["Sells", "Agege bread, baked fresh before 6am"],
    ["Customers", "Families and office workers nearby"],
    ["What's different", "Soft for days, never dry the next morning"],
    ["Voice", "Warm, playful, very Lagos"],
  ];
  // One rule decides both what is shown and what is counted, so they can never disagree.
  const saved = (i: number) => t > i * 450 + 200;
  const count = rows.filter((_, i) => saved(i)).length;
  return (
    <div>
      <div className="flex items-center justify-between">
        <Label>Brand memory</Label>
        <span className="font-mono text-[11px] text-success">{count === 0 ? "Saving…" : `${count} of ${rows.length} saved`}</span>
      </div>
      <dl className="mt-4 space-y-2.5">
        {rows.map(([k, v], i) => {
          const on = saved(i);
          return (
            <div key={k} className={`grid grid-cols-[110px_1fr] items-center gap-3 rounded-xl px-3.5 py-3 transition-all duration-500 ${on ? "translate-y-0 bg-surface opacity-100" : "translate-y-2 opacity-0"}`}>
              <dt className="text-[12px] text-muted">{k}</dt>
              <dd className="text-[14px] font-medium text-navy">{v}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

function PickStage({ t }: { t: number }) {
  const product = t > 500;
  const goal = t > 1200;
  const platform = t > 1900;
  return (
    <div className="space-y-5">
      <div>
        <Label>Product</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on={product}>Agege bread</Chip>
          <Chip on={false}>Sardine bread</Chip>
          <Chip on={false}>Breakfast bundle</Chip>
        </div>
      </div>
      <div>
        <Label>What do you want to say?</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on={goal}>Product story</Chip>
          <Chip on={false}>Promotion</Chip>
          <Chip on={false}>Build trust</Chip>
        </div>
      </div>
      <div>
        <Label>Where is it going?</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on={platform}>
            <SocialIcon platform="whatsapp" size={14} variant="mono" /> WhatsApp
          </Chip>
          <Chip on={false}>
            <SocialIcon platform="instagram" size={14} variant="mono" /> Instagram
          </Chip>
          <Chip on={false}>
            <SocialIcon platform="facebook" size={14} variant="mono" /> Facebook
          </Chip>
        </div>
      </div>
      <div className={`flex h-11 items-center justify-center rounded-xl text-[14px] font-medium transition-all duration-300 ${platform ? "bg-ink text-white" : "bg-surface-2 text-muted"}`}>
        {platform ? "Developing your story…" : "Create story"}
      </div>
    </div>
  );
}

function Typed({ text, chars }: { text: string; chars: number }) {
  const shown = text.slice(0, Math.max(0, chars));
  const typing = chars > 0 && chars < text.length;
  return (
    <>
      {shown}
      {typing && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-primary-500" />}
    </>
  );
}

function WriteStage({ t }: { t: number }) {
  const speed = 16; // ms per character
  const parts = STORY.after.map((text, i) => ({
    text,
    start: 200 + STORY.after.slice(0, i).reduce((sum, prev) => sum + prev.length * speed + 250, 0),
  }));
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[13px] text-primary-600">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-400 opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-primary-500" />
        </span>
        Writing for {STORY.business}
      </div>
      {parts.map((p, i) => {
        const chars = Math.floor((t - p.start) / speed);
        return (
          <p key={p.text} className={`min-h-[1.5em] text-[15px] leading-relaxed ${i === 0 ? "font-semibold text-navy" : "text-body"}`}>
            {chars > 0 ? <Typed text={p.text} chars={chars} /> : <span className="block h-3 w-3/4 rounded bg-surface-2" />}
          </p>
        );
      })}
    </div>
  );
}

function RefineStage({ t }: { t: number }) {
  const picked = t > 900;
  const done = t > 1900;
  return (
    <div className="space-y-4">
      <div className="space-y-2.5 rounded-xl bg-surface p-4 text-[14px] leading-relaxed text-body">
        <p className="font-semibold text-navy">{STORY.after[0]}</p>
        <p>
          That soft middle, the golden outside and the perfect combination with{" "}
          <mark className={`rounded px-0.5 transition-colors duration-500 ${done ? "bg-accent text-on-accent" : "bg-transparent text-body"}`}>tea, akara or fried egg</mark>.
        </p>
      </div>
      <div>
        <p className="text-[13px] font-medium text-navy">Want it different?</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Too generic", "Make it more Nigerian", "Shorter", "Try another angle"].map((c, i) => (
            <span key={c} className={`rounded-full px-3 py-1.5 text-[12px] transition-all duration-300 ${picked && i === 1 ? "scale-105 bg-primary-500 text-white" : "bg-card text-body ring-1 ring-line"}`}>
              {c}
            </span>
          ))}
        </div>
      </div>
      <p className={`rounded-xl bg-success-50 px-3.5 py-2.5 text-[13px] text-success transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
        Updated. Nara kept your details and made the breakfast more local.
      </p>
    </div>
  );
}

function ShareStage({ t }: { t: number }) {
  const sharp = t > 500;
  const logo = t > 1200;
  const ready = t > 1900;
  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:items-center">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink">
        <Image src={STORY.image} alt="" fill sizes="260px" className={`object-cover transition-all duration-1000 ${sharp ? "blur-0 scale-100" : "scale-110 blur-xl"}`} style={{ objectPosition: STORY.focus }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className={`absolute top-3 left-3 grid size-10 place-items-center rounded-xl bg-white text-[12px] font-bold text-[#7c3f12] shadow-md transition-all duration-500 ${logo ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
          {initials(STORY.business)}
        </span>
        <p className={`absolute inset-x-3 bottom-3 text-[20px] leading-[1.1] font-bold text-white transition-all duration-700 ${sharp ? "opacity-100" : "translate-y-2 opacity-0"}`}>
          Some breakfasts just need good Agege bread.
        </p>
      </div>
      <div className={`space-y-2.5 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-30"}`}>
        <p className="text-[14px] font-semibold text-navy">Ready to download</p>
        <p className="text-[13px] leading-relaxed text-body">WhatsApp Status doesn&apos;t allow posting from apps, so you download the visual and share it yourself.</p>
        <span className="flex h-11 items-center justify-center rounded-xl bg-primary-500 text-[14px] font-medium text-white">Download</span>
        <span className="flex h-11 items-center justify-center rounded-xl text-[14px] font-medium text-navy ring-1 ring-line">Copy caption</span>
      </div>
    </div>
  );
}

/* ---------------- section ---------------- */

export function HowItWorks() {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [t, setT] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = visible && !reduced && !held;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      elapsed.current += TICK;
      if (elapsed.current >= STEPS[step].ms) {
        elapsed.current = 0;
        setStep((step + 1) % STEPS.length);
      }
      setT(elapsed.current);
    }, TICK);
    return () => clearInterval(id);
  }, [playing, step]);

  // Without animation, show each stage complete.
  const shownT = reduced || held ? 99_999 : t;

  const go = (i: number) => {
    elapsed.current = 0;
    setStep(i);
    setT(0);
    setHeld(true);
  };

  return (
    <section id="how-it-works" className="scroll-mt-24 px-3 pb-[80px] sm:px-5 sm:pb-[120px]">
      <div ref={ref} className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-ink px-5 py-16 text-white sm:px-10 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-32 size-[520px] rounded-full bg-primary-500/40 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[420px] rounded-full bg-accent/25 blur-[120px]" />

        <Container className="relative px-0 sm:px-0">
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
            <span className="[&>span]:border-white/20 [&>span]:bg-white/10 [&>span]:text-white/80">
              <Eyebrow>How it works</Eyebrow>
            </span>
            <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-1px] text-balance sm:text-[48px]">
              Your business knowledge. Nara&apos;s storytelling.
            </h2>
            <p className="max-w-[480px] text-base leading-relaxed text-white/70">
              You know your business. Nara knows how to tell its story. Here&apos;s how the two come together.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] items-center gap-8 sm:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <ol className="order-2 space-y-2 lg:order-1">
              {STEPS.map((s, i) => {
                const active = i === step;
                const pct = active ? Math.min(100, (shownT / s.ms) * 100) : i < step ? 100 : 0;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={active ? "step" : undefined}
                      className={`w-full rounded-2xl px-5 py-4 text-left transition-colors ${active ? "bg-white/10" : "hover:bg-white/5"}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-[12px] transition-colors ${active ? "bg-accent text-on-accent" : "bg-white/10 text-white/60"}`}>
                          {i + 1}
                        </span>
                        <span className={`text-[17px] font-medium ${active ? "text-white" : "text-white/60"}`}>{s.title}</span>
                      </span>
                      <span className={`mt-1.5 block pl-10 text-[14px] leading-relaxed ${active ? "text-white/75" : "hidden text-white/50 sm:block"}`}>{s.body}</span>
                      <span className="mt-3 ml-10 block h-0.5 overflow-hidden rounded-full bg-white/10">
                        <span className="block h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                      </span>
                    </button>
                  </li>
                );
              })}
              {held && !reduced && (
                <li className="pl-5">
                  <button type="button" onClick={() => {
                      elapsed.current = 0;
                      setT(0);
                      setHeld(false);
                    }} className="text-[13px] font-medium text-accent hover:underline">
                    ▶ Play the demo
                  </button>
                </li>
              )}
            </ol>

            <div className="order-1 lg:order-2" aria-live="off">
              <div className="mx-auto max-w-[520px] rounded-[28px] bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur">
                <div className="overflow-hidden rounded-[22px] bg-card text-left text-navy shadow-2xl">
                  <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                    {["#f87171", "#fbbf24", "#34d399"].map((c) => (
                      <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
                    ))}
                    <span className="ml-3 truncate text-[12px] text-muted">nara · {STORY.business}</span>
                  </div>
                  <div key={step} className="min-h-[400px] animate-[fadeIn_.35s_ease] p-5 sm:min-h-[420px] sm:p-6">
                    {step === 0 && <MemoryStage t={shownT} />}
                    {step === 1 && <PickStage t={shownT} />}
                    {step === 2 && <WriteStage t={shownT} />}
                    {step === 3 && <RefineStage t={shownT} />}
                    {step === 4 && <ShareStage t={shownT} />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

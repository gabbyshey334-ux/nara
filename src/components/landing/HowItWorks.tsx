"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { initials } from "@/components/dashboard/PostPreview";
import { SocialIcon } from "@/components/icons/social";
import { INDUSTRY_STORIES } from "@/lib/landing/industries";
import { Container, Eyebrow } from "@/components/ui";

const STORY = INDUSTRY_STORIES.find((s) => s.id === "serum")!;

const STEPS = [
  { title: "Pick a product and a goal", body: "Choose what to talk about, what you want customers to do and where it goes.", ms: 2800 },
  { title: "Nara writes the story", body: "A hook, why it matters, proof and a call to action, in your voice.", ms: 3600 },
  { title: "Your visual, your logo", body: "A matching image using your product photo and your real logo.", ms: 2800 },
  { title: "Approve, then post", body: "Nothing goes out until you've seen it and said yes.", ms: 3200 },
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

/* ---------------- the app window on the right ---------------- */

function Chip({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-all duration-300 ${on ? "scale-[1.03] bg-primary-500 text-white shadow-[0_8px_20px_-8px_rgba(59,130,246,0.9)]" : "bg-surface text-body ring-1 ring-line"}`}>
      {children}
    </span>
  );
}

function PickStage({ t }: { t: number }) {
  const product = t > 500;
  const goal = t > 1300;
  const platform = t > 2000;
  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Product</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on={product}>Vitamin C serum</Chip>
          <Chip on={false}>Night cream</Chip>
          <Chip on={false}>Sunscreen</Chip>
        </div>
      </div>
      <div>
        <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Goal</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on={goal}>Drive orders</Chip>
          <Chip on={false}>Build trust</Chip>
          <Chip on={false}>Launch a product</Chip>
        </div>
      </div>
      <div>
        <p className="font-mono text-[11px] tracking-wide text-muted uppercase">Post to</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on={platform}>
            <SocialIcon platform="instagram" size={14} variant="mono" /> Instagram
          </Chip>
          <Chip on={false}>
            <SocialIcon platform="facebook" size={14} variant="mono" /> Facebook
          </Chip>
        </div>
      </div>
      <div className={`flex h-11 items-center justify-center rounded-xl text-[14px] font-medium transition-all duration-300 ${platform ? "bg-navy text-white" : "bg-surface-2 text-muted"}`}>
        {platform ? "Creating your story…" : "Create story"}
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
  const parts = [
    { label: "Hook", text: STORY.story.hook, start: 0 },
    { label: "Why it matters", text: STORY.story.why, start: 1300 },
    { label: "Call to action", text: STORY.story.cta, start: 2500 },
  ];
  const speed = 18; // ms per character
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[13px] text-primary-600">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-400 opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-primary-500" />
        </span>
        Writing for {STORY.business}
      </div>
      {parts.map((p) => {
        const chars = Math.floor((t - p.start) / speed);
        return (
          <div key={p.label} className={`transition-opacity duration-300 ${chars > 0 ? "opacity-100" : "opacity-30"}`}>
            <p className="font-mono text-[11px] tracking-wide text-muted uppercase">{p.label}</p>
            <p className={`mt-1 min-h-[1.5em] text-[15px] leading-relaxed ${p.label === "Hook" ? "font-semibold text-navy" : "text-body"}`}>
              {chars > 0 ? <Typed text={p.text} chars={chars} /> : <span className="block h-3 w-3/4 rounded bg-surface-2" />}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function VisualStage({ t, approved = false }: { t: number; approved?: boolean }) {
  const sharp = t > 600 || approved;
  const logo = t > 1400 || approved;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-2xl bg-navy">
      <Image
        src={STORY.image}
        alt=""
        fill
        sizes="340px"
        className={`object-cover transition-all duration-1000 ${sharp ? "blur-0 scale-100" : "scale-110 blur-xl"}`}
        style={{ objectPosition: STORY.focus }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
      <span className={`absolute top-3.5 left-3.5 grid size-11 place-items-center rounded-xl bg-white text-[13px] font-semibold text-navy shadow-md transition-all duration-500 ${logo ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
        {initials(STORY.business)}
      </span>
      <p className={`absolute inset-x-4 bottom-4 text-[26px] leading-[1.08] font-semibold tracking-[-0.6px] text-white transition-all duration-700 ${sharp ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
        {STORY.headline}
      </p>
    </div>
  );
}

function ApproveStage({ t }: { t: number }) {
  const pressed = t > 1500;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-navy text-[11px] font-semibold text-white">{initials(STORY.business)}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-navy">@glowritual</p>
          <p className="text-[12px] text-muted">Instagram · Square post</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors duration-300 ${pressed ? "bg-success-50 text-success" : "bg-primary-50 text-primary-700"}`}>
          {pressed ? "Published" : "Ready for approval"}
        </span>
      </div>
      <div className="grid grid-cols-[96px_1fr] gap-3">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <Image src={STORY.image} alt="" fill sizes="96px" className="object-cover" style={{ objectPosition: STORY.focus }} />
        </div>
        <p className="line-clamp-4 text-[13px] leading-relaxed text-body">
          <span className="font-semibold text-navy">{STORY.story.hook}</span> {STORY.story.why}
        </p>
      </div>
      <div className={`flex h-12 items-center justify-center gap-2 rounded-xl text-[15px] font-medium text-white transition-all duration-200 ${pressed ? "scale-[0.98] bg-success" : "bg-primary-500 shadow-[0_12px_28px_-12px_rgba(59,130,246,0.9)]"}`}>
        {pressed ? "✓ Posted to @glowritual" : "Approve and publish"}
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
      <div ref={ref} className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-navy px-5 py-16 text-white sm:px-10 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-32 size-[520px] rounded-full bg-primary-500/40 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[420px] rounded-full bg-accent/25 blur-[120px]" />

        <Container className="relative px-0 sm:px-0">
          <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
            <span className="[&>span]:border-white/20 [&>span]:bg-white/10 [&>span]:text-white/80">
              <Eyebrow>How it works</Eyebrow>
            </span>
            <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-1px] text-balance sm:text-[48px]">
              From what you sell to a story people care about
            </h2>
            <p className="max-w-[480px] text-base leading-relaxed text-white/70">
              Nara already knows your business. Pick what to talk about and watch it come together in seconds.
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
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-[12px] transition-colors ${active ? "bg-accent text-navy" : "bg-white/10 text-white/60"}`}>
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
                <div className="overflow-hidden rounded-[22px] bg-white text-left text-navy shadow-2xl">
                  <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                    {["#f87171", "#fbbf24", "#34d399"].map((c) => (
                      <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
                    ))}
                    <span className="ml-3 truncate text-[12px] text-muted">nara · Create story · {STORY.business}</span>
                  </div>
                  <div key={step} className="min-h-[400px] animate-[fadeIn_.35s_ease] p-5 sm:min-h-[420px] sm:p-6">
                    {step === 0 && <PickStage t={shownT} />}
                    {step === 1 && <WriteStage t={shownT} />}
                    {step === 2 && <VisualStage t={shownT} />}
                    {step === 3 && <ApproveStage t={shownT} />}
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

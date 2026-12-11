"use client";

import { useState } from "react";
import Image from "next/image";
import { initials } from "@/components/dashboard/PostPreview";
import { SocialIcon } from "@/components/icons/social";
import { INDUSTRY_STORIES, type IndustryStory } from "@/lib/landing/industries";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const PICKS = ["tailor", "salon", "home", "jollof", "serum"];
const OPTIONS = INDUSTRY_STORIES.filter((s) => PICKS.includes(s.id));

const PARTS = [
  { key: "hook", label: "Hook", tone: "bg-primary-50 text-primary-700 ring-primary-200" },
  { key: "why", label: "Why it matters", tone: "bg-accent-soft text-navy ring-accent" },
  { key: "proof", label: "Proof", tone: "bg-success-50 text-success ring-success/30" },
  { key: "cta", label: "Call to action", tone: "bg-warning-50 text-[#b45309] ring-warning/30" },
] as const;

function PostHeader({ s, muted = false }: { s: IndustryStory; muted?: boolean }) {
  return (
    <header className="flex items-center gap-2.5 px-4 py-3">
      <span className={`grid size-8 place-items-center rounded-full text-[11px] font-semibold ${muted ? "bg-line text-muted" : "bg-navy text-white"}`}>
        {initials(s.business)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-navy">{s.business}</span>
        <span className="block text-[11px] text-muted">{s.industry}</span>
      </span>
      <SocialIcon platform={s.platform} size={16} variant={muted ? "mono" : "brand"} className={muted ? "text-muted" : ""} />
    </header>
  );
}

function GenericPost({ s }: { s: IndustryStory }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white">
      <PostHeader s={s} muted />
      <div className="relative aspect-[16/10] grayscale-[35%] md:aspect-[16/9]">
        <Image src={s.image} alt="" fill sizes="(max-width: 768px) 90vw, 520px" className="object-cover" style={{ objectPosition: s.focus ?? "50% 50%" }} />
      </div>
      <p className="px-4 pt-4 pb-5 text-[15px] leading-relaxed text-body">{s.generic}</p>
      <ul className="mt-auto space-y-2 border-t border-line px-4 py-4 text-[13px] text-muted">
        {["Says what it is, not why it matters", "Sounds like every other post", "Hashtags doing the selling"].map((t) => (
          <li key={t} className="flex gap-2">
            <span aria-hidden="true" className="text-danger">✕</span>
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

function NaraPost({ s }: { s: IndustryStory }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-30px_rgba(24,59,102,0.5)] ring-1 ring-primary-200">
      <PostHeader s={s} />
      <div className="relative aspect-[16/10] md:aspect-[16/9]">
        <Image src={s.image} alt="" fill sizes="(max-width: 768px) 90vw, 520px" className="object-cover" style={{ objectPosition: s.focus ?? "50% 50%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
        <p className="absolute inset-x-5 bottom-4 text-[26px] leading-[1.08] font-semibold tracking-[-0.6px] text-white text-balance sm:text-[30px]">{s.headline}</p>
      </div>
      <ol className="space-y-3 px-4 pt-4 pb-5">
        {PARTS.map((p) => (
          <li key={p.key}>
            <span className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase ring-1 ${p.tone}`}>{p.label}</span>
            <p className={`mt-1 text-[15px] leading-relaxed ${p.key === "hook" ? "font-semibold text-navy" : "text-body"}`}>{s.story[p.key]}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}

/** The same photo with a typical caption and with Nara's story, side by side. */
export function BeforeAfter() {
  const [id, setId] = useState(OPTIONS[0].id);
  const [view, setView] = useState<"generic" | "nara">("nara");
  const s = OPTIONS.find((o) => o.id === id)!;

  return (
    <section aria-labelledby="before-after-title" className="relative overflow-hidden bg-surface py-[90px] sm:py-[120px]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/30 blur-[120px]" />
      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="See the difference"
            title={<span id="before-after-title">Same photo. A story that sells.</span>}
            subtitle="Most tools describe the product. Nara explains why it matters, backs it up and tells people what to do next."
          />
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Example business">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={o.id === id}
              onClick={() => setId(o.id)}
              className={`h-10 rounded-full px-4 text-[14px] font-medium transition-colors ${o.id === id ? "bg-navy text-white" : "bg-white text-body ring-1 ring-line hover:text-navy"}`}
            >
              {o.industry}
            </button>
          ))}
        </div>

        {/* Phones: one post at a time with a switch. */}
        <div className="mx-auto mt-6 grid max-w-[320px] grid-cols-2 rounded-xl bg-white p-1 ring-1 ring-line md:hidden" role="radiogroup" aria-label="Which caption">
          {(["generic", "nara"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={view === v}
              onClick={() => setView(v)}
              className={`h-10 rounded-lg text-[14px] font-medium ${view === v ? (v === "nara" ? "bg-primary-500 text-white" : "bg-surface-2 text-navy") : "text-muted"}`}
            >
              {v === "nara" ? "With Nara" : "Typical caption"}
            </button>
          ))}
        </div>

        <div key={id} className="mx-auto mt-8 grid max-w-[1080px] animate-[fadeIn_.35s_ease] grid-cols-[minmax(0,1fr)] items-stretch gap-6 md:mt-12 md:grid-cols-[minmax(0,0.85fr)_auto_minmax(0,1fr)]">
          <div className={view === "generic" ? "" : "hidden md:block"}>
            <p className="mb-3 hidden font-mono text-[12px] tracking-wide text-muted uppercase md:block">Typical caption tool</p>
            <GenericPost s={s} />
          </div>
          <div aria-hidden="true" className="hidden items-center md:flex">
            <span className="grid size-12 place-items-center rounded-full bg-white text-primary-500 shadow-lg ring-1 ring-line">→</span>
          </div>
          <div className={view === "nara" ? "" : "hidden md:block"}>
            <p className="mb-3 hidden font-mono text-[12px] tracking-wide text-primary-600 uppercase md:block">With Nara</p>
            <NaraPost s={s} />
          </div>
        </div>
      </Container>
    </section>
  );
}

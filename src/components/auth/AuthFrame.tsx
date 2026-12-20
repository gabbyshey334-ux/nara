import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NaraLogo } from "@/components/ui";
import { example } from "@/lib/landing/examples";

/** Shared layout for sign-in, sign-up and password screens. */
export function AuthFrame({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: ReactNode; children: ReactNode }) {
  const ex = example("jewellery");
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <section className="flex flex-col px-5 py-6 sm:px-10 lg:px-16">
        <Link href="/" aria-label="Nara home" className="self-start">
          <NaraLogo />
        </Link>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          {eyebrow && (
            <span className="self-start rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[13px] text-body">{eyebrow}</span>
          )}
          <h1 className="mt-5 text-[32px] leading-[1.1] font-bold tracking-[-1px] text-navy sm:text-[38px]">{title}</h1>
          {subtitle && <p className="mt-3 text-base leading-relaxed text-body">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </section>

      <section
        aria-hidden="true"
        className="relative m-2 hidden items-center justify-center overflow-hidden rounded-3xl lg:flex"
        style={{ background: "radial-gradient(70% 60% at 90% 95%, var(--accent) 0%, transparent 60%), var(--gradient-brand)" }}
      >
        <div className="w-[330px] animate-float overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
          <div className="relative aspect-[4/3]">
            <Image src={ex.image} alt="" fill sizes="330px" className="object-cover" style={{ objectPosition: "50% 30%" }} />
          </div>
          <p className="p-5 text-[15px] leading-relaxed font-semibold text-navy">{ex.after[0]}</p>
        </div>
        <p className="absolute bottom-10 left-10 max-w-[380px] text-[22px] leading-snug font-medium text-white">
          Your business has a story. Let&apos;s make people care about it.
        </p>
      </section>
    </main>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/landing/Footer";
import { ThemeToggle } from "@/components/theme/ThemeControls";
import { Container, NaraLogo } from "@/components/ui";
import { SUPPORT_EMAIL } from "@/lib/site";

/** Shared frame for the Privacy and Terms pages. */
export function LegalPage({ title, updated, intro, children }: { title: string; updated: string; intro: ReactNode; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex h-[76px] max-w-[1340px] items-center justify-between px-5 sm:px-[30px]">
          <Link href="/" aria-label="Nara home">
            <NaraLogo />
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/" className="text-[15px] font-medium text-body hover:text-navy">
              Back to home
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 py-14 sm:py-20">
        <Container>
          <article className="mx-auto max-w-[760px]">
            <p className="font-mono text-[13px] text-muted">Last updated: {updated}</p>
            <h1 className="mt-3 text-[34px] leading-[1.12] font-bold tracking-[-1px] text-navy sm:text-[46px]">{title}</h1>
            <div className="mt-5 text-[17px] leading-relaxed text-body">{intro}</div>
            <div className="mt-10 flex flex-col gap-10">{children}</div>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[22px] leading-snug font-bold tracking-[-0.3px] text-navy">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 text-base leading-relaxed text-body [&_a]:text-primary-600 [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-navy [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5">
        {children}
      </div>
    </section>
  );
}

/** "Contact us" section. Rendered only once a support address is set, never with a placeholder. */
export function LegalContact({ about }: { about: string }) {
  if (!SUPPORT_EMAIL) return null;
  return (
    <LegalSection title="Contact us">
      <p>
        For anything about {about}, email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalSection>
  );
}

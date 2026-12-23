import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, NaraLogo } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found · Nara", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-20 text-center">
      <Link href="/" aria-label="Nara home">
        <NaraLogo />
      </Link>
      <p className="mt-10 font-mono text-[13px] text-muted">404</p>
      <h1 className="mt-2 text-[32px] leading-[1.12] font-bold tracking-[-1px] text-navy sm:text-[42px]">This page doesn&apos;t exist</h1>
      <p className="mt-4 max-w-[420px] text-base leading-relaxed text-body">
        The link may be old or the address may have a typo. Let&apos;s get you back to somewhere useful.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/dashboard" variant="light">
          Open my dashboard
        </ButtonLink>
      </div>
    </main>
  );
}

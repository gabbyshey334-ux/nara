"use client"; // Error boundaries must be Client Components

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-20 text-center">
      <h1 className="text-[32px] leading-[1.12] font-bold tracking-[-1px] text-navy sm:text-[42px]">Something went wrong</h1>
      <p className="mt-4 max-w-[420px] text-base leading-relaxed text-body">
        That&apos;s on us, not you. Your saved work is safe. Please try again.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex h-[49px] items-center justify-center rounded-xl bg-primary-500 px-[18px] text-base font-medium text-white transition-colors hover:bg-primary-600"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-[49px] items-center justify-center rounded-xl bg-card px-[18px] text-base font-medium text-navy ring-1 ring-line transition-colors hover:bg-surface-2"
        >
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}

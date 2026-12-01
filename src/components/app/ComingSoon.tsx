import Link from "next/link";
import type { ReactNode } from "react";

/** Placeholder for app screens that are planned but not built yet. */
export function ComingSoon({
  title,
  description,
  points,
  children,
}: {
  title: string;
  description: string;
  points: string[];
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[760px]">
      <h1 className="text-[30px] leading-tight font-medium tracking-[-1px] sm:text-[40px]">{title}</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">{description}</p>
      <div className="mt-8 rounded-2xl bg-surface p-6 sm:p-8">
        <p className="font-mono text-[12px] text-muted uppercase">Coming next</p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-[15px]">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-500" />
              {p}
            </li>
          ))}
        </ul>
        {children}
        <Link href="/dashboard" className="mt-6 inline-block text-sm font-medium text-primary-600 hover:underline">
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}

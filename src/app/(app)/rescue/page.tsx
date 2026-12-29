import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Content Rescue · Nara" };

const STEPS = [
  "Paste the text you already have.",
  "Choose what it needs: more interesting, a stronger opening, shorter, or turned into a story.",
  "Nara rewrites it so it still sounds like your business.",
  "Edit, copy or save the result."
];

export default function Page() {
  return (
    <div className="mx-auto max-w-[760px]">
      <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[12px] text-muted uppercase">Not available yet</span>
      <h1 className="mt-5 text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Content Rescue</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">Paste a caption, a broadcast message or a product description you have already written, and Nara will rewrite it using your Brand Memory. This screen is still being built, so it does not work yet.</p>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-[17px] font-medium text-navy">How it will work</h2>
        <ol className="mt-4 flex flex-col gap-3">
          {STEPS.map((s, i) => (
            <li key={s} className="flex gap-3 text-[15px] text-body">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-50 font-mono text-[12px] font-semibold text-primary-600">{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-4 rounded-2xl border border-line bg-card p-6 sm:p-8">
        <h2 className="text-[17px] font-medium text-navy">What you can do today</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-body">You can already create a new story from any of your products. Add what you wanted to say in the notes box and Nara will work it in.</p>
        <Link href="/create" className="mt-5 inline-flex h-11 items-center rounded-xl bg-primary-500 px-5 text-sm font-medium text-white transition-colors hover:bg-primary-600">
          Create Content
        </Link>
      </section>
    </div>
  );
}

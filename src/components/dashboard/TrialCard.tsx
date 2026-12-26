"use client";

import Link from "next/link";
import { useState } from "react";
import { TRIAL } from "@/lib/api/packs";
import { startTrial, type Trial } from "@/lib/api/trial";

/** Shown on the dashboard to a business with no pack: the free trial, or where it stands. */
export function TrialCard({ trial, onStarted }: { trial: Trial; onStarted: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (trial.state === "active") return null;

  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      await startTrial();
      onStarted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't start your trial. Please try again.");
      setBusy(false);
    }
  };

  const used = trial.state === "used";

  return (
    <section
      aria-labelledby="trial-title"
      className="relative overflow-hidden rounded-[24px] border border-primary-400/30 bg-card p-6 sm:p-8"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(121,212,242,0.22),transparent)]" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[640px]">
          <p className="font-mono text-[11px] tracking-wide text-[#79D4F2] uppercase">{used ? "Free trial ended" : "Free trial"}</p>
          <h2 id="trial-title" className="mt-2 text-[24px] leading-tight font-bold tracking-[-0.6px] text-navy sm:text-[30px]">
            {used ? "Your free trial has ended" : `Try Nara free for ${TRIAL.days} days`}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-body sm:text-base">
            {used
              ? "Your stories and Brand Memory are saved. Choose a pack to keep creating."
              : `${TRIAL.credits} credits to create your first stories. No payment and no card needed.`}
          </p>
          {!used && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-body">
              {[`${TRIAL.days} days`, `${TRIAL.credits} credits`, "No payment"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="grid size-4 place-items-center rounded-full bg-success/15 text-[10px] text-success">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-2 lg:items-end">
          {trial.state === "available" && (
            <button
              type="button"
              onClick={start}
              disabled={busy}
              className="inline-flex h-12 items-center justify-center rounded-xl bg-primary-500 px-6 text-base font-medium text-white shadow-[0_10px_24px_-12px_rgba(59,130,246,0.8)] transition-colors hover:bg-primary-600 disabled:opacity-60"
            >
              {busy ? "Starting your trial…" : "Start free trial"}
            </button>
          )}
          {trial.state === "pending" && (
            <p role="status" className="max-w-[280px] rounded-xl bg-surface-2 px-4 py-3 text-[14px] leading-relaxed text-body">
              <span className="font-medium text-navy">Free trials are being switched on.</span> You will be able to start yours from here.
            </p>
          )}
          <Link href="/billing" className={used ? "inline-flex h-12 items-center justify-center rounded-xl bg-primary-500 px-6 text-base font-medium text-white hover:bg-primary-600" : "text-sm font-medium text-primary-600 hover:underline"}>
            {used ? "Choose a pack" : "Or choose a pack now"}
          </Link>
          {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        </div>
      </div>
    </section>
  );
}

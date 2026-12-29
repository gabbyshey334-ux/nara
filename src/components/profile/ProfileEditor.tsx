"use client";

import { useRef, useState } from "react";
import { useSession } from "@/components/app/AppShell";
import { ReviewRow } from "@/components/onboarding/ProfileReview";
import type { AnswerValue } from "@/components/onboarding/AnswerInput";
import { saveProfile, type BusinessProfile } from "@/lib/api/profile";
import { QUESTIONS } from "@/lib/onboarding/questions";

type Status = { kind: "idle" } | { kind: "saving" } | { kind: "saved" } | { kind: "error"; label: string };

export function ProfileEditor() {
  const { profile, setProfile } = useSession();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const clearTimer = useRef<number | undefined>(undefined);

  async function update(field: keyof BusinessProfile, label: string, value: AnswerValue) {
    const previous = profile;
    const next = { ...profile, [field]: value } as BusinessProfile;
    setProfile(next); // optimistic
    setStatus({ kind: "saving" });
    window.clearTimeout(clearTimer.current);
    try {
      const saved = await saveProfile(next);
      setProfile(saved);
      setStatus({ kind: "saved" });
      clearTimer.current = window.setTimeout(() => setStatus({ kind: "idle" }), 2500);
    } catch {
      setProfile(previous);
      setStatus({ kind: "error", label });
    }
  }

  // Counted from the saved profile itself, so the number always matches the rows below.
  const saved = QUESTIONS.filter((q) => {
    const v = profile[q.field] as unknown;
    return Array.isArray(v) ? v.length > 0 : typeof v === "string" ? v.trim().length > 0 : v != null;
  }).length;

  return (
    <div className="mx-auto max-w-[760px]">
      <h1 className="text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Brand Memory</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">
        Everything Nara knows about {profile.businessName}. It uses the latest version every time it writes, so keep
        it up to date when your products or customers change.
      </p>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[15px] font-medium text-navy">
            {saved} of {QUESTIONS.length} saved
          </p>
          <p className="text-[13px] text-muted">{saved === QUESTIONS.length ? "Complete" : "Tap any empty item below to add it"}</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label="Brand Memory saved" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={saved}>
          <div className="h-full rounded-full bg-primary-500 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${(saved / QUESTIONS.length) * 100}%` }} />
        </div>
      </div>

      <div className="sticky top-14 z-10 mt-6 lg:top-0" aria-live="polite">
        {status.kind === "saving" && (
          <p className="rounded-lg bg-surface-2 px-3 py-2 text-sm text-body">Saving…</p>
        )}
        {status.kind === "saved" && (
          <p className="rounded-lg bg-primary-50 px-3 py-2 text-sm text-primary-700">Saved. New stories will use this.</p>
        )}
        {status.kind === "error" && (
          <p role="alert" className="rounded-lg bg-danger-50 px-3 py-2 text-sm text-danger">
            We couldn&apos;t save &ldquo;{status.label}&rdquo;. Your change was undone. Please try again.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {QUESTIONS.map((q) => (
          <ReviewRow
            key={q.field}
            question={q}
            value={profile[q.field] as AnswerValue}
            onSave={(v) => update(q.field, q.label, v)}
          />
        ))}
      </div>
    </div>
  );
}

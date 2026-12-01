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

  return (
    <div className="mx-auto max-w-[760px]">
      <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[13px] text-body">Brand memory</span>
      <h1 className="mt-5 text-[30px] leading-tight font-medium tracking-[-1px] sm:text-[40px]">Business profile</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">
        Nara uses the latest version of this every time it writes. Keep it up to date when your products or
        customers change.
      </p>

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

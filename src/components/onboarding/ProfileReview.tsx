"use client";

import { useState } from "react";
import Link from "next/link";
import { saveProfile, type BusinessProfile } from "@/lib/api/profile";
import { ApiError } from "@/lib/api/client";
import { QUESTIONS, type Question } from "@/lib/onboarding/questions";
import { NaraLogo } from "@/components/ui";
import { AnswerInput, formatAnswer, isAnswered, type AnswerValue } from "./AnswerInput";

export function ReviewRow({
  question: q,
  value,
  onSave,
}: {
  question: Question;
  value: AnswerValue;
  onSave: (v: AnswerValue) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [temp, setTemp] = useState<AnswerValue>(value);
  const text = formatAnswer(q, value);
  const missing = !q.optional && !isAnswered(q, value);

  return (
    <div className={`rounded-xl border bg-card p-5 ${missing ? "border-primary-400" : "border-line"}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-mono text-[12px] tracking-wide text-muted uppercase">
            {q.label}
            {q.optional && <span className="ml-1.5 normal-case">(optional)</span>}
          </h3>
          {!editing && (
            <p className={`mt-1.5 text-base leading-relaxed whitespace-pre-line ${text ? "text-navy" : "text-muted italic"}`}>
              {text || (missing ? "Needs an answer" : "Not added")}
            </p>
          )}
        </div>
        {!editing && (
          <button
            type="button"
            onClick={() => {
              setTemp(value);
              setEditing(true);
            }}
            className="shrink-0 rounded-lg border border-line px-3 py-1.5 text-sm hover:bg-surface"
            aria-label={`Edit ${q.label}`}
          >
            Edit
          </button>
        )}
      </div>
      {editing && (
        <div className="mt-3">
          <AnswerInput
            question={q}
            value={temp}
            onChange={setTemp}
            onSubmit={() => {
              onSave(temp);
              setEditing(false);
            }}
            submitLabel="Save"
          />
          <button type="button" onClick={() => setEditing(false)} className="mt-2 text-sm text-body hover:text-navy">
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export function ProfileReview({
  profile,
  onChange,
  onBack,
  onSaved,
}: {
  profile: BusinessProfile;
  onChange: (p: BusinessProfile) => void;
  onBack: () => void;
  onSaved: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "error" | "saved">("idle");
  const [error, setError] = useState("");

  const missing = QUESTIONS.filter((q) => !q.optional && !isAnswered(q, profile[q.field] as AnswerValue));

  async function handleSave() {
    if (missing.length) return;
    setStatus("saving");
    try {
      await saveProfile(profile);
      setStatus("saved");
      onSaved();
    } catch (e) {
      setError(
        e instanceof ApiError
          ? e.message
          : navigator.onLine
            ? "We couldn't save your profile. Please try again."
            : "You're offline. Reconnect and try again. Your answers are still here.",
      );
      setStatus("error");
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[760px] items-center justify-between px-5">
          <Link href="/" aria-label="Nara home">
            <NaraLogo />
          </Link>
          <span className="font-mono text-[13px] text-body">Review</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[760px] flex-1 px-5 pt-10 pb-40">
        <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[13px] text-body">
          Brand memory
        </span>
        <h1 className="mt-5 text-[30px] leading-[1.15] font-medium tracking-[-1px] sm:text-[40px]">
          Here&apos;s what I know about {profile.businessName || "your business"}
        </h1>
        <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">
          Check everything looks right. Nara uses this every time it writes for you, and you can change it
          any time from your business profile.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          {QUESTIONS.map((q) => (
            <ReviewRow
              key={q.field}
              question={q}
              value={profile[q.field] as AnswerValue}
              onSave={(v) => onChange({ ...profile, [q.field]: v } as BusinessProfile)}
            />
          ))}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card/95 pb-[max(env(safe-area-inset-bottom),16px)] backdrop-blur">
        <div className="mx-auto max-w-[760px] px-5 pt-4">
          {status === "error" && (
            <p role="alert" className="mb-3 rounded-lg bg-primary-50 px-3 py-2 text-sm text-primary-700">
              {error}
            </p>
          )}
          {missing.length > 0 && (
            <p className="mb-3 text-sm text-primary-700">
              Please answer: {missing.map((q) => q.label).join(", ")}
            </p>
          )}
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={onBack} className="text-sm text-body hover:text-navy">
              ← Back to questions
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={missing.length > 0 || status === "saving" || status === "saved"}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary-500 px-5 text-base font-medium text-white hover:bg-primary-600 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
            >
              {(status === "saving" || status === "saved") && (
                <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
              )}
              {status === "saving" ? "Saving…" : status === "saved" ? "Saved" : status === "error" ? "Try again" : "Save my brand profile"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

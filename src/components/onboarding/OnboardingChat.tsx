"use client";

import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/api/auth";
import { EMPTY_PROFILE, type BusinessProfile } from "@/lib/api/profile";
import { QUESTIONS, fillPrompt } from "@/lib/onboarding/questions";
import { NaraLogo } from "@/components/ui";
import { AnswerInput, formatAnswer, isAnswered, type AnswerValue } from "./AnswerInput";
import { ProfileReview } from "./ProfileReview";

const DRAFT_KEY = "nara.onboarding.draft";

type Draft = { profile: BusinessProfile; step: number };

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const d = JSON.parse(raw) as Draft;
      return { profile: { ...EMPTY_PROFILE, ...d.profile }, step: Math.min(d.step, QUESTIONS.length) };
    }
  } catch {
    /* corrupted draft: start over */
  }
  return { profile: EMPTY_PROFILE, step: 0 };
}

/*
 * One question at a time: answering replaces the question with the next one,
 * so the screen never fills up. Answers are kept, and Back brings them back.
 */
export function OnboardingChat() {
  use(browser("The onboarding draft is stored in localStorage."));
  const router = useRouter();

  const [draft, setDraft] = useState<Draft>(loadDraft);
  const [auth, setAuth] = useState<"checking" | "ok">("checking");
  // Which way the next question slides in from.
  const [direction, setDirection] = useState<"forward" | "back">("forward");

  const { profile, step } = draft;
  const total = QUESTIONS.length;
  const current = QUESTIONS[step];
  const reviewing = step >= total;

  // Route guard: must be signed in; users who already have a profile go to the dashboard.
  useEffect(() => {
    getCurrentUser().then((user) => {
      if (!user) router.replace("/login?next=/onboarding");
      else if (user.hasProfile) router.replace("/dashboard");
      else setAuth("ok");
    });
  }, [router]);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [draft]);

  // Each new question starts at the top of the screen.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const setValue = (v: AnswerValue) =>
    setDraft((d) => ({ ...d, profile: { ...d.profile, [current.field]: v } as BusinessProfile }));

  const advance = () => {
    setDirection("forward");
    setDraft((d) => ({ ...d, step: d.step + 1 }));
  };

  const skip = () => {
    setValue("");
    advance();
  };

  const back = () => {
    setDirection("back");
    setDraft((d) => ({ ...d, step: Math.max(0, d.step - 1) }));
  };

  if (auth === "checking") return <OnboardingSkeleton />;

  if (reviewing) {
    return (
      <ProfileReview
        profile={profile}
        onChange={(p) => setDraft((d) => ({ ...d, profile: p }))}
        onBack={back}
        onSaved={() => {
          localStorage.removeItem(DRAFT_KEY);
          router.push("/dashboard?welcome=1");
        }}
      />
    );
  }

  const answered = (i: number) => isAnswered(QUESTIONS[i], profile[QUESTIONS[i].field] as AnswerValue);
  const savedCount = QUESTIONS.filter((_, i) => answered(i)).length;
  const readyForReview = QUESTIONS.every((q, i) => q.optional || answered(i));
  const progress = Math.round((step / total) * 100);

  const jumpTo = (i: number) => {
    setDirection(i < step ? "back" : "forward");
    setDraft((d) => ({ ...d, step: i }));
  };

  const memory = (
    <MemoryList profile={profile} step={step} answered={answered} onJump={jumpTo} />
  );

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      {/* Soft brand glow behind the question. Decorative. */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.22),transparent)]" />

      <header className="sticky top-0 z-20 border-b border-line bg-page/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5">
          <Link href="/" aria-label="Nara home">
            <NaraLogo />
          </Link>
          <span className="text-[13px] text-body">
            Question <span className="font-semibold text-navy">{step + 1}</span> of {total}
          </span>
        </div>
        <div
          className="mx-auto flex max-w-[1120px] gap-1 px-5 pb-3"
          role="progressbar"
          aria-label="Onboarding progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {QUESTIONS.map((q, i) => (
            <span
              key={q.field}
              className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i < step ? "bg-primary-500" : i === step ? "bg-[#79D4F2]" : "bg-surface-2"}`}
            />
          ))}
        </div>
      </header>

      <main className="relative mx-auto grid w-full max-w-[1120px] flex-1 grid-cols-[minmax(0,1fr)] gap-10 px-5 pt-8 pb-[max(env(safe-area-inset-bottom),24px)] sm:pt-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
        <div className="max-w-[620px]">
          {/* Phones and tablets: Brand Memory folds into one line that opens on tap. */}
          <details className="group mb-8 rounded-2xl border border-line bg-card lg:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-[14px] text-navy">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                Brand Memory
              </span>
              <span className="text-body">
                {savedCount} of {total} saved <span aria-hidden="true" className="ml-1 inline-block transition-transform group-open:rotate-180">⌄</span>
              </span>
            </summary>
            <div className="border-t border-line p-3">{memory}</div>
          </details>

          {/* The key makes each question a fresh element, so the old one leaves and the new one slides in. */}
          <div key={step} className={direction === "forward" ? "step-in-forward" : "step-in-back"}>
            <h1 className="text-[28px] leading-[1.18] font-bold tracking-[-0.7px] text-balance text-navy sm:text-[38px] sm:tracking-[-1.1px]" aria-live="polite">
              {fillPrompt(current.prompt, profile.businessName)}
            </h1>
            {current.hint && <p className="mt-4 text-base leading-relaxed text-body sm:text-[17px]">{current.hint}</p>}
            <div className="mt-8">
              <AnswerInput
                question={current}
                value={profile[current.field] as AnswerValue}
                onChange={setValue}
                onSubmit={advance}
                submitLabel={step === total - 1 ? "Review" : "Continue"}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-5 text-sm">
            <button type="button" onClick={back} disabled={step === 0} className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-body transition-colors hover:bg-surface-2 hover:text-navy disabled:invisible">
              <span aria-hidden="true">←</span> Back
            </button>
            <span className="flex items-center gap-2">
              {current.optional && (
                <button type="button" onClick={skip} className="inline-flex h-10 items-center rounded-lg px-3 text-body transition-colors hover:bg-surface-2 hover:text-navy">
                  Skip this one
                </button>
              )}
              {readyForReview && step < total - 1 ? (
                <button type="button" onClick={() => jumpTo(total)} className="inline-flex h-10 items-center rounded-lg px-3 font-medium text-primary-600 transition-colors hover:bg-surface-2">
                  Go to review
                </button>
              ) : (
                !current.optional && <span className="text-muted">Your answers save as you go</span>
              )}
            </span>
          </div>
        </div>

        <aside className="hidden lg:block" aria-label="Brand Memory so far">
          <div className="sticky top-28 rounded-[24px] border border-line bg-card/80 p-5 shadow-[0_40px_90px_-50px_rgba(59,130,246,0.7)] backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-primary-600 uppercase">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" /> Brand Memory
              </p>
              <p className="text-[12px] text-body" aria-live="polite">
                {savedCount} of {total} saved
              </p>
            </div>
            <p className="mt-3 truncate text-[19px] font-semibold tracking-[-0.3px] text-navy">{profile.businessName || "Your business"}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-body">Nara remembers this, so you never explain your business twice.</p>
            <div className="mt-4 max-h-[calc(100dvh-330px)] overflow-y-auto pr-1">{memory}</div>
          </div>
        </aside>
      </main>
    </div>
  );
}

/** What Nara has saved so far. Tapping a saved answer goes back to edit it. */
function MemoryList({
  profile,
  step,
  answered,
  onJump,
}: {
  profile: BusinessProfile;
  step: number;
  answered: (i: number) => boolean;
  onJump: (i: number) => void;
}) {
  return (
    <ol className="flex flex-col gap-1">
      {QUESTIONS.map((q, i) => {
        const done = answered(i);
        const now = i === step;
        const text = done ? formatAnswer(q, profile[q.field] as AnswerValue) : "";
        const inner = (
          <>
            <span
              aria-hidden="true"
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] ${done ? "bg-success/15 text-success" : now ? "bg-primary-500 text-white" : "bg-surface-2 text-muted"}`}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block text-[13px] ${done || now ? "font-medium text-navy" : "text-muted"}`}>{q.label}</span>
              {done && <span className="block truncate text-[12px] text-body">{text}</span>}
              {now && !done && <span className="block text-[12px] text-primary-600">Answering now</span>}
            </span>
            {done && !now && <span className="shrink-0 self-center text-[12px] text-primary-600 opacity-0 transition-opacity group-hover/row:opacity-100 group-focus-visible/row:opacity-100">Edit</span>}
          </>
        );
        return (
          <li key={q.field}>
            {done && !now ? (
              <button type="button" onClick={() => onJump(i)} aria-label={`Edit ${q.label}`} className="group/row flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-surface-2">
                {inner}
              </button>
            ) : (
              <div className={`flex items-start gap-2.5 rounded-xl px-2.5 py-2 ${now ? "bg-surface-2" : ""}`}>{inner}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function OnboardingSkeleton() {
  return (
    <div className="flex min-h-dvh flex-col" aria-busy="true" aria-label="Loading">
      <div className="h-16 border-b border-line" />
      <div className="mx-auto w-full max-w-[640px] space-y-6 px-5 pt-10 sm:pt-16">
        <div className="h-20 w-5/6 animate-pulse rounded-2xl bg-surface-2" />
        <div className="h-14 w-full animate-pulse rounded-2xl bg-surface-2" />
      </div>
    </div>
  );
}

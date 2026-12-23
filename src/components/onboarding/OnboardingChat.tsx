"use client";

import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/api/auth";
import { EMPTY_PROFILE, type BusinessProfile } from "@/lib/api/profile";
import { QUESTIONS, fillPrompt } from "@/lib/onboarding/questions";
import { NaraLogo } from "@/components/ui";
import { AnswerInput, type AnswerValue } from "./AnswerInput";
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

  const progress = Math.round((step / total) * 100);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[760px] items-center justify-between gap-4 px-5">
          <Link href="/" aria-label="Nara home">
            <NaraLogo />
          </Link>
          <span className="font-mono text-[13px] text-body">
            {step + 1} of {total}
          </span>
        </div>
        <div
          className="h-1 bg-surface-2"
          role="progressbar"
          aria-label="Onboarding progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full bg-primary-500 transition-[width] duration-500" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[640px] flex-1 flex-col px-5 pt-10 pb-[max(env(safe-area-inset-bottom),24px)] sm:pt-16">
        {/* The key makes each question a fresh element, so the old one leaves and the new one slides in. */}
        <div key={step} className={direction === "forward" ? "step-in-forward" : "step-in-back"}>
          <h1 className="text-[26px] leading-[1.2] font-bold tracking-[-0.5px] text-balance text-navy sm:text-[32px]" aria-live="polite">
            {fillPrompt(current.prompt, profile.businessName)}
          </h1>
          {current.hint && <p className="mt-3 text-base leading-relaxed text-body">{current.hint}</p>}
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
        <div className="mt-6 flex items-center justify-between text-sm">
          <button type="button" onClick={back} disabled={step === 0} className="py-1 text-body hover:text-navy disabled:invisible">
            ← Back
          </button>
          {current.optional ? (
            <button type="button" onClick={skip} className="py-1 text-body hover:text-navy">
              Skip this one
            </button>
          ) : (
            <span className="text-muted">Your answers save as you go</span>
          )}
        </div>
      </main>
    </div>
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

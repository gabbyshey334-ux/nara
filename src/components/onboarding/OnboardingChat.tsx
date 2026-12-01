"use client";

import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/api/auth";
import { EMPTY_PROFILE, type BusinessProfile } from "@/lib/api/profile";
import { QUESTIONS, fillPrompt } from "@/lib/onboarding/questions";
import { NaraIcon, NaraLogo } from "@/components/ui";
import { AnswerInput, formatAnswer, type AnswerValue } from "./AnswerInput";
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

function NaraAvatar() {
  return <NaraIcon size={32} className="rounded-lg" />;
}

function NaraBubble({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex items-end gap-2.5">
      <NaraAvatar />
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-surface px-4 py-3 sm:max-w-[75%]">
        <p className="text-[15px] leading-relaxed text-navy sm:text-base">{children}</p>
        {hint && <p className="mt-1.5 text-sm leading-relaxed text-body">{hint}</p>}
      </div>
    </div>
  );
}

function UserBubble({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <div className="flex justify-end">
      <p
        className={`max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 text-[15px] leading-relaxed whitespace-pre-line sm:max-w-[75%] sm:text-base ${
          muted ? "bg-surface-2 text-muted italic" : "bg-navy text-white"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex items-end gap-2.5" aria-label="Nara is typing">
      <NaraAvatar />
      <div className="flex gap-1 rounded-2xl rounded-bl-md bg-surface px-4 py-4">
        {[0, 150, 300].map((d) => (
          <span key={d} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function OnboardingChat() {
  use(browser("The onboarding draft is stored in localStorage."));
  const router = useRouter();

  const [draft, setDraft] = useState<Draft>(loadDraft);
  const [auth, setAuth] = useState<"checking" | "ok">("checking");
  const [typing, setTyping] = useState(false);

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

  // Keep the newest message in view. Runs a frame late so the composer's
  // autofocus (which can cancel a smooth scroll) has already happened.
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" }),
    );
    return () => cancelAnimationFrame(id);
  }, [step, typing, auth]);

  const setValue = (v: AnswerValue) =>
    setDraft((d) => ({ ...d, profile: { ...d.profile, [current.field]: v } as BusinessProfile }));

  const advance = () => {
    setTyping(true);
    setDraft((d) => ({ ...d, step: d.step + 1 }));
    window.setTimeout(() => setTyping(false), 550);
  };

  const skip = () => {
    setValue("");
    advance();
  };

  const back = () => setDraft((d) => ({ ...d, step: Math.max(0, d.step - 1) }));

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
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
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

      <main className="mx-auto w-full max-w-[760px] flex-1 px-5 pt-8 pb-6">
        <div className="flex flex-col gap-4" aria-live="polite">
          {QUESTIONS.slice(0, step).map((q) => {
            const v = profile[q.field] as AnswerValue;
            const text = formatAnswer(q, v);
            return (
              <div key={q.field} className="flex flex-col gap-4">
                <NaraBubble>{fillPrompt(q.prompt, profile.businessName)}</NaraBubble>
                {text ? <UserBubble>{text}</UserBubble> : <UserBubble muted>Skipped</UserBubble>}
              </div>
            );
          })}
          {typing ? (
            <Typing />
          ) : (
            <NaraBubble hint={current.hint}>{fillPrompt(current.prompt, profile.businessName)}</NaraBubble>
          )}
        </div>
      </main>

      <footer className="sticky bottom-0 z-20 border-t border-line bg-white/95 pb-[max(env(safe-area-inset-bottom),16px)] backdrop-blur">
        <div className="mx-auto max-w-[760px] px-5 pt-4">
          {!typing && (
            <AnswerInput
              key={step}
              question={current}
              value={profile[current.field] as AnswerValue}
              onChange={setValue}
              onSubmit={advance}
              submitLabel={step === total - 1 ? "Review" : "Continue"}
            />
          )}
          <div className="mt-3 flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="py-1 text-body hover:text-navy disabled:invisible"
            >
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
        </div>
      </footer>
    </div>
  );
}

export function OnboardingSkeleton() {
  return (
    <div className="flex min-h-dvh flex-col" aria-busy="true" aria-label="Loading">
      <div className="h-16 border-b border-line" />
      <div className="mx-auto w-full max-w-[760px] space-y-4 px-5 pt-8">
        <div className="flex items-end gap-2.5">
          <div className="size-8 animate-pulse rounded-lg bg-surface-2" />
          <div className="h-20 w-3/4 animate-pulse rounded-2xl bg-surface-2" />
        </div>
      </div>
    </div>
  );
}

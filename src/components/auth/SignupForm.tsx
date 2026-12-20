"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { register, resendVerification } from "@/lib/api/auth";
import { FormAlert, SubmitButton, TextField, errorMessage } from "./fields";

export function SignupForm() {
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [devToken, setDevToken] = useState<string | null>(null);
  const [resent, setResent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    setLoading(true);
    setError(null);
    try {
      const pack = params.get("pack");
      if (pack) sessionStorage.setItem("nara.pendingPack", pack);
      const res = await register(String(form.get("name")).trim(), email, String(form.get("password")));
      setSentTo(email);
      setDevToken(res.devVerifyToken);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (!sentTo) return;
    try {
      const res = await resendVerification(sentTo);
      setDevToken(res.devVerifyToken);
      setResent(true);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  if (sentTo) {
    return (
      <div className="space-y-5">
        <FormAlert tone="success">
          We&apos;ve sent a confirmation link to <strong>{sentTo}</strong>. Open it to activate your account, then sign in.
        </FormAlert>
        {devToken && (
          <FormAlert tone="info">
            Test server: no email is sent here.{" "}
            <Link href={`/verify-email?token=${encodeURIComponent(devToken)}`} className="font-medium text-primary-600 underline">
              Confirm this account now
            </Link>
          </FormAlert>
        )}
        {error && <FormAlert>{error}</FormAlert>}
        <p className="text-[15px] text-body">
          Didn&apos;t get it? Check your spam folder or{" "}
          <button type="button" onClick={resend} className="font-medium text-primary-600 hover:underline">
            send it again
          </button>
          .{resent && " Sent."}
        </p>
        <Link href="/login" className="inline-block text-[15px] font-medium text-primary-600 hover:underline">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <form onSubmit={onSubmit} className="space-y-4">
        <TextField label="Your name" name="name" autoComplete="name" required minLength={2} maxLength={120} />
        <TextField label="Email" name="email" type="email" autoComplete="email" required />
        <TextField label="Password" name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} hint="At least 8 characters." />
        {error && <FormAlert>{error}</FormAlert>}
        <SubmitButton loading={loading}>{loading ? "Creating your account…" : "Create account"}</SubmitButton>
      </form>
      <p className="text-center text-[15px] text-body">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary-600 hover:underline">
          Sign in
        </Link>
      </p>
      <p className="text-[13px] leading-relaxed text-muted">
        By creating an account you agree to our{" "}
        <Link href="/terms" className="underline hover:text-navy">Terms</Link> and{" "}
        <Link href="/privacy" className="underline hover:text-navy">Privacy Policy</Link>. We never ask for your social media passwords.
      </p>
    </div>
  );
}

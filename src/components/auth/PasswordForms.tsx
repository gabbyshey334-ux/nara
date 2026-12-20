"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { forgotPassword, resetPassword } from "@/lib/api/auth";
import { FormAlert, SubmitButton, TextField, errorMessage } from "./fields";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await forgotPassword(String(new FormData(e.currentTarget).get("email")));
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="space-y-5">
        <FormAlert tone="success">If that email has a Nara account, a reset link is on its way. Check your inbox and spam folder.</FormAlert>
        <Link href="/login" className="inline-block text-[15px] font-medium text-primary-600 hover:underline">Back to sign in</Link>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      {error && <FormAlert>{error}</FormAlert>}
      <SubmitButton loading={loading}>{loading ? "Sending…" : "Send reset link"}</SubmitButton>
      <p className="text-center text-[15px]">
        <Link href="/login" className="font-medium text-primary-600 hover:underline">Back to sign in</Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("confirm"))) {
      setError("The two passwords don't match.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await resetPassword(token ?? "", password);
      router.replace("/login?reset=1");
    } catch (err) {
      setError(errorMessage(err));
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="space-y-5">
        <FormAlert>This reset link is incomplete. Open the link from your email again, or ask for a new one.</FormAlert>
        <Link href="/forgot-password" className="inline-block text-[15px] font-medium text-primary-600 hover:underline">Get a new link</Link>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <TextField label="New password" name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} hint="At least 8 characters." />
      <TextField label="Confirm new password" name="confirm" type="password" autoComplete="new-password" required minLength={8} />
      {error && <FormAlert>{error}</FormAlert>}
      <SubmitButton loading={loading}>{loading ? "Saving…" : "Set new password"}</SubmitButton>
    </form>
  );
}

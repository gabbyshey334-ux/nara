"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { GOOGLE_SIGN_IN, logIn } from "@/lib/api/auth";
import { GoogleButton } from "./GoogleButton";
import { FormAlert, SubmitButton, TextField, errorMessage } from "./fields";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const notice =
    params.get("verified") === "1"
      ? "Your email is confirmed. Sign in to continue."
      : params.get("reset") === "1"
        ? "Your password has been changed. Sign in with your new password."
        : null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    setError(null);
    try {
      const pack = params.get("pack");
      if (pack) sessionStorage.setItem("nara.pendingPack", pack);
      router.push(await logIn(String(form.get("email")), String(form.get("password")), params.get("next")));
    } catch (err) {
      setError(errorMessage(err));
      setLoading(false);
    }
  }

  const signupHref = `/signup${params.toString() ? `?${params.toString()}` : ""}`;

  return (
    <div className="space-y-5">
      {notice && <FormAlert tone="success">{notice}</FormAlert>}
      {GOOGLE_SIGN_IN && (
        <>
          <GoogleButton />
          <p className="text-center text-[13px] text-muted">or use your email</p>
        </>
      )}
      <form onSubmit={onSubmit} className="space-y-4">
        <TextField label="Email" name="email" type="email" autoComplete="email" required />
        <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
        <div className="text-right">
          <Link href="/forgot-password" className="text-[14px] font-medium text-primary-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        {error && <FormAlert>{error}</FormAlert>}
        <SubmitButton loading={loading}>{loading ? "Signing in…" : "Sign in"}</SubmitButton>
      </form>
      <p className="text-center text-[15px] text-body">
        New to Nara?{" "}
        <Link href={signupHref} className="font-medium text-primary-600 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

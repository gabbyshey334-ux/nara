"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";

export function TextField({ label, hint, type = "text", ...rest }: { label: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div>
      <label htmlFor={id} className="text-[14px] font-medium text-navy">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          className="h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-navy outline-none placeholder:text-muted focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 right-2 my-auto h-8 rounded-lg px-2 text-[13px] font-medium text-body hover:text-navy"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {hint && <p className="mt-1.5 text-[13px] text-muted">{hint}</p>}
    </div>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-500 text-base font-medium text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-wait disabled:opacity-70"
    >
      {loading && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function FormAlert({ tone = "error", children }: { tone?: "error" | "success" | "info"; children: ReactNode }) {
  const cls = tone === "error" ? "bg-primary-50 text-primary-700" : tone === "success" ? "bg-success-50 text-success" : "bg-surface text-body ring-1 ring-line";
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl px-4 py-3 text-[14px] leading-relaxed ${cls}`}>
      {children}
    </div>
  );
}

export function errorMessage(e: unknown) {
  return e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.";
}

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { verifyEmail } from "@/lib/api/auth";
import { FormAlert, errorMessage } from "./fields";

export function VerifyEmail() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [error, setError] = useState<string | null>(token ? null : "This confirmation link is incomplete. Open the link from your email again.");
  const started = useRef(false);

  useEffect(() => {
    if (!token || started.current) return;
    started.current = true; // tokens are single-use; don't send twice in StrictMode
    verifyEmail(token)
      .then(() => router.replace("/login?verified=1"))
      .catch((e) => setError(errorMessage(e)));
  }, [token, router]);

  if (error) {
    return (
      <div className="space-y-5">
        <FormAlert>{error}</FormAlert>
        <p className="text-[15px] text-body">
          Links expire after a while. Sign up again with the same email, or{" "}
          <Link href="/login" className="font-medium text-primary-600 hover:underline">sign in</Link> if you&apos;ve already confirmed.
        </p>
      </div>
    );
  }
  return (
    <p className="flex items-center gap-3 text-base text-body" role="status">
      <span className="size-5 animate-spin rounded-full border-2 border-line border-t-primary-500" aria-hidden="true" />
      Confirming your email…
    </p>
  );
}

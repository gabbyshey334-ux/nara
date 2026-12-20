import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { VerifyEmail } from "@/components/auth/VerifyEmail";

export const metadata: Metadata = { title: "Confirm your email · Nara" };

export default function VerifyEmailPage() {
  return (
    <AuthFrame title="Confirming your email">
      <Suspense>
        <VerifyEmail />
      </Suspense>
    </AuthFrame>
  );
}

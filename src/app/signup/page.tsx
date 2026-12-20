import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = { title: "Create your account · Nara" };

export default function SignupPage() {
  return (
    <AuthFrame eyebrow="Create with Nara" title="Create your account" subtitle="Then we'll get to know your business in a short chat.">
      <Suspense>
        <SignupForm />
      </Suspense>
    </AuthFrame>
  );
}

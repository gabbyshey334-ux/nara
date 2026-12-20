import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Sign in · Nara" };

export default function LoginPage() {
  return (
    <AuthFrame eyebrow="Welcome back" title="Sign in to Nara" subtitle="Pick up where you left off with your business's stories.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthFrame>
  );
}

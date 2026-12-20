import type { Metadata } from "next";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { ForgotPasswordForm } from "@/components/auth/PasswordForms";

export const metadata: Metadata = { title: "Reset your password · Nara" };

export default function ForgotPasswordPage() {
  return (
    <AuthFrame title="Reset your password" subtitle="Enter the email you signed up with and we'll send you a link.">
      <ForgotPasswordForm />
    </AuthFrame>
  );
}

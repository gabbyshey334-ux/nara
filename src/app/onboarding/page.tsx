import type { Metadata } from "next";
import { Suspense } from "react";
import { OnboardingChat, OnboardingSkeleton } from "@/components/onboarding/OnboardingChat";

export const metadata: Metadata = {
  title: "Set up your brand · Nara",
};

export default function OnboardingPage() {
  return (
    <Suspense fallback={<OnboardingSkeleton />}>
      <OnboardingChat />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Billing } from "@/components/billing/Billing";

export const metadata: Metadata = { title: "Packs & billing · Nara" };

export default function BillingPage() {
  return (
    <Suspense>
      <Billing />
    </Suspense>
  );
}

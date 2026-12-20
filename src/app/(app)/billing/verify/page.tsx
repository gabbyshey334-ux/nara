import type { Metadata } from "next";
import { Suspense } from "react";
import { VerifyPayment } from "@/components/billing/VerifyPayment";

export const metadata: Metadata = { title: "Confirming payment · Nara" };

export default function VerifyPaymentPage() {
  return (
    <Suspense>
      <VerifyPayment />
    </Suspense>
  );
}

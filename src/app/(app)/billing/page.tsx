import type { Metadata } from "next";
import Link from "next/link";
import { ComingSoon } from "@/components/app/ComingSoon";

export const metadata: Metadata = { title: "Packs & billing · Nara" };

export default function BillingPage() {
  return (
    <ComingSoon
      title="Packs & billing"
      description="Buy a Basic or Pro pack, see what you have left and view your payment history."
      points={[
        "Choose a pack: duration, price and what's included, shown before you pay",
        "Pay securely with Paystack",
        "Clear pending, failed and confirmed payment states",
        "Purchase and payment history",
      ]}
    >
      <Link
        href="/#pricing"
        className="mt-6 inline-flex h-11 items-center rounded-xl bg-primary-500 px-5 text-sm font-medium text-white hover:bg-primary-600"
      >
        See pack prices
      </Link>
    </ComingSoon>
  );
}

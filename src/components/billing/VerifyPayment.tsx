"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { verifyPayment, type PaymentStatus } from "@/lib/api/payments";

/** Paystack sends people back here with ?reference= (or ?trxref=). */
export function VerifyPayment() {
  const params = useSearchParams();
  const reference = params.get("reference") ?? params.get("trxref");
  const [status, setStatus] = useState<PaymentStatus | "checking" | "error">(reference ? "checking" : "error");

  useEffect(() => {
    if (!reference) return;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const check = () =>
      verifyPayment(reference)
        .then((s) => {
          // Paystack can take a moment to confirm; check again a few times while pending.
          if (s === "pending" && tries++ < 5) timer = setTimeout(check, 3000);
          else setStatus(s);
        })
        .catch(() => setStatus("error"));
    check();
    return () => clearTimeout(timer);
  }, [reference]);

  const view =
    status === "checking"
      ? { title: "Confirming your payment…", body: "This usually takes a few seconds. Please don't close this page.", tone: "info" }
      : status === "success"
        ? { title: "Payment confirmed", body: "Your pack is active and your credits are ready. Time to tell your first story.", tone: "success" }
        : status === "pending"
          ? { title: "Still confirming", body: "Paystack hasn't confirmed this payment yet. Check Billing again in a minute; you won't be charged twice.", tone: "info" }
          : { title: "Payment not completed", body: "We couldn't confirm this payment. If money left your account, it will show in Billing once Paystack confirms it.", tone: "error" };

  return (
    <div className="mx-auto max-w-[560px] rounded-2xl bg-white p-8 text-center ring-1 ring-line">
      <div className={`mx-auto grid size-14 place-items-center rounded-full ${view.tone === "success" ? "bg-success-50 text-success" : view.tone === "error" ? "bg-primary-50 text-primary-700" : "bg-surface text-primary-500"}`}>
        {status === "checking" ? (
          <span className="size-6 animate-spin rounded-full border-2 border-line border-t-primary-500" aria-hidden="true" />
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {view.tone === "success" ? <path d="M5 12l5 5 9-10" /> : <path d="M12 8v5M12 16.5h.01" />}
          </svg>
        )}
      </div>
      <h1 role="status" className="mt-5 text-[24px] font-bold text-navy">{view.title}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-body">{view.body}</p>
      {status !== "checking" && (
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href={status === "success" ? "/dashboard" : "/billing"} className="inline-flex h-11 items-center justify-center rounded-xl bg-primary-500 px-5 font-medium text-white hover:bg-primary-600">
            {status === "success" ? "Go to dashboard" : "Back to billing"}
          </Link>
        </div>
      )}
    </div>
  );
}

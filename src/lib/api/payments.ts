/**
 * Pack checkout with Paystack. Prices and allocation are decided by the backend:
 * the frontend only asks for a checkout, sends the person to Paystack and asks the
 * backend to verify the reference afterwards. Card details never touch Nara.
 */
import { ApiError, MOCK_MODE, apiFetch, mockDelay } from "./client";
import { toIso } from "./entitlement";

export type Checkout = {
  reference: string;
  /** Paystack's hosted payment page. */
  authorizationUrl: string;
  /** True when the backend runs its test simulator instead of Paystack (dev only). */
  simulated: boolean;
};

export type PaymentStatus = "success" | "pending" | "failed" | "abandoned" | "refunded";

export type Payment = {
  id: string;
  reference: string;
  amount: number; // Naira
  status: PaymentStatus;
  createdAt: string;
};

export async function startCheckout(packCode: string): Promise<Checkout> {
  if (MOCK_MODE) {
    await mockDelay(800);
    return { reference: `mock_${Date.now()}`, authorizationUrl: "", simulated: true };
  }
  const res = await apiFetch<{ reference: string; authorizationUrl: string }>("/payments/initialize", {
    method: "POST",
    body: JSON.stringify({ packCode }),
  });
  return { ...res, simulated: res.authorizationUrl.includes("/payments/dev-checkout/") };
}

/** Test server only: marks a simulated checkout as paid. No money moves. */
export async function completeSimulatedCheckout(reference: string): Promise<void> {
  if (MOCK_MODE) {
    await mockDelay(600);
    return;
  }
  await apiFetch(`/payments/dev-checkout/${encodeURIComponent(reference)}/complete`, { method: "POST" });
}

/** Asks the backend to confirm a payment with Paystack. Safe to call more than once. */
export async function verifyPayment(reference: string): Promise<PaymentStatus> {
  if (MOCK_MODE) {
    await mockDelay(900);
    return "success";
  }
  try {
    const res = await apiFetch<{ status: PaymentStatus }>(`/payments/verify/${encodeURIComponent(reference)}`);
    return res.status;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return "failed";
    throw e;
  }
}

export async function paymentHistory(): Promise<Payment[]> {
  if (MOCK_MODE) {
    await mockDelay(400);
    return [];
  }
  const res = await apiFetch<{ payments: { id: string; reference: string; amount_minor: number; status: PaymentStatus; created_at: string }[] }>(
    "/payments/history",
  );
  return res.payments.map((p) => ({
    id: p.id,
    reference: p.reference,
    amount: p.amount_minor / 100,
    status: p.status,
    createdAt: p.created_at.includes("T") ? p.created_at : toIso(p.created_at),
  }));
}

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { MOCK_MODE } from "@/lib/api/client";
import { daysLeft, getEntitlement, type Entitlement } from "@/lib/api/entitlement";
import { DURATIONS, fetchPacks, formatDuration, formatNaira, getPacks, type Tier } from "@/lib/api/packs";
import { completeSimulatedCheckout, paymentHistory, startCheckout, type Payment } from "@/lib/api/payments";

type PackOption = { code: string; tier: Tier; durationDays: number; amount: number; contentUnits: number | null; imageUnits: number | null };

async function loadPacks(): Promise<PackOption[]> {
  if (MOCK_MODE) {
    return (await getPacks()).map((p) => ({ code: p.id.replace("-", "_"), tier: p.tier, durationDays: p.durationDays, amount: p.amount, contentUnits: p.credits, imageUnits: null }));
  }
  return (await fetchPacks()).map((p) => ({ code: p.code, tier: p.tier, durationDays: p.durationDays, amount: p.amount, contentUnits: p.contentUnits, imageUnits: p.imageUnits }));
}

const STATUS: Record<Payment["status"], { label: string; cls: string }> = {
  success: { label: "Paid", cls: "bg-success-50 text-success" },
  pending: { label: "Pending", cls: "bg-accent-soft text-navy" },
  failed: { label: "Failed", cls: "bg-primary-50 text-primary-700" },
  abandoned: { label: "Not completed", cls: "bg-surface-2 text-body" },
  refunded: { label: "Refunded", cls: "bg-surface-2 text-body" },
};

export function Billing() {
  const router = useRouter();
  const params = useSearchParams();
  const wanted = params.get("pack")?.replace("-", "_") ?? null;

  const [packs, setPacks] = useState<PackOption[] | null>(null);
  const [ent, setEnt] = useState<Entitlement | null>(null);
  const [payments, setPayments] = useState<Payment[] | null>(null);
  const [tier, setTier] = useState<Tier>(wanted?.startsWith("pro") ? "pro" : "basic");
  const [days, setDays] = useState<number>(Number(wanted?.match(/_(\d+)d$/)?.[1] ?? 30));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [simulated, setSimulated] = useState<string | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    loadPacks().then(setPacks).catch(() => setError("We couldn't load the packs. Refresh to try again."));
    getEntitlement()
      .then((e) => {
        setNow(Date.now());
        setEnt(e);
      })
      .catch(() => {});
    paymentHistory().then(setPayments).catch(() => setPayments([]));
  }, []);

  const pack = useMemo(() => packs?.find((p) => p.tier === tier && p.durationDays === days) ?? null, [packs, tier, days]);

  async function pay() {
    if (!pack) return;
    setBusy(true);
    setError(null);
    try {
      sessionStorage.removeItem("nara.pendingPack");
      const checkout = await startCheckout(pack.code);
      if (checkout.simulated) {
        setSimulated(checkout.reference);
        setBusy(false);
        return;
      }
      window.location.assign(checkout.authorizationUrl); // Paystack's hosted page
    } catch (e) {
      setError(e instanceof Error ? e.message : "We couldn't start the payment. Please try again.");
      setBusy(false);
    }
  }

  async function completeTest() {
    if (!simulated) return;
    setBusy(true);
    try {
      await completeSimulatedCheckout(simulated);
      router.push(`/billing/verify?reference=${encodeURIComponent(simulated)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The test payment didn't go through.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-[820px]">
      <h1 className="text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Packs &amp; billing</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-body">One-time packs, not subscriptions. Nothing renews automatically.</p>

      {/* Current pack */}
      <section className="mt-8 rounded-2xl bg-ink p-6 text-white sm:p-7">
        {!ent ? (
          <div className="h-16 animate-pulse rounded-xl bg-white/10" />
        ) : ent.status === "active" && ent.pack ? (
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-[13px] text-white/60">Current pack</p>
              <p className="mt-1 text-[20px] font-bold capitalize">
                {ent.pack.trial ? "Free trial" : ent.pack.tier} · {formatDuration(ent.pack.durationDays)}
              </p>
              <p className="text-[13px] text-white/70">
                {daysLeft(ent.pack.expiresAt, now)} days left · ends{" "}
                {new Date(ent.pack.expiresAt).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}
              </p>
            </div>
            <div>
              <p className="text-[13px] text-white/60">Story credits</p>
              <p className="mt-1 text-[28px] leading-none font-bold">
                {ent.units.remaining ?? "–"}
                <span className="text-[15px] font-medium text-white/60"> / {ent.units.total ?? "–"}</span>
              </p>
            </div>
            {ent.images && (
              <div>
                <p className="text-[13px] text-white/60">Image credits</p>
                <p className="mt-1 text-[28px] leading-none font-bold">
                  {ent.images.remaining}
                  <span className="text-[15px] font-medium text-white/60"> / {ent.images.total}</span>
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-[16px]">{ent.status === "expired" ? "Your last pack has ended. Choose a new one to keep creating." : "You don't have a pack yet. Choose one below to start creating."}</p>
        )}
      </section>

      {/* Choose a pack */}
      <section className="mt-6 rounded-2xl bg-card p-6 ring-1 ring-line sm:p-7">
        <h2 className="text-[20px] font-bold text-navy">{ent?.status === "active" ? "Buy another pack" : "Choose a pack"}</h2>

        <div role="radiogroup" aria-label="Plan" className="mt-5 grid grid-cols-2 gap-2 sm:max-w-[360px]">
          {(["basic", "pro"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={tier === t}
              onClick={() => setTier(t)}
              className={`h-11 rounded-xl text-[15px] font-medium capitalize ${tier === t ? "bg-ink text-white" : "bg-surface text-navy ring-1 ring-line"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div role="radiogroup" aria-label="Duration" className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              role="radio"
              aria-checked={days === d}
              onClick={() => setDays(d)}
              className={`h-10 rounded-lg text-[13px] font-medium ${days === d ? "bg-primary-500 text-white" : "bg-surface text-body ring-1 ring-line"}`}
            >
              {d === 365 ? "1 year" : `${d} days`}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-surface p-5 sm:flex-row sm:items-center">
          {pack ? (
            <div>
              <p className="text-[32px] leading-none font-bold text-navy">{formatNaira(pack.amount)}</p>
              <p className="mt-1.5 text-[14px] text-body">
                <span className="capitalize">{pack.tier}</span> for {formatDuration(pack.durationDays)}
                {pack.contentUnits !== null && ` · ${pack.contentUnits} story credits`}
                {pack.imageUnits !== null && ` · ${pack.imageUnits} image credits`}
              </p>
            </div>
          ) : (
            <div className="h-12 w-48 animate-pulse rounded-lg bg-surface-2" />
          )}
          <button
            type="button"
            onClick={pay}
            disabled={!pack || busy || simulated !== null}
            className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-500 px-6 text-base font-medium text-white hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy && <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
            {pack ? `Pay ${formatNaira(pack.amount)} with Paystack` : "Pay with Paystack"}
          </button>
        </div>

        {simulated && (
          <div role="status" className="mt-4 rounded-xl bg-accent-soft p-4 text-[14px] text-navy ring-1 ring-accent">
            <p className="font-semibold">Test server: no real payment</p>
            <p className="mt-1">This server uses a payment simulator instead of Paystack. No money moves.</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={completeTest} disabled={busy} className="h-10 rounded-lg bg-ink px-4 font-medium text-white disabled:opacity-60">
                Complete test payment
              </button>
              <button type="button" onClick={() => setSimulated(null)} className="h-10 rounded-lg px-4 font-medium text-navy ring-1 ring-line">
                Cancel
              </button>
            </div>
          </div>
        )}
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-primary-50 px-4 py-3 text-[14px] text-primary-700">
            {error}
          </p>
        )}
        <p className="mt-4 text-[13px] text-muted">Payments are handled by Paystack. Nara never sees or stores your card details. A credit is used only when content is created successfully.</p>
      </section>

      {/* History */}
      <section className="mt-6 rounded-2xl bg-card p-6 ring-1 ring-line sm:p-7">
        <h2 className="text-[20px] font-bold text-navy">Payment history</h2>
        {payments === null ? (
          <div className="mt-4 h-12 animate-pulse rounded-lg bg-surface" />
        ) : payments.length === 0 ? (
          <p className="mt-3 text-[15px] text-body">No payments yet.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-3 text-[15px]">
                <div className="min-w-0">
                  <p className="font-medium text-navy">{formatNaira(p.amount)}</p>
                  <p className="truncate text-[12px] text-muted">
                    {new Date(p.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })} · {p.reference}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-medium ${STATUS[p.status]?.cls ?? "bg-surface text-body"}`}>{STATUS[p.status]?.label ?? p.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link href="/dashboard" className="mt-6 inline-block text-sm font-medium text-primary-600 hover:underline">
        ← Back to dashboard
      </Link>
    </div>
  );
}

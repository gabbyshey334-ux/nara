"use client";

import { useState } from "react";
import { DURATIONS, formatDuration, formatNaira, type Pack, type Tier } from "@/lib/api/packs";
import { ButtonLink, Check } from "@/components/ui";

/*
 * Plan copy. Basic lists what Basic includes. Pro's credit allowance is not
 * approved yet (revision brief section 8), so Pro shows no credit figure and
 * cannot be bought from here until `pack.credits` is set.
 */
const TIER_COPY: Record<Tier, { name: string; blurb: string; features: string[]; soon?: string[] }> = {
  basic: {
    name: "Basic",
    blurb: "Everything you need to tell your business's story clearly and consistently.",
    features: [
      "Brand memory",
      "Stories across 10 content types",
      "Content Rescue",
      "Nara Showcase",
      "Visuals with your logo",
      "Edit, copy and save",
      "Content history",
    ],
  },
  pro: {
    name: "Pro",
    blurb: "For businesses that post often and need more from every pack.",
    features: ["Everything in Basic"],
    soon: ["Publish to connected accounts", "Scheduling where platforms allow"],
  },
};


export function PricingCards({ packs }: { packs: Pack[] }) {
  const [days, setDays] = useState<number>(30);
  const find = (tier: Tier) => packs.find((p) => p.tier === tier && p.durationDays === days);

  return (
    <div className="mt-10">
      {/* Duration selector: replaces the reference's Monthly / Yearly toggle */}
      <div className="flex justify-center">
        <div
          role="radiogroup"
          aria-label="Pack duration"
          className="grid w-full max-w-[400px] grid-cols-4 gap-1 rounded-xl border border-line bg-surface p-1 sm:flex sm:w-auto sm:max-w-none"
        >
          {DURATIONS.map((d) => {
            const active = d === days;
            return (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDays(d)}
                className={`h-10 shrink-0 rounded-lg px-2 text-sm font-medium whitespace-nowrap transition-colors sm:px-4 ${
                  active ? "bg-primary-500 text-white" : "text-body hover:bg-card hover:text-navy"
                }`}
              >
                {d === 365 ? "1 year" : `${d} days`}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1220px] gap-5 md:grid-cols-2">
        {(["basic", "pro"] as const).map((tier) => {
          const pack = find(tier);
          const copy = TIER_COPY[tier];
          const pro = tier === "pro";
          return (
            <article
              key={tier}
              className={`flex flex-col rounded-xl p-6 ${pro ? "bg-primary-500 text-white" : "bg-surface text-navy"}`}
            >
              <div className="rounded-xl bg-card p-5 text-navy">
                <h3 className="text-[22px] font-medium">{copy.name}</h3>
                <p className="mt-2 max-w-[360px] text-base leading-relaxed text-body">{copy.blurb}</p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="text-[44px] leading-none font-medium tracking-[-1.5px]">
                    {pack ? formatNaira(pack.amount) : "-"}
                  </span>
                  <span className="pb-1 text-body">/ {formatDuration(days)}</span>
                </div>
                <p className="mt-2 text-sm text-muted">
                  One-time payment · valid for {formatDuration(days)}
                </p>
              </div>

              <div className="flex flex-1 flex-col px-1 pt-6">
                <p className={`text-sm ${pro ? "text-white/80" : "text-body"}`}>What&apos;s included:</p>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {pack && pack.credits !== null && (
                    <li className="flex items-start gap-2 text-[15px] font-medium sm:col-span-2">
                      <Check className={pro ? "mt-0.5 text-white" : "mt-0.5 text-primary-500"} />
                      {pack.credits} credits
                    </li>
                  )}
                  {copy.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[15px]">
                      <Check className={pro ? "mt-0.5 text-white" : "mt-0.5 text-primary-500"} />
                      {f}
                    </li>
                  ))}
                  {copy.soon?.map((f) => (
                    <li key={f} className="flex flex-wrap items-center gap-2 text-[15px] sm:col-span-2">
                      <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase">Coming soon</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <dl className={`mt-6 space-y-2 border-t pt-5 text-[14px] ${pro ? "border-white/20" : "border-line"}`}>
                  {[
                    ["When credits run out", "Buy a new pack to keep creating"],
                    ["Renewal", "Does not renew automatically"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5">
                      <dt className={pro ? "text-white/75" : "text-body"}>{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                {pack && pack.credits !== null ? (
                  <ButtonLink href={`/signup?pack=${pack.id}`} className="mt-8 w-full">
                    Choose {copy.name} · {formatDuration(days)}
                  </ButtonLink>
                ) : (
                  <p className={`mt-8 rounded-xl px-4 py-3 text-center text-[14px] font-medium ${pro ? "bg-white/15" : "bg-card ring-1 ring-line"}`}>
                    {copy.name} is not open for purchase yet
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <p className="mx-auto mt-6 max-w-[680px] text-center text-sm leading-relaxed text-body">
        A credit is used only when content is created successfully. Failed attempts never use credits.
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { DURATIONS, formatDuration, formatNaira, type Pack, type Tier } from "@/lib/api/packs";
import { ButtonLink, Check } from "@/components/ui";

/*
 * Plan copy. The final Pro feature list is still a product-owner decision
 * (spec section 10); update these lists when it's confirmed.
 */
const TIER_COPY: Record<Tier, { name: string; blurb: string; features: string[] }> = {
  basic: {
    name: "Basic",
    blurb: "For businesses getting started with clear, consistent storytelling.",
    features: [
      "Saved brand memory",
      "Story copy with hook and call to action",
      "Matching visuals with your logo",
      "Edit text without redoing the image",
      "Download ready-to-post content",
      "Full content history",
    ],
  },
  pro: {
    name: "Pro",
    blurb: "For businesses that post often and want to publish straight from Nara.",
    features: [
      "Everything in Basic",
      "Connect your social accounts",
      "Approve and publish from Nara",
      "Scheduling where platforms allow",
      "Advanced creative controls",
      "Pro features as they launch",
    ],
  },
};

function contentLine(pack: Pack) {
  return pack.contentUnits === null
    ? "Number of stories shown before you pay"
    : `${pack.contentUnits} stories included`;
}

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
                  active ? "bg-primary-500 text-white" : "text-body hover:bg-white hover:text-navy"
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
              <div className="rounded-xl bg-white p-5 text-navy">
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
                  {pack && (
                    <li className="flex items-start gap-2 text-[15px] font-medium sm:col-span-2">
                      <Check className={pro ? "mt-0.5 text-white" : "mt-0.5 text-primary-500"} />
                      {contentLine(pack)}
                    </li>
                  )}
                  {copy.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[15px]">
                      <Check className={pro ? "mt-0.5 text-white" : "mt-0.5 text-primary-500"} />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={pack ? `/login?pack=${pack.id}` : "/login"}
                  className="mt-8 w-full"
                >
                  Choose {copy.name} · {formatDuration(days)}
                </ButtonLink>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-5 flex max-w-[1220px] flex-col items-start justify-between gap-5 rounded-xl bg-surface-2 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h3 className="text-lg font-medium">Managing several brands?</h3>
          <p className="mt-1 max-w-[520px] text-base text-body">
            Agencies and multi-brand businesses can talk to us about a setup that fits.
          </p>
        </div>
        <ButtonLink href="mailto:hello@nara.example" className="shrink-0">
          Contact us
        </ButtonLink>
      </div>
    </div>
  );
}

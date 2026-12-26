import type { ReactNode } from "react";

/*
 * Device mockups drawn in CSS, so the screens inside can be Nara's real interface
 * (live components, not screenshots) and stay sharp at every size.
 */

/** A laptop: dark lid with a thin bezel, camera dot, and an aluminium base. */
export function LaptopFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative mx-[4%] rounded-t-[14px] bg-[#05090f] p-[1.2%] pb-[1.6%] shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_60px_120px_-40px_rgba(0,0,0,0.9),0_30px_90px_-30px_rgba(59,130,246,0.45)] sm:rounded-t-[22px]">
        <span aria-hidden="true" className="absolute top-[0.9%] left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-[#1c2636] sm:size-[7px]" />
        <div className="overflow-hidden rounded-[4px] ring-1 ring-white/5 sm:rounded-[8px]">{children}</div>
      </div>
      <div aria-hidden="true" className="relative h-[10px] rounded-b-[10px] bg-[linear-gradient(180deg,#c9d3e2_0%,#8795ab_45%,#4a566b_100%)] shadow-[0_18px_30px_-12px_rgba(0,0,0,0.8)] sm:h-[16px] sm:rounded-b-[18px]">
        <span className="absolute top-0 left-1/2 h-[4px] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[#5b677c] sm:h-[6px]" />
      </div>
    </div>
  );
}

/** A phone: rounded dark body with a pill cut-out at the top of the screen. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="relative rounded-[13%/6.2%] bg-[#05090f] p-[3.2%] shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_40px_80px_-24px_rgba(0,0,0,0.95),0_20px_60px_-20px_rgba(59,130,246,0.5)]">
        <span aria-hidden="true" className="absolute top-[3.4%] left-1/2 z-10 h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-[#05090f]" />
        <div className="overflow-hidden rounded-[10.5%/5%] bg-card">{children}</div>
      </div>
    </div>
  );
}

import { DashboardPreview } from "@/components/dashboard/DashboardPreview";
import { CreatePreviewMobile } from "./CreatePreview";
import { LaptopFrame, PhoneFrame } from "./DeviceFrames";

/**
 * The hero shows the product itself: Nara's real dashboard components, filled with a
 * sample business, on a laptop and on a phone. Nothing here is a screenshot.
 */
export function HeroVisual() {
  return (
    <div
      role="img"
      aria-label="Nara's dashboard on a laptop, and on a phone the Create screen with a story Nara wrote for a sample jewellery business, ready to edit, copy or save."
      className="relative mx-auto w-full max-w-[1040px] pr-[7%] pb-[6%] sm:pr-[5%]"
    >
      <LaptopFrame>
        <DashboardPreview frameClassName="bg-card" />
      </LaptopFrame>
      <PhoneFrame className="absolute right-0 bottom-0 w-[27%] min-w-[104px] sm:w-[21%]">
        <CreatePreviewMobile />
      </PhoneFrame>
    </div>
  );
}

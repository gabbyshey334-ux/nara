import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/ComingSoon";

export const metadata: Metadata = { title: "Create a story · Nara" };

export default function CreatePage() {
  return (
    <ComingSoon
      title="Create a story"
      description="Pick a product or service, a goal and a platform, then let Nara write the story and make the visual."
      points={[
        "Choose product or service, objective, platform, format and tone",
        "Upload brand logo, product image and reference image (each optional)",
        "Watch progress without the screen freezing, with retry and cancel",
        "Preview, edit text, and regenerate text or image separately",
      ]}
    />
  );
}

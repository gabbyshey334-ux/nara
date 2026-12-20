import type { Metadata } from "next";
import { Suspense } from "react";
import { CreateStory } from "@/components/create/CreateStory";

export const metadata: Metadata = { title: "Create a story · Nara" };

export default function CreatePage() {
  return (
    <Suspense>
      <CreateStory />
    </Suspense>
  );
}

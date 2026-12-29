import type { Metadata } from "next";
import { Showcase } from "@/components/showcase/Showcase";

export const metadata: Metadata = { title: "Nara Showcase · Nara" };

export default function ShowcasePage() {
  return <Showcase />;
}

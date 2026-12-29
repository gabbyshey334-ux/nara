import type { Metadata } from "next";
import { ProfileEditor } from "@/components/profile/ProfileEditor";

export const metadata: Metadata = {
  title: "Brand Memory · Nara",
};

export default function BrandMemoryPage() {
  return <ProfileEditor />;
}

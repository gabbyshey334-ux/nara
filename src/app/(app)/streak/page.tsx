import type { Metadata } from "next";
import { StreakDashboard } from "@/components/streak/StreakDashboard";

export const metadata: Metadata = { title: "Posting streak · Nara" };

export default function StreakPage() {
  return <StreakDashboard />;
}

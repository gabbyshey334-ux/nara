import type { Metadata } from "next";
import { History } from "@/components/history/History";

export const metadata: Metadata = { title: "History · Nara" };

export default function HistoryPage() {
  return <History />;
}

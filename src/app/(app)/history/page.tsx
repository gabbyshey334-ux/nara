import type { Metadata } from "next";
import { ComingSoon } from "@/components/app/ComingSoon";

export const metadata: Metadata = { title: "History · Nara" };

export default function HistoryPage() {
  return (
    <ComingSoon
      title="History"
      description="Every story you've saved, with how it was made and where it was posted."
      points={[
        "All saved stories with their generation details",
        "Filter by status: Draft, Ready for approval, Approved, Scheduled, Published, Failed",
        "Open a story to copy, download, edit or approve it",
      ]}
    />
  );
}

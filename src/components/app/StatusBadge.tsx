import { STATUS_LABEL, type PublishStatus } from "@/lib/api/content";

const STYLES: Record<PublishStatus, string> = {
  draft: "bg-surface-2 text-body",
  ready_for_approval: "bg-primary-50 text-primary-700 ring-1 ring-primary-200",
  approved: "bg-primary-100 text-primary-700",
  scheduled: "bg-white text-navy ring-1 ring-line",
  published: "bg-success-50 text-success ring-1 ring-success/20",
  failed: "bg-danger-50 text-danger ring-1 ring-danger/20",
};

export function StatusBadge({ status }: { status: PublishStatus }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] whitespace-nowrap ${STYLES[status]}`}>
      {status === "failed" && <span aria-hidden="true">!</span>}
      {STATUS_LABEL[status]}
    </span>
  );
}

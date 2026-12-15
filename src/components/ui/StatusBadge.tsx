import type { OrderStatus, RepairStatus } from "@/types/store";

type AnyStatus = OrderStatus | RepairStatus;

const STATUS_STYLES: Record<
  AnyStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  // Repair statuses
  received: {
    label: "Received",
    bg: "bg-[var(--status-neutral-bg)]",
    text: "text-[var(--status-neutral-text)]",
    border: "border-[var(--status-neutral-border)]",
  },
  diagnosing: {
    label: "Diagnosing",
    bg: "bg-[var(--status-info-bg)]",
    text: "text-[var(--status-info-text)]",
    border: "border-[var(--status-info-border)]",
  },
  repairing: {
    label: "Repairing",
    bg: "bg-[var(--status-info-bg)]",
    text: "text-[var(--status-info-text)]",
    border: "border-[var(--status-info-border)]",
  },
  ready: {
    label: "Ready for Pickup",
    bg: "bg-[var(--status-success-bg)]",
    text: "text-[var(--status-success-text)]",
    border: "border-[var(--status-success-border)]",
  },
  // Order statuses
  pending: {
    label: "Pending",
    bg: "bg-[var(--status-neutral-bg)]",
    text: "text-[var(--status-neutral-text)]",
    border: "border-[var(--status-neutral-border)]",
  },
  confirmed: {
    label: "Confirmed",
    bg: "bg-[var(--status-info-bg)]",
    text: "text-[var(--status-info-text)]",
    border: "border-[var(--status-info-border)]",
  },
  processing: {
    label: "Processing",
    bg: "bg-[var(--status-info-bg)]",
    text: "text-[var(--status-info-text)]",
    border: "border-[var(--status-info-border)]",
  },
  shipped: {
    label: "Shipped",
    bg: "bg-[var(--status-warning-bg)]",
    text: "text-[var(--status-warning-text)]",
    border: "border-[var(--status-warning-border)]",
  },
  delivered: {
    label: "Delivered",
    bg: "bg-[var(--status-success-bg)]",
    text: "text-[var(--status-success-text)]",
    border: "border-[var(--status-success-border)]",
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-[var(--status-danger-bg)]",
    text: "text-[var(--status-danger-text)]",
    border: "border-[var(--status-danger-border)]",
  },
};

export function StatusBadge({ status }: { status: AnyStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.bg} ${style.text} ${style.border}`}
    >
      {style.label}
    </span>
  );
}

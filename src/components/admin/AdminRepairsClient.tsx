"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { STORE_CONFIG } from "@/config/store";
import type { RepairBookingRecord, RepairStatus } from "@/types/store";

const REPAIR_STATUSES: RepairStatus[] = [
  "received",
  "diagnosing",
  "repairing",
  "ready",
  "delivered",
  "cancelled",
];

export function AdminRepairsClient({
  initialRepairs,
}: {
  initialRepairs: RepairBookingRecord[];
}) {
  const [repairs, setRepairs] = useState<RepairBookingRecord[]>(initialRepairs);

  async function handleSaveRepair(
    id: string,
    status: RepairStatus,
    finalQuoteBdt: number | null,
    publicNotes: string,
    internalNotes: string
  ) {
    const res = await fetch("/api/admin/repairs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        status,
        finalQuoteBdt,
        publicNotes: publicNotes.trim() || null,
        internalNotes: internalNotes.trim() || null,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setRepairs((prev) =>
        prev.map((r) =>
          r.id === id ? (data.repair as RepairBookingRecord) : r
        )
      );
    }
  }

  return (
    <div className="space-y-4">
      {repairs.map((repair) => (
        <RepairRow key={repair.id} repair={repair} onSave={handleSaveRepair} />
      ))}
    </div>
  );
}

function RepairRow({
  repair,
  onSave,
}: {
  repair: RepairBookingRecord;
  onSave: (
    id: string,
    status: RepairStatus,
    finalQuoteBdt: number | null,
    publicNotes: string,
    internalNotes: string
  ) => Promise<void>;
}) {
  const [status, setStatus] = useState<RepairStatus>(repair.status);
  const [quote, setQuote] = useState(
    repair.finalQuoteBdt !== null ? String(repair.finalQuoteBdt) : ""
  );
  const [publicNotes, setPublicNotes] = useState(repair.publicNotes ?? "");
  const [internalNotes, setInternalNotes] = useState(
    repair.internalNotes ?? ""
  );
  const [saving, setSaving] = useState(false);

  return (
    <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-crisp)] pb-3">
        <div>
          <p className="tabular-nums text-base font-semibold text-[var(--text-primary)]">
            {repair.ticketNumber} — {repair.deviceBrand} {repair.deviceModel} (
            {repair.issueType})
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            {repair.customerName} • {repair.phone}
          </p>
          {repair.issueNotes && (
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Customer note: {repair.issueNotes}
            </p>
          )}
        </div>
        <div className="text-right">
          <StatusBadge status={repair.status} />
          <p className="tabular-nums mt-1.5 text-xs text-[var(--text-secondary)]">
            Est:{" "}
            {repair.estimatedPriceBdt !== null
              ? `${STORE_CONFIG.currencySymbol} ${repair.estimatedPriceBdt.toLocaleString("en-BD")}`
              : "Diagnosis"}
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as RepairStatus)}
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        >
          {REPAIR_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={0}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Final Quote (BDT)"
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        />

        <input
          type="text"
          value={publicNotes}
          onChange={(e) => setPublicNotes(e.target.value)}
          placeholder="Public Note (visible on /track)"
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        />

        <input
          type="text"
          value={internalNotes}
          onChange={(e) => setInternalNotes(e.target.value)}
          placeholder="Internal Technician Note (private)"
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        />

        <button
          type="button"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            await onSave(
              repair.id,
              status,
              quote.trim() ? Number(quote) : null,
              publicNotes,
              internalNotes
            );
            setSaving(false);
          }}
          className="rounded-[10px] bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Ticket"}
        </button>
      </div>
    </div>
  );
}

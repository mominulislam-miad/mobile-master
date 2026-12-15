"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { STORE_CONFIG } from "@/config/store";
import type { RepairBookingRecord, RepairStatus, RepairService, RepairIssueType } from "@/types/store";

const REPAIR_STATUSES: RepairStatus[] = [
  "received",
  "diagnosing",
  "repairing",
  "ready",
  "delivered",
  "cancelled",
];
const REPAIR_ISSUES:RepairIssueType[]=["Display","Battery","Charging Port","Motherboard/IC","Water Damage","Other"];

export function AdminRepairsClient({
  initialRepairs,
  initialServices,
}: {
  initialRepairs: RepairBookingRecord[];
  initialServices: RepairService[];
}) {
  const router=useRouter();
  const [repairs, setRepairs] = useState<RepairBookingRecord[]>(initialRepairs);
  const [services,setServices]=useState(initialServices);
  const [feedback,setFeedback]=useState("");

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

    const data=await res.json();
    if (res.ok) {
      setRepairs((prev) =>
        prev.map((r) =>
          r.id === id ? (data.repair as RepairBookingRecord) : r
        )
      );
      router.refresh();
    } else setFeedback(data.error??"Could not update booking.");
  }

  async function saveService(e:React.FormEvent<HTMLFormElement>,service?:RepairService){e.preventDefault();const f=new FormData(e.currentTarget);const payload={...(service?{serviceId:service.id}:{}),deviceBrand:String(f.get("brand")),deviceModel:String(f.get("model")),issueType:String(f.get("issue")),estimatedPriceBdt:String(f.get("price")).trim()?Number(f.get("price")):null,isQuoteAfterDiagnosis:f.get("quote")==="on",turnaroundTime:String(f.get("turnaround")),warrantyDays:null,active:f.get("active")==="on"};const res=await fetch("/api/admin/repairs",{method:service?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await res.json();if(!res.ok){setFeedback(data.error??"Could not save service.");return;}setServices(prev=>service?prev.map(s=>s.id===service.id?data.service: s):[data.service,...prev]);setFeedback("Service saved.");router.refresh();}
  async function deleteService(service:RepairService){const res=await fetch(`/api/admin/repairs?id=${encodeURIComponent(service.id)}`,{method:"DELETE"});const data=await res.json();if(!res.ok){setFeedback(data.error??"Could not delete service.");return;}setServices(prev=>prev.filter(s=>s.id!==service.id));setFeedback("Service deleted.");router.refresh();}

  return (
    <div className="space-y-8">
      <section className="space-y-3 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-semibold">Repair & Unlock Services</h2>
        <form onSubmit={e=>void saveService(e)} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <input name="brand" required placeholder="Device / service name" aria-label="Device or service name" className="rounded-lg border px-3 py-2 text-sm" />
          <input name="model" required placeholder="Model" aria-label="Device model" className="rounded-lg border px-3 py-2 text-sm" />
          <select name="issue" required defaultValue="Display" aria-label="Repair or unlock issue" className="rounded-lg border px-3 py-2 text-sm">{REPAIR_ISSUES.map(issue=><option key={issue} value={issue}>{issue}</option>)}</select>
          <input name="price" type="number" min="0" max="2147483647" step="1" placeholder="Price BDT (blank = diagnosis)" aria-label="Price in BDT" className="rounded-lg border px-3 py-2 text-sm" />
          <input name="turnaround" required placeholder="Turnaround time" aria-label="Turnaround time" className="rounded-lg border px-3 py-2 text-sm" />
          <label className="inline-flex items-center gap-2 text-sm"><input name="quote" type="checkbox" /> Quote after diagnosis</label>
          <label className="inline-flex items-center gap-2 text-sm"><input name="active" type="checkbox" defaultChecked /> Active</label>
          <button className="rounded-lg bg-[var(--accent)] px-3 py-2 text-sm text-white">Add service</button>
        </form>
        {services.map(s=><form key={s.id} onSubmit={e=>void saveService(e,s)} className="grid gap-2 border-t pt-3 sm:grid-cols-2 lg:grid-cols-5">
          <input name="brand" required defaultValue={s.deviceBrand} aria-label="Device or service name" className="rounded-lg border px-3 py-2 text-sm" />
          <input name="model" required defaultValue={s.deviceModel} aria-label="Device model" className="rounded-lg border px-3 py-2 text-sm" />
          <select name="issue" required defaultValue={s.issueType} aria-label="Repair or unlock issue" className="rounded-lg border px-3 py-2 text-sm">{!REPAIR_ISSUES.includes(s.issueType)&&<option value={s.issueType}>{s.issueType}</option>}{REPAIR_ISSUES.map(issue=><option key={issue} value={issue}>{issue}</option>)}</select>
          <input name="price" type="number" min="0" max="2147483647" step="1" defaultValue={s.estimatedPriceBdt??""} aria-label="Price in BDT" className="rounded-lg border px-3 py-2 text-sm" />
          <input name="turnaround" required defaultValue={s.turnaroundTime} aria-label="Turnaround time" className="rounded-lg border px-3 py-2 text-sm" />
          <label className="inline-flex items-center gap-2 text-sm"><input name="quote" type="checkbox" defaultChecked={s.isQuoteAfterDiagnosis} /> Quote after diagnosis</label>
          <label className="inline-flex items-center gap-2 text-sm"><input name="active" type="checkbox" defaultChecked={s.active} /> Active</label>
          <button className="rounded-lg border px-3 py-2 text-sm">Save service</button><button type="button" onClick={()=>void deleteService(s)} className="rounded-lg border border-[var(--status-danger-border)] px-3 py-2 text-sm text-[var(--status-danger-text)]">Delete</button>
        </form>)}
      </section>
      {feedback&&<p role="status" className="text-sm text-[var(--text-secondary)]">{feedback}</p>}
      <h2 className="font-semibold">Customer repair bookings</h2>
      {repairs.map((repair) => (
        <RepairRow key={repair.id} repair={repair} onSave={handleSaveRepair} />
      ))}
      {!repairs.length&&<p className="text-sm text-[var(--text-secondary)]">No repair bookings yet.</p>}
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

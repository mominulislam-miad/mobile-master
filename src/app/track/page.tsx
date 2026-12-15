"use client";

import { useState } from "react";
import { Check, Package, Search, Wrench } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { STORE_CONFIG } from "@/config/store";
import type { OrderStatus, RepairStatus } from "@/types/store";

type TrackType = "order" | "repair";

interface OrderTrackResult {
  type: "order";
  orderNumber: string;
  status: OrderStatus;
  grandTotalBdt: number;
  paymentMethod: "cod";
  courierName: string | null;
  trackingNumber: string | null;
  items: Array<{
    productName: string;
    variantLabel: string;
    quantity: number;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface RepairTrackResult {
  type: "repair";
  ticketNumber: string;
  deviceBrand: string;
  deviceModel: string;
  issueType: string;
  status: RepairStatus;
  estimatedPriceBdt: number | null;
  finalQuoteBdt: number | null;
  publicNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

const ORDER_STEPS: Array<{ key: OrderStatus; label: string }> = [
  { key: "pending", label: "Pending" },
  { key: "confirmed", label: "Confirmed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

const REPAIR_STEPS: Array<{ key: RepairStatus; label: string }> = [
  { key: "received", label: "Received" },
  { key: "diagnosing", label: "Diagnosing" },
  { key: "repairing", label: "Repairing" },
  { key: "ready", label: "Ready for Pickup" },
  { key: "delivered", label: "Delivered" },
];

export default function TrackPage() {
  const [trackType, setTrackType] = useState<TrackType>("repair");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<
    OrderTrackResult | RepairTrackResult | null
  >(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: trackType,
          referenceNumber,
          phone,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error ?? "Record not found.");
        return;
      }

      setResult(data as OrderTrackResult | RepairTrackResult);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Live Status Lookup
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Track Repair or Order
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Enter your reference number and the mobile number used during booking or checkout.
        </p>
      </div>

      {/* Mode Switcher + Form */}
      <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
        <div className="grid grid-cols-2 gap-2 rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-1">
          <button
            type="button"
            onClick={() => {
              setTrackType("repair");
              setResult(null);
              setErrorMsg(null);
            }}
            className={
              trackType === "repair"
                ? "inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] border border-[var(--border-crisp)]"
                : "inline-flex items-center justify-center gap-2 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--text-secondary)]"
            }
          >
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            Repair Ticket
          </button>
          <button
            type="button"
            onClick={() => {
              setTrackType("order");
              setResult(null);
              setErrorMsg(null);
            }}
            className={
              trackType === "order"
                ? "inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] border border-[var(--border-crisp)]"
                : "inline-flex items-center justify-center gap-2 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--text-secondary)]"
            }
          >
            <Package className="h-3.5 w-3.5" aria-hidden="true" />
            Accessory Order
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label
              htmlFor="track-ref"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              {trackType === "repair" ? "Repair Ticket ID *" : "Order Number *"}
            </label>
            <input
              id="track-ref"
              type="text"
              required
              value={referenceNumber}
              onChange={(e) => setReferenceNumber(e.target.value)}
              placeholder={
                trackType === "repair" ? "RPR-DEMO2001" : "ORD-DEMO1001"
              }
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor="track-phone"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              Phone Number *
            </label>
            <input
              id="track-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={
                trackType === "repair" ? "01700000002" : "01700000001"
              }
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="flex items-end sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              {loading ? "Checking..." : "Check Status"}
            </button>
          </div>
        </form>

        <p className="mt-3 text-xs text-[var(--text-secondary)]">
          Demo lookup:{" "}
          {trackType === "repair"
            ? "Ticket RPR-DEMO2001 • Phone 01700000002"
            : "Order ORD-DEMO1001 • Phone 01700000001"}
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-[10px] border border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--status-danger-text)]"
          >
            {errorMsg}
          </div>
        )}
      </div>

      {/* Result Timeline */}
      {result && result.type === "repair" && (
        <div className="mt-6 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-crisp)] pb-4">
            <div>
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                Repair Ticket
              </p>
              <h2 className="tabular-nums text-xl font-semibold text-[var(--text-primary)]">
                {result.ticketNumber}
              </h2>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                {result.deviceBrand} {result.deviceModel} — {result.issueType}
              </p>
            </div>
            <StatusBadge status={result.status} />
          </div>

          {result.status !== "cancelled" && (
            <div className="mt-6 grid gap-2 sm:grid-cols-5">
              {REPAIR_STEPS.map((step, idx) => {
                const currentIdx = REPAIR_STEPS.findIndex(
                  (s) => s.key === result.status
                );
                const done = idx <= currentIdx;
                return (
                  <div
                    key={step.key}
                    className={`rounded-[10px] border p-3 text-xs ${
                      done
                        ? "border-[var(--status-info-border)] bg-[var(--status-info-bg)] text-[var(--status-info-text)]"
                        : "border-[var(--border-crisp)] bg-[var(--bg-page)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{step.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 grid gap-4 rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Confirmed / Estimated Cost
              </p>
              <p className="tabular-nums mt-0.5 font-semibold text-[var(--text-primary)]">
                {result.finalQuoteBdt !== null
                  ? `${STORE_CONFIG.currencySymbol} ${result.finalQuoteBdt.toLocaleString("en-BD")} (Confirmed)`
                  : result.estimatedPriceBdt !== null
                    ? `${STORE_CONFIG.currencySymbol} ${result.estimatedPriceBdt.toLocaleString("en-BD")} (Estimated)`
                    : "Pending diagnosis"}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Technician Note
              </p>
              <p className="mt-0.5 text-[var(--text-primary)]">
                {result.publicNotes ?? "No status note added yet."}
              </p>
            </div>
          </div>
        </div>
      )}

      {result && result.type === "order" && (
        <div className="mt-6 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-crisp)] pb-4">
            <div>
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                Accessory Order
              </p>
              <h2 className="tabular-nums text-xl font-semibold text-[var(--text-primary)]">
                {result.orderNumber}
              </h2>
              <p className="tabular-nums mt-0.5 text-sm text-[var(--text-secondary)]">
                Total (COD): {STORE_CONFIG.currencySymbol}{" "}
                {result.grandTotalBdt.toLocaleString("en-BD")}
              </p>
            </div>
            <StatusBadge status={result.status} />
          </div>

          {result.status !== "cancelled" && (
            <div className="mt-6 grid gap-2 sm:grid-cols-5">
              {ORDER_STEPS.map((step, idx) => {
                const currentIdx = ORDER_STEPS.findIndex(
                  (s) => s.key === result.status
                );
                const done = idx <= currentIdx;
                return (
                  <div
                    key={step.key}
                    className={`rounded-[10px] border p-3 text-xs ${
                      done
                        ? "border-[var(--status-info-border)] bg-[var(--status-info-bg)] text-[var(--status-info-text)]"
                        : "border-[var(--border-crisp)] bg-[var(--bg-page)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{step.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 grid gap-4 rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Items</p>
              <ul className="mt-1 space-y-1">
                {result.items.map((item, idx) => (
                  <li key={idx} className="text-xs text-[var(--text-primary)]">
                    {item.productName} ({item.variantLabel}) × {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">
                Courier & Tracking
              </p>
              <p className="mt-1 text-xs text-[var(--text-primary)]">
                {result.courierName || result.trackingNumber
                  ? `${result.courierName ?? "Courier"} — ${result.trackingNumber ?? "Pending"}`
                  : "Not dispatched yet"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

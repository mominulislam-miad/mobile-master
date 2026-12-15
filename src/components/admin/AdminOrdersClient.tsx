"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { STORE_CONFIG } from "@/config/store";
import type { OrderRecord, OrderStatus } from "@/types/store";

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export function AdminOrdersClient({
  initialOrders,
}: {
  initialOrders: OrderRecord[];
}) {
  const [orders, setOrders] = useState<OrderRecord[]>(initialOrders);

  async function handleSaveOrder(
    id: string,
    orderStatus: OrderStatus,
    courierName: string,
    trackingNumber: string
  ) {
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        orderStatus,
        courierName: courierName.trim() || null,
        trackingNumber: trackingNumber.trim() || null,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? (data.order as OrderRecord) : o))
      );
    }
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderRow key={order.id} order={order} onSave={handleSaveOrder} />
      ))}
    </div>
  );
}

function OrderRow({
  order,
  onSave,
}: {
  order: OrderRecord;
  onSave: (
    id: string,
    status: OrderStatus,
    courier: string,
    tracking: string
  ) => Promise<void>;
}) {
  const [status, setStatus] = useState<OrderStatus>(order.orderStatus);
  const [courier, setCourier] = useState(order.courierName ?? "");
  const [tracking, setTracking] = useState(order.trackingNumber ?? "");
  const [saving, setSaving] = useState(false);

  return (
    <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-crisp)] pb-3">
        <div>
          <p className="tabular-nums text-base font-semibold text-[var(--text-primary)]">
            {order.orderNumber}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            {order.customerName} • {order.customerPhone} •{" "}
            {order.deliveryArea === "inside_dhaka"
              ? "Inside Dhaka"
              : "Outside Dhaka"}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            {order.deliveryAddress}
          </p>
        </div>
        <div className="text-right">
          <StatusBadge status={order.orderStatus} />
          <p className="tabular-nums mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
            {STORE_CONFIG.currencySymbol}{" "}
            {order.grandTotalBdt.toLocaleString("en-BD")} (COD)
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-4">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        >
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={courier}
          onChange={(e) => setCourier(e.target.value)}
          placeholder="Courier (e.g. Steadfast)"
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        />

        <input
          type="text"
          value={tracking}
          onChange={(e) => setTracking(e.target.value)}
          placeholder="Tracking Number"
          className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-xs"
        />

        <button
          type="button"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            await onSave(order.id, status, courier, tracking);
            setSaving(false);
          }}
          className="rounded-[10px] bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Update"}
        </button>
      </div>
    </div>
  );
}

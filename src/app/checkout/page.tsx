"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { STORE_CONFIG } from "@/config/store";
import { DELIVERY_FEES_BDT } from "@/lib/validation";
import type { DeliveryArea } from "@/types/store";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalBdt, hydrated, clearCart, removeItem } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryArea, setDeliveryArea] =
    useState<DeliveryArea>("inside_dhaka");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unavailableVariantIds,setUnavailableVariantIds]=useState<string[]>([]);

  const deliveryFee = DELIVERY_FEES_BDT[deliveryArea];
  const grandTotal = subtotalBdt + deliveryFee;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setUnavailableVariantIds([]);
    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          deliveryArea,
          deliveryAddress,
          customerNote,
          paymentMethod: "cod",
          items: items.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        orderNumber?: string;
        grandTotalBdt?: number;
        error?: string;
        unavailableVariantIds?: string[];
      };

      if (!response.ok || !data.orderNumber) {
        setUnavailableVariantIds(data.unavailableVariantIds??[]);
        setErrorMsg(
          data.error ?? "Unable to place order. Please review your details."
        );
        return;
      }

      clearCart();
      router.push(
        `/order/success?order=${encodeURIComponent(data.orderNumber)}&total=${encodeURIComponent(
          String(data.grandTotalBdt ?? grandTotal)
        )}`
      );
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-40 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
          Loading checkout...
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-8 text-center">
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">
            Your cart is empty
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Add an accessory before checking out.
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-flex rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white"
          >
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Guest Checkout • Cash on Delivery
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Checkout
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 lg:col-span-7"
        >
          <div>
            <label
              htmlFor="chk-name"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              Full Name *
            </label>
            <input
              id="chk-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Mahmudul Hasan"
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div>
            <label
              htmlFor="chk-phone"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              Bangladesh Mobile Number *
            </label>
            <input
              id="chk-phone"
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[var(--text-primary)]">
              Delivery Area *
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryArea("inside_dhaka")}
                className={
                  deliveryArea === "inside_dhaka"
                    ? "rounded-[10px] border border-[var(--accent)] bg-[var(--status-info-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--status-info-text)]"
                    : "rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-4 py-2.5 text-left text-xs font-medium text-[var(--text-primary)]"
                }
              >
                Inside Dhaka — {STORE_CONFIG.currencySymbol}{" "}
                {DELIVERY_FEES_BDT.inside_dhaka}
              </button>
              <button
                type="button"
                onClick={() => setDeliveryArea("outside_dhaka")}
                className={
                  deliveryArea === "outside_dhaka"
                    ? "rounded-[10px] border border-[var(--accent)] bg-[var(--status-info-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--status-info-text)]"
                    : "rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-4 py-2.5 text-left text-xs font-medium text-[var(--text-primary)]"
                }
              >
                Outside Dhaka — {STORE_CONFIG.currencySymbol}{" "}
                {DELIVERY_FEES_BDT.outside_dhaka}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="chk-address"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              Full Delivery Address *
            </label>
            <textarea
              id="chk-address"
              rows={3}
              required
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="House, Road, Area, Thana, District"
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div>
            <label
              htmlFor="chk-note"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              Order Note (Optional)
            </label>
            <input
              id="chk-note"
              type="text"
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="e.g. Call before delivery"
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-page)] p-3.5 text-xs">
            <span className="font-semibold text-[var(--text-primary)]">
              Payment Method:
            </span>{" "}
            <span className="text-[var(--text-secondary)]">
              Cash on Delivery (COD) — Pay in {STORE_CONFIG.currency} ({STORE_CONFIG.currencySymbol}) when you receive your parcel.
            </span>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-[10px] border border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--status-danger-text)]"
            >
              {errorMsg}
              {unavailableVariantIds.length>0&&<button type="button" onClick={()=>{unavailableVariantIds.forEach(removeItem);setUnavailableVariantIds([]);setErrorMsg(null);}} className="mt-2 block font-semibold underline">Clear unavailable items from cart</button>}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-[10px] bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {submitting
              ? "Confirming Order..."
              : `Place COD Order (${STORE_CONFIG.currencySymbol} ${grandTotal.toLocaleString("en-BD")})`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Order Summary
            </h2>

            <ul className="mt-4 divide-y divide-[var(--border-crisp)]">
              {items.map((item) => (
                <li
                  key={item.variantId}
                  className="flex items-start justify-between gap-3 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      {item.productName}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                    {STORE_CONFIG.currencySymbol}{" "}
                    {(item.priceBdt * item.quantity).toLocaleString("en-BD")}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[var(--border-crisp)] pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Subtotal</span>
                <span className="tabular-nums font-medium text-[var(--text-primary)]">
                  {STORE_CONFIG.currencySymbol}{" "}
                  {subtotalBdt.toLocaleString("en-BD")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">
                  Delivery Fee
                </span>
                <span className="tabular-nums font-medium text-[var(--text-primary)]">
                  {STORE_CONFIG.currencySymbol}{" "}
                  {deliveryFee.toLocaleString("en-BD")}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--border-crisp)] pt-2 text-base font-semibold">
                <span>Total (COD)</span>
                <span className="tabular-nums">
                  {STORE_CONFIG.currencySymbol}{" "}
                  {grandTotal.toLocaleString("en-BD")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

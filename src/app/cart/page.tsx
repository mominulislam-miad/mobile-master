"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { STORE_CONFIG } from "@/config/store";
import { ProductImage } from "@/components/ui/ProductImage";

export default function CartPage() {
  const { items, subtotalBdt, hydrated, updateQuantity, removeItem } = useCart();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-40 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
          Loading cart...
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="mt-6 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-10 text-center">
          <ShoppingBag
            className="mx-auto h-8 w-8 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <h2 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            Your cart is empty
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Browse mobile accessories matched to your device.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center justify-center rounded-[10px] bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            Browse Accessories
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Items List */}
          <div className="space-y-3 lg:col-span-8">
            {items.map((item) => (
              <div
                key={item.variantId}
                className="flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Link href={`/products/${item.productSlug}`} aria-label={`View ${item.productName}`}>
                    <ProductImage src={item.imageUrl} alt={item.productName} className="h-20 w-20 shrink-0 rounded-[10px] border border-[var(--border-crisp)]" fallbackText="Product" />
                  </Link>
                  <div className="min-w-0">
                  <Link
                    href={`/products/${item.productSlug}`}
                    className="text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    {item.productName}
                  </Link>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {item.variantLabel} • SKU: {item.sku}
                  </p>
                  <p className="tabular-nums mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {STORE_CONFIG.currencySymbol}{" "}
                    {item.priceBdt.toLocaleString("en-BD")}
                  </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)]">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.productName}`}
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity - 1)
                      }
                      className="p-2 text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="tabular-nums min-w-8 text-center text-sm font-medium text-[var(--text-primary)]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.productName}`}
                      disabled={item.quantity >= item.maxStock}
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity + 1)
                      }
                      className="p-2 text-[var(--text-primary)] hover:bg-[var(--bg-surface)] disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${item.productName}`}
                    onClick={() => removeItem(item.variantId)}
                    className="rounded-[10px] border border-[var(--border-crisp)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--status-danger-border)] hover:text-[var(--status-danger-text)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">
                Order Summary
              </h2>

              <div className="mt-4 space-y-2 border-t border-[var(--border-crisp)] pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Subtotal</span>
                  <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                    {STORE_CONFIG.currencySymbol}{" "}
                    {subtotalBdt.toLocaleString("en-BD")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Delivery</span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-5 block w-full rounded-[10px] bg-[var(--accent)] px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Proceed to Guest Checkout
              </Link>
              <Link
                href="/shop"
                className="mt-2.5 block text-center text-xs font-medium text-[var(--accent)] hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

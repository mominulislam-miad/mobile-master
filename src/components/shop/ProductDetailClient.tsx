"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { STORE_CONFIG } from "@/config/store";
import type { ProductWithDetails } from "@/types/store";

interface ProductDetailClientProps {
  product: ProductWithDetails;
  isDemoMode: boolean;
}

export function ProductDetailClient({
  product,
  isDemoMode,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const activeVariants = product.variants.filter((v) => v.active);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    activeVariants[0]?.id ?? ""
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [addedMessage, setAddedMessage] = useState<string | null>(null);

  const selectedVariant =
    activeVariants.find((v) => v.id === selectedVariantId) ??
    activeVariants[0] ??
    null;

  const inStock = (selectedVariant?.stockQuantity ?? 0) > 0;
  const images = product.images;
  const activeImage = images[selectedImageIndex] ?? images[0] ?? null;

  const handleAddToCart = () => {
    if (!inStock || !selectedVariant) return;
    const res = addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      variantLabel: selectedVariant.label,
      sku: selectedVariant.sku,
      priceBdt: selectedVariant.priceBdt,
      maxStock: selectedVariant.stockQuantity,
    });
    if (res.ok) {
      setAddedMessage(res.message ?? "Added to cart.");
      setTimeout(() => setAddedMessage(null), 2500);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Image Gallery */}
      <div className="space-y-3 lg:col-span-6">
        <div className="flex aspect-square items-center justify-center rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-6 text-center">
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {activeImage ? activeImage.altText : product.name}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {product.categoryName} • {product.brand}
            </p>
          </div>
        </div>

        {images.length > 1 && (
          <div className="flex gap-2">
            {images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setSelectedImageIndex(idx)}
                className={
                  idx === selectedImageIndex
                    ? "flex h-16 w-16 items-center justify-center rounded-[10px] border-2 border-[var(--accent)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)]"
                    : "flex h-16 w-16 items-center justify-center rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-secondary)]"
                }
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Info, Compatibility, Variants, Stock, Warranty */}
      <div className="space-y-6 lg:col-span-6">
        {isDemoMode && (
          <div className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
            Sample catalogue data is shown. Please confirm current price and stock with the shop before ordering.
          </div>
        )}

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            {product.categoryName} • {product.brand}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {product.name}
          </h1>

          {/* Price Block */}
          {selectedVariant && (
            <div className="mt-4 flex items-baseline gap-3">
              <span className="tabular-nums text-2xl font-semibold text-[var(--text-primary)]">
                {STORE_CONFIG.currencySymbol}{" "}
                {selectedVariant.priceBdt.toLocaleString("en-BD")}
              </span>
              {selectedVariant.compareAtPriceBdt !== null &&
                selectedVariant.compareAtPriceBdt > selectedVariant.priceBdt && (
                  <span className="tabular-nums text-sm text-[var(--text-secondary)] line-through">
                    {STORE_CONFIG.currencySymbol}{" "}
                    {selectedVariant.compareAtPriceBdt.toLocaleString("en-BD")}
                  </span>
                )}
            </div>
          )}

          {/* Stock State */}
          <p
            className={
              inStock
                ? "mt-2 text-sm font-medium text-[var(--status-success-text)]"
                : "mt-2 text-sm font-medium text-[var(--text-secondary)]"
            }
          >
            {inStock
              ? `In Stock (${selectedVariant?.stockQuantity} available)`
              : "Out of Stock"}
          </p>
        </div>

        {/* Device Compatibility Tags */}
        <div className="border-t border-[var(--border-crisp)] pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Device Compatibility
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {product.compatibilityTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Variant Selector */}
        {activeVariants.length > 0 && (
          <div className="border-t border-[var(--border-crisp)] pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Select Option
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeVariants.map((variant) => {
                const selected = variant.id === selectedVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={
                      selected
                        ? "rounded-[10px] border border-[var(--accent)] bg-[var(--status-info-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--status-info-text)]"
                        : "rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--text-primary)]"
                    }
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
            {selectedVariant && (
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                SKU: {selectedVariant.sku}
              </p>
            )}
          </div>
        )}

        {/* Primary Action */}
        <div className="space-y-2 border-t border-[var(--border-crisp)] pt-4">
          <button
            type="button"
            disabled={!inStock}
            onClick={handleAddToCart}
            className="w-full rounded-[10px] bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {inStock ? "Add to Cart" : "Currently Out of Stock"}
          </button>

          {addedMessage && (
            <div className="flex items-center justify-between text-xs font-medium text-[var(--status-success-text)]">
              <span role="status" className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {addedMessage}
              </span>
              <Link href="/cart" className="text-[var(--accent)] hover:underline">
                View Cart →
              </Link>
            </div>
          )}
        </div>

        {/* Description & Warranty/Delivery Info */}
        <div className="space-y-4 border-t border-[var(--border-crisp)] pt-4">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Description
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {product.description}
            </p>
          </div>

          <div className="grid gap-3 rounded-[14px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Warranty
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {product.warrantyText}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Truck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Delivery & Payment
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Cash on Delivery availability and delivery charges are confirmed at checkout for your destination.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/shop"
            className="inline-block text-xs font-medium text-[var(--accent)] hover:underline"
          >
            ← Back to Accessories Shop
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { STORE_CONFIG } from "@/config/store";
import type { Category, ProductWithDetails } from "@/types/store";

interface AdminProductsClientProps {
  initialProducts: ProductWithDetails[];
  categories: Category[];
}

export function AdminProductsClient({
  initialProducts,
  categories,
}: AdminProductsClientProps) {
  const [products, setProducts] = useState<ProductWithDetails[]>(initialProducts);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [categorySlug, setCategorySlug] = useState(
    categories[0]?.slug ?? "cases"
  );
  const [tagsInput, setTagsInput] = useState("iPhone 15, USB-C");
  const [variantLabel, setVariantLabel] = useState("Standard / Black");
  const [sku, setSku] = useState("");
  const [priceBdt, setPriceBdt] = useState("950");
  const [stockQuantity, setStockQuantity] = useState("10");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleCreateProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const compatibilityTags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          brand,
          categorySlug,
          compatibilityTags,
          variantLabel,
          sku,
          priceBdt: Number(priceBdt),
          stockQuantity: Number(stockQuantity),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error ?? "Failed to create product.");
        return;
      }

      setProducts((prev) => [data.product as ProductWithDetails, ...prev]);
      setName("");
      setBrand("");
      setSku("");
      setFeedback("Product created.");
    } catch {
      setFeedback("Network error.");
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublished(product: ProductWithDetails) {
    const res = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: product.id,
        published: !product.published,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? data.product : p))
      );
    }
  }

  async function handleStockUpdate(
    productId: string,
    variantId: string,
    stockQuantityValue: number
  ) {
    const res = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        variantId,
        stockQuantity: Math.max(0, stockQuantityValue),
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? data.product : p))
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* Create Accessory Form */}
      <form
        onSubmit={handleCreateProduct}
        className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5 sm:p-6"
      >
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          Add New Accessory
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Product Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Brand (e.g. Anker) *"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <select
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            placeholder="Compatibility tags (comma-separated)"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Variant Label *"
            value={variantLabel}
            onChange={(e) => setVariantLabel(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="SKU *"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            required
            placeholder="Price (BDT) *"
            value={priceBdt}
            onChange={(e) => setPriceBdt(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={0}
            required
            placeholder="Stock Qty *"
            value={stockQuantity}
            onChange={(e) => setStockQuantity(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-[10px] bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Create Accessory"}
          </button>
          {feedback && (
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {feedback}
            </span>
          )}
        </div>
      </form>

      {/* Product List */}
      <div className="space-y-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {product.name}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {product.categoryName} • {product.brand} • Fits:{" "}
                  {product.compatibilityTags.join(", ")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleTogglePublished(product)}
                className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
              >
                {product.published ? "Published (Archive)" : "Archived (Publish)"}
              </button>
            </div>

            <div className="mt-4 divide-y divide-[var(--border-crisp)] border-t border-[var(--border-crisp)]">
              {product.variants.map((variant) => (
                <div
                  key={variant.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-medium text-[var(--text-primary)]">
                      {variant.label}
                    </span>{" "}
                    <span className="text-[var(--text-secondary)]">
                      ({variant.sku})
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                      {STORE_CONFIG.currencySymbol}{" "}
                      {variant.priceBdt.toLocaleString("en-BD")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[var(--text-secondary)]">
                        Stock:
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleStockUpdate(
                            product.id,
                            variant.id,
                            variant.stockQuantity - 1
                          )
                        }
                        className="rounded border border-[var(--border-crisp)] px-2 py-0.5"
                      >
                        -
                      </button>
                      <span className="tabular-nums min-w-6 text-center font-semibold">
                        {variant.stockQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleStockUpdate(
                            product.id,
                            variant.id,
                            variant.stockQuantity + 1
                          )
                        }
                        className="rounded border border-[var(--border-crisp)] px-2 py-0.5"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

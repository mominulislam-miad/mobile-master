"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw, Search } from "lucide-react";
import { STORE_CONFIG } from "@/config/store";
import type { Category, ProductWithDetails } from "@/types/store";
import { ProductImage } from "@/components/ui/ProductImage";

interface ShopCatalogClientProps {
  categories: Category[];
  products: ProductWithDetails[];
  compatibilityTags: string[];
  isDemoMode: boolean;
}

type SortOption = "recommended" | "price-asc" | "price-desc" | "name-asc";

function getLowestActivePrice(product: ProductWithDetails): number {
  const activeVariants = product.variants.filter((v) => v.active);
  if (activeVariants.length === 0) return 0;
  return Math.min(...activeVariants.map((v) => v.priceBdt));
}

function getTotalStock(product: ProductWithDetails): number {
  return product.variants
    .filter((v) => v.active)
    .reduce((sum, v) => sum + v.stockQuantity, 0);
}

export function ShopCatalogClient({
  categories,
  products,
  compatibilityTags,
  isDemoMode,
}: ShopCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (
        selectedCategory !== "all" &&
        product.categorySlug !== selectedCategory
      ) {
        return false;
      }

      if (
        selectedTag !== "all" &&
        !product.compatibilityTags.includes(selectedTag)
      ) {
        return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.brand,
          product.categoryName,
          ...product.compatibilityTags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => getLowestActivePrice(a) - getLowestActivePrice(b));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => getLowestActivePrice(b) - getLowestActivePrice(a));
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return sorted;
  }, [products, searchQuery, selectedCategory, selectedTag, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedTag !== "all" ||
    sortBy !== "recommended";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedTag("all");
    setSortBy("recommended");
  };

  return (
    <div className="space-y-6">
      {isDemoMode && (
        <div className="rounded-[12px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">
            Sample Catalog:
          </span>{" "}
          This is starter catalogue data. Confirm current stock and price with the shop before ordering.
        </div>
      )}

      {/* Search, Compatibility, and Sort Controls */}
      <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chargers, cases, iPhone 15, USB-C..."
              aria-label="Search accessories"
              className="w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] py-2.5 pl-10 pr-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              aria-label="Filter by device compatibility"
              className="w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            >
              <option value="all">All Device Compatibility</option>
              {compatibilityTags.map((tag) => (
                <option key={tag} value={tag}>
                  Fits: {tag}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-crisp)] pt-4">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={
              selectedCategory === "all"
                ? "rounded-full border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-medium text-white"
                : "rounded-full border border-[var(--border-crisp)] bg-[var(--bg-page)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            }
          >
            All Categories
          </button>
          {categories.map((category) => {
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                className={
                  active
                    ? "rounded-full border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-medium text-white"
                    : "rounded-full border border-[var(--border-crisp)] bg-[var(--bg-page)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                }
              >
                {category.name}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-medium text-[var(--text-secondary)]">
        Showing {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "accessory" : "accessories"}
      </p>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="text-base font-semibold text-[var(--text-primary)]">
            No matching accessories found
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try clearing your search or selecting a different compatibility tag.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const lowestPrice = getLowestActivePrice(product);
            const totalStock = getTotalStock(product);
            const inStock = totalStock > 0;

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-[16px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--text-secondary)]"
              >
                <div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="block aspect-[4/3] overflow-hidden rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-page)]"
                  >
                    <ProductImage src={product.images[0]?.imageUrl??product.images[0]?.storagePath} alt={product.images[0]?.altText||product.name} className="h-full w-full" fallbackText="Product image" />
                  </Link>

                  <Link href={`/products/${product.slug}`} className="block">
                    <h2 className="mt-3.5 text-base font-semibold leading-snug text-[var(--text-primary)] hover:text-[var(--accent)]">
                      {product.name}
                    </h2>
                  </Link>

                  <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    Fits: {product.compatibilityTags.slice(0, 3).join(", ")}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-crisp)] pt-3">
                  <div>
                    <p className="tabular-nums text-base font-semibold text-[var(--text-primary)]">
                      {STORE_CONFIG.currencySymbol}{" "}
                      {lowestPrice.toLocaleString("en-BD")}
                    </p>
                    <p
                      className={
                        inStock
                          ? "text-xs font-medium text-[var(--status-success-text)]"
                          : "text-xs font-medium text-[var(--text-secondary)]"
                      }
                    >
                      {inStock ? "In Stock" : "Out of Stock"}
                    </p>
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    className="rounded-[10px] border border-[var(--border-crisp)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

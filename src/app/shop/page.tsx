import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import { STORE_CONFIG } from "@/config/store";
import {
  getAllCompatibilityTags,
  getCategories,
  getPublishedProducts,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: `Mobile Accessories Shop | ${STORE_CONFIG.name}`,
  description:
    "Browse tested mobile accessories in Bangladesh with device compatibility tags and Cash on Delivery (COD).",
  openGraph: {
    title: `Mobile Accessories Shop | ${STORE_CONFIG.name}`,
    description:
      "Cases, chargers, cables, power banks, audio, and screen protectors with device compatibility tags in BDT (৳).",
    type: "website",
  },
};

export default async function ShopPage() {
  const [{ categories }, { products, isDemoMode }] = await Promise.all([
    getCategories(),
    getPublishedProducts(),
  ]);

  const compatibilityTags = getAllCompatibilityTags(products);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Accessories Store • Currency: {STORE_CONFIG.currency} ({STORE_CONFIG.currencySymbol})
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Mobile Accessories
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          Filter by category or device compatibility to find chargers, cases, cables, power banks, audio, and screen protectors.
        </p>
      </div>

      <ShopCatalogClient
        categories={categories}
        products={products}
        compatibilityTags={compatibilityTags}
        isDemoMode={isDemoMode}
      />
    </div>
  );
}

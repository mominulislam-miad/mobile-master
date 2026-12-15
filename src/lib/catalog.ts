import { getDemoRepairServices, getDemoServerStore } from "@/lib/server-store";
import type {
  Category,
  ProductWithDetails,
  RepairService,
} from "@/types/store";

export function formatBdt(amount: number): string {
  return `৳ ${amount.toLocaleString("en-BD")}`;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/**
 * Returns active accessory categories.
 */
export async function getCategories(): Promise<{
  categories: Category[];
  isDemoMode: boolean;
}> {
  const store = getDemoServerStore();
  return {
    categories: store.categories
      .filter((c) => c.active)
      .sort((a, b) => a.sortOrder - b.sortOrder),
    isDemoMode: !isSupabaseConfigured(),
  };
}

/**
 * Returns published products with active variants and images.
 */
export async function getPublishedProducts(): Promise<{
  products: ProductWithDetails[];
  isDemoMode: boolean;
}> {
  const store = getDemoServerStore();
  return {
    products: store.products.filter((p) => p.published),
    isDemoMode: !isSupabaseConfigured(),
  };
}

/**
 * Returns a single published product by slug, or null if not found.
 */
export async function getProductBySlug(slug: string): Promise<{
  product: ProductWithDetails | null;
  isDemoMode: boolean;
}> {
  const store = getDemoServerStore();
  const product =
    store.products.find((p) => p.published && p.slug === slug) ?? null;
  return {
    product,
    isDemoMode: !isSupabaseConfigured(),
  };
}

/**
 * Extracts unique device compatibility tags across all published products.
 */
export function getAllCompatibilityTags(products: ProductWithDetails[]): string[] {
  const tagSet = new Set<string>();
  for (const product of products) {
    for (const tag of product.compatibilityTags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

/**
 * Returns active repair services for the Brand -> Model -> Issue estimator.
 */
export async function getRepairServices(): Promise<{
  services: RepairService[];
  isDemoMode: boolean;
}> {
  return {
    services: getDemoRepairServices(),
    isDemoMode: !isSupabaseConfigured(),
  };
}

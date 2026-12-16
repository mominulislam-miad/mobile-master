import { getDemoRepairServices, getDemoServerStore } from "@/lib/server-store";
import type {
  Category,
  ProductWithDetails,
  RepairService,
} from "@/types/store";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";

type ProductCategoryRow = { id: string; name: string; slug: string };
type ProductVariantRow = { id:string; product_id:string; label:string; color:string|null; compatibility_tags:string[]; sku:string; price_bdt:number; compare_at_price_bdt:number|null; stock_quantity:number; active:boolean };
type ProductImageRow = { id:string; product_id:string; variant_id:string|null; storage_path:string; image_url:string|null; alt_text:string; sort_order:number };
type ProductRow = { id:string; category_id:string; categories:ProductCategoryRow|ProductCategoryRow[]|null; name:string; slug:string; brand:string; description:string|null; compatibility_tags:string[]; warranty_text:string|null; published:boolean; featured:boolean; product_variants:ProductVariantRow[]; product_images:ProductImageRow[] };
function mapProduct(p: ProductRow): ProductWithDetails {
  const c=Array.isArray(p.categories)?p.categories[0]:p.categories;
  return {id:p.id,categoryId:p.category_id,categorySlug:c?.slug??"",categoryName:c?.name??"",name:p.name,slug:p.slug,brand:p.brand,description:p.description??"",compatibilityTags:p.compatibility_tags??[],warrantyText:p.warranty_text??"",published:p.published,featured:p.featured,variants:(p.product_variants??[]).filter((v)=>v.active).map((v)=>({id:v.id,productId:v.product_id,label:v.label,color:v.color,compatibilityTags:v.compatibility_tags??[],sku:v.sku,priceBdt:v.price_bdt,compareAtPriceBdt:v.compare_at_price_bdt,stockQuantity:v.stock_quantity,active:v.active})),images:(p.product_images??[]).map((i)=>({id:i.id,productId:i.product_id,variantId:i.variant_id,storagePath:i.storage_path,imageUrl:i.image_url??(i.storage_path.startsWith("https://")?i.storage_path:null),altText:i.alt_text,sortOrder:i.sort_order}))};
}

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
  if (isSupabaseConfigured()) {
    const db=await createSupabaseServerClient();
    const {data,error}=await db.from("categories").select("id,name,slug,description,sort_order,active").eq("active",true).order("sort_order");
    if(error)throw new Error(`Could not load categories: ${error.message}`);
    return {categories:(data??[]).map(c=>({id:c.id,name:c.name,slug:c.slug,description:c.description,sortOrder:c.sort_order,active:c.active})),isDemoMode:false};
  }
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
  if (isSupabaseConfigured()) {
    const db=await createSupabaseServerClient();
    const {data,error}=await db.from("products").select("*,categories(id,name,slug),product_variants(*),product_images(*)").eq("published",true).eq("product_variants.active",true).order("created_at",{ascending:false});
    if(error)throw new Error(`Could not load products: ${error.message}`);
    return {products:(data??[]).map(mapProduct),isDemoMode:false};
  }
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
  if (isSupabaseConfigured()) {
    const db=await createSupabaseServerClient();
    const {data,error}=await db.from("products").select("*,categories(id,name,slug),product_variants(*),product_images(*)").eq("published",true).eq("slug",slug).eq("product_variants.active",true).maybeSingle();
    if(error)throw new Error(`Could not load product: ${error.message}`);
    return {product:data?mapProduct(data):null,isDemoMode:false};
  }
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
  error: string | null;
}> {
  if (!isSupabaseConfigured()) {
    if (process.env.NODE_ENV === "production") {
      const message="Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.";
      console.error("[repair] Repair services unavailable:",message);
      return {services:[],isDemoMode:false,error:message};
    }
    return { services: getDemoRepairServices(), isDemoMode: true, error:null };
  }
  try {
    const db = createSupabaseAdminClient();
    const { data, error } = await db.from("repair_services").select("*").eq("active", true).order("device_brand").order("device_model");
    if (error) throw error;
    return { services: (data ?? []).map((s) => ({ id:s.id, deviceBrand:s.device_brand, deviceModel:s.device_model, issueType:s.issue_type, estimatedPriceBdt:s.estimated_price_bdt, isQuoteAfterDiagnosis:s.is_quote_after_diagnosis, turnaroundTime:s.turnaround_time, warrantyDays:s.warranty_days, active:s.active })), isDemoMode:false, error:null };
  } catch(error) {
    const message=getSupabaseErrorMessage(error);
    console.error("[repair] Failed to load repair services:",message);
    return {services:[],isDemoMode:false,error:message};
  }
}

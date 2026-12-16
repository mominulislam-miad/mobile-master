import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminProductsClient } from "@/components/admin/AdminProductsClient";
import { requireAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Category, ProductWithDetails } from "@/types/store";
import { DataLoadError } from "@/components/ui/DataLoadError";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";

type DbProduct={id:string;category_id:string;categories:{id:string;name:string;slug:string}|{id:string;name:string;slug:string}[]|null;name:string;slug:string;brand:string;description:string|null;compatibility_tags:string[];warranty_text:string|null;published:boolean;featured:boolean;product_variants:{id:string;product_id:string;label:string;color:string|null;compatibility_tags:string[];sku:string;price_bdt:number;compare_at_price_bdt:number|null;stock_quantity:number;active:boolean}[];product_images:{id:string;product_id:string;variant_id:string|null;storage_path:string;image_url:string|null;alt_text:string;sort_order:number}[]};

export default async function AdminProductsPage() {
  const session = await requireAdminSession();
  let products:ProductWithDetails[]=[],categoryList:Category[]=[],errorMessage:string|null=null;
  try {
    const db = createSupabaseAdminClient();
    const [{data: categories,error:categoryError},{data: rows,error:productError}] = await Promise.all([
      db.from("categories").select("id,name,slug,description,sort_order,active").order("sort_order"),
      db.from("products").select("*,categories(id,name,slug),product_variants(*),product_images(*)").order("created_at",{ascending:false}),
    ]);
    if(categoryError) throw categoryError;
    if(productError) throw productError;
    products=((rows??[]) as unknown as DbProduct[]).map(p=>{const c=Array.isArray(p.categories)?p.categories[0]:p.categories;return {id:p.id,categoryId:p.category_id,categorySlug:c?.slug??"",categoryName:c?.name??"",name:p.name,slug:p.slug,brand:p.brand,description:p.description??"",compatibilityTags:p.compatibility_tags??[],warrantyText:p.warranty_text??"",published:p.published,featured:p.featured,variants:(p.product_variants??[]).map(v=>({id:v.id,productId:v.product_id,label:v.label,color:v.color,compatibilityTags:v.compatibility_tags,sku:v.sku,priceBdt:v.price_bdt,compareAtPriceBdt:v.compare_at_price_bdt,stockQuantity:v.stock_quantity,active:v.active})),images:(p.product_images??[]).map(i=>({id:i.id,productId:i.product_id,variantId:i.variant_id,storagePath:i.storage_path,imageUrl:i.image_url??(i.storage_path.startsWith("https://")?i.storage_path:null),altText:i.alt_text,sortOrder:i.sort_order}))} satisfies ProductWithDetails;});
    categoryList=(categories??[]).map(c=>({id:c.id,name:c.name,slug:c.slug,description:c.description,sortOrder:c.sort_order,active:c.active}));
  } catch(error) {
    errorMessage=getSupabaseErrorMessage(error);
    console.error("[admin/products] Failed to load data:",errorMessage);
  }
  if(!categoryList.length&&!errorMessage)errorMessage="No categories are configured. Run supabase/seed_mobile_master.sql or add an active category before creating products.";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminHeader email={session.email} />
      {errorMessage&&<DataLoadError message={errorMessage} />}
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        Manage Accessories & Stock
      </h1>
      <AdminProductsClient
        initialProducts={products}
        categories={categoryList}
      />
    </div>
  );
}

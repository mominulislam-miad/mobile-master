import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseErrorMessage } from "@/lib/supabase/error-message";

const productSchema = z.object({
  name: z.string().trim().min(2).max(120), brand: z.string().trim().min(1).max(60),
  categorySlug: z.string().trim().min(1), description: z.string().trim().max(500).default(""),
  compatibilityTags: z.array(z.string().trim().min(1)).default([]), warrantyText: z.string().trim().max(120).default(""),
  variantLabel: z.string().trim().min(1).max(80), sku: z.string().trim().min(2).max(40),
  priceBdt: z.number().int().min(0).max(2147483647), stockQuantity: z.number().int().min(0).max(2147483647),
  imageUrl: z.string().trim().url().refine((value)=>value.startsWith("https://"),"Image URL must use HTTPS.").or(z.literal("")).default(""), published: z.boolean().default(true),
});
const patchSchema = z.object({
  productId: z.string().uuid(), name: z.string().trim().min(2).max(120).optional(),
  brand: z.string().trim().min(1).max(60).optional(), categorySlug: z.string().trim().min(1).optional(),
  description: z.string().trim().max(500).optional(), compatibilityTags: z.array(z.string().trim().min(1)).optional(),
  imageUrl: z.string().trim().url().refine((value)=>value.startsWith("https://"),"Image URL must use HTTPS.").or(z.literal("")).optional(), published: z.boolean().optional(),
  variantId: z.string().uuid().optional(), variantLabel: z.string().trim().min(1).max(80).optional(),
  sku: z.string().trim().min(2).max(40).optional(), priceBdt: z.number().int().min(0).max(2147483647).optional(), stockQuantity: z.number().int().min(0).max(2147483647).optional(),
});
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const dbError = getSupabaseErrorMessage;
function refresh() { ["/", "/shop", "/admin/products"].forEach((p) => revalidatePath(p)); revalidatePath("/products/[slug]", "page"); }

export async function GET() {
  if (!await getAdminSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const db = createSupabaseAdminClient();
    const [{ data: categories, error: ce }, { data: rows, error: pe }] = await Promise.all([
      db.from("categories").select("id,name,slug,description,sort_order,active").order("sort_order"),
      db.from("products").select("*,categories(id,name,slug),product_variants(*),product_images(*)").order("created_at", { ascending: false }),
    ]);
    if (ce) throw ce; if (pe) throw pe;
    const products = (rows ?? []).map((p) => {
      const cat = Array.isArray(p.categories) ? p.categories[0] : p.categories;
      return { id:p.id, categoryId:p.category_id, categorySlug:cat?.slug ?? "", categoryName:cat?.name ?? "", name:p.name, slug:p.slug, brand:p.brand, description:p.description ?? "", compatibilityTags:p.compatibility_tags ?? [], warrantyText:p.warranty_text ?? "", published:p.published, featured:p.featured, variants:(p.product_variants ?? []).map((v: Record<string, unknown>)=>({id:v.id,productId:v.product_id,label:v.label,color:v.color,compatibilityTags:v.compatibility_tags,sku:v.sku,priceBdt:v.price_bdt,compareAtPriceBdt:v.compare_at_price_bdt,stockQuantity:v.stock_quantity,active:v.active})), images:(p.product_images ?? []).map((i: Record<string, unknown>)=>({id:i.id,productId:i.product_id,variantId:i.variant_id,storagePath:i.storage_path,imageUrl:i.image_url??(typeof i.storage_path==="string"&&i.storage_path.startsWith("https://")?i.storage_path:null),altText:i.alt_text,sortOrder:i.sort_order}))};
    });
    return NextResponse.json({ products, categories: (categories ?? []).map(c=>({id:c.id,name:c.name,slug:c.slug,description:c.description,sortOrder:c.sort_order,active:c.active})) });
  } catch (e) { return NextResponse.json({ error: dbError(e) }, { status: 500 }); }
}

export async function POST(request: Request) {
  if (!await getAdminSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const parsed = productSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid product data" }, { status: 400 });
    const d = parsed.data, db = createSupabaseAdminClient();
    const { data: cat, error: ce } = await db.from("categories").select("id").eq("slug", d.categorySlug).maybeSingle();
    if (ce) throw ce;
    if (!cat) return NextResponse.json({error:"Selected category is no longer available. Reload categories and try again."},{status:400});
    const baseSlug = slugify(d.name) || "product";
    const {data:slugMatch,error:slugError}=await db.from("products").select("id").eq("slug",baseSlug).maybeSingle();
    if(slugError)throw slugError;
    const slug=slugMatch?`${baseSlug}-${randomUUID().slice(0,8)}`:baseSlug;
    const { data: product, error: pe } = await db.from("products").insert({ category_id:cat.id,name:d.name,slug,brand:d.brand,description:d.description,compatibility_tags:d.compatibilityTags,warranty_text:d.warrantyText,published:d.published,featured:false }).select("id").single();
    if (pe) throw pe;
    const { data: variant, error: ve } = await db.from("product_variants").insert({product_id:product.id,label:d.variantLabel,compatibility_tags:d.compatibilityTags,sku:d.sku.toUpperCase(),price_bdt:d.priceBdt,stock_quantity:d.stockQuantity,active:true}).select("id").single();
    if (ve) { await db.from("products").delete().eq("id",product.id); throw ve; }
    if (d.imageUrl) { const { error: ie } = await db.from("product_images").insert({product_id:product.id,variant_id:variant.id,storage_path:d.imageUrl,image_url:d.imageUrl,alt_text:d.name,sort_order:0}); if (ie) { await db.from("products").delete().eq("id",product.id); throw ie; } }
    refresh();
    const response = await fetch(new URL("/api/admin/products", request.url), { headers:{cookie:request.headers.get("cookie") ?? ""}, cache:"no-store" });
    const result = await response.json();
    return NextResponse.json({ product: result.products?.find((p: {id:string})=>p.id===product.id) }, { status:201 });
  } catch (e) { return NextResponse.json({ error: dbError(e) }, { status: 500 }); }
}

export async function PATCH(request: Request) {
  if (!await getAdminSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const parsed = patchSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid update" }, { status:400 });
    const d=parsed.data, db=createSupabaseAdminClient();
    const productUpdate: Record<string, unknown> = {};
    if (d.name !== undefined) {
      productUpdate.name=d.name;
      const baseSlug=slugify(d.name)||"product";
      const {data:match,error}=await db.from("products").select("id").eq("slug",baseSlug).neq("id",d.productId).maybeSingle();
      if(error)throw error;
      productUpdate.slug=match?`${baseSlug}-${randomUUID().slice(0,8)}`:baseSlug;
    }
    if (d.brand !== undefined) productUpdate.brand=d.brand;
    if (d.description !== undefined) productUpdate.description=d.description;
    if (d.compatibilityTags !== undefined) productUpdate.compatibility_tags=d.compatibilityTags;
    if (d.published !== undefined) productUpdate.published=d.published;
    if (d.categorySlug !== undefined) { const {data:c,error}=await db.from("categories").select("id").eq("slug",d.categorySlug).maybeSingle(); if(error) throw error; if(!c)return NextResponse.json({error:"Selected category does not exist. Reload categories and try again."},{status:400}); productUpdate.category_id=c.id; }
    if(Object.keys(productUpdate).length){const {error}=await db.from("products").update(productUpdate).eq("id",d.productId);if(error)throw error;}
    if(d.variantId){const update:Record<string,unknown>={};if(d.variantLabel!==undefined)update.label=d.variantLabel;if(d.sku!==undefined)update.sku=d.sku.toUpperCase();if(d.priceBdt!==undefined)update.price_bdt=d.priceBdt;if(d.stockQuantity!==undefined)update.stock_quantity=d.stockQuantity;if(d.compatibilityTags!==undefined)update.compatibility_tags=d.compatibilityTags;if(Object.keys(update).length){const {error}=await db.from("product_variants").update(update).eq("id",d.variantId).eq("product_id",d.productId);if(error)throw error;}}
    if(d.imageUrl!==undefined){
      const {data:existingImages,error:imageQueryError}=await db.from("product_images").select("id,image_url,storage_path").eq("product_id",d.productId);
      if(imageQueryError)throw imageQueryError;
      const managedImages=(existingImages??[]).filter(image=>Boolean(image.image_url)||(typeof image.storage_path==="string"&&image.storage_path.startsWith("https://")));
      if(d.imageUrl){
        const [primary,...duplicates]=managedImages;
        if(primary){const {error:imageUpdateError}=await db.from("product_images").update({storage_path:d.imageUrl,image_url:d.imageUrl,alt_text:d.name??"Product"}).eq("id",primary.id);if(imageUpdateError)throw imageUpdateError;}
        else {const {error:imageInsertError}=await db.from("product_images").insert({product_id:d.productId,storage_path:d.imageUrl,image_url:d.imageUrl,alt_text:d.name??"Product",sort_order:0});if(imageInsertError)throw imageInsertError;}
        if(duplicates.length){const {error:duplicateDeleteError}=await db.from("product_images").delete().in("id",duplicates.map(image=>image.id));if(duplicateDeleteError)throw duplicateDeleteError;}
      }else if(managedImages.length){const {error:imageDeleteError}=await db.from("product_images").delete().in("id",managedImages.map(image=>image.id));if(imageDeleteError)throw imageDeleteError;}
    }
    refresh(); return NextResponse.json({ success:true });
  } catch(e){return NextResponse.json({error:dbError(e)},{status:500});}
}

export async function DELETE(request: Request) {
  if (!await getAdminSession()) return NextResponse.json({ error:"Unauthorized" },{status:401});
  try {
    const id=new URL(request.url).searchParams.get("id"); if(!id || !z.string().uuid().safeParse(id).success)return NextResponse.json({error:"Valid product id is required"},{status:400});
    const db=createSupabaseAdminClient();
    const {data:variants,error:ve}=await db.from("product_variants").select("id").eq("product_id",id);if(ve)throw ve;
    const ids=(variants??[]).map(v=>v.id);
    if(ids.length){const {data:refs,error:re}=await db.from("order_items").select("id").in("variant_id",ids).limit(1);if(re)throw re;
      if(refs?.length){const {error}=await db.from("products").update({published:false}).eq("id",id);if(error)throw error;refresh();return NextResponse.json({archived:true,message:"This product has existing orders, so it was archived instead of deleted."});}}
    const {error}=await db.from("products").delete().eq("id",id);if(error)throw error;refresh();return NextResponse.json({deleted:true});
  }catch(e){return NextResponse.json({error:dbError(e)},{status:500});}
}

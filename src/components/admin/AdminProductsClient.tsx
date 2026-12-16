"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { STORE_CONFIG } from "@/config/store";
import type { Category, ProductWithDetails } from "@/types/store";
import { ProductImage } from "@/components/ui/ProductImage";

interface AdminProductsClientProps {
  initialProducts: ProductWithDetails[];
  categories: Category[];
}

export function AdminProductsClient({
  initialProducts,
  categories,
}: AdminProductsClientProps) {
  const router = useRouter();
  const [products, setProducts] = useState<ProductWithDetails[]>(initialProducts);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [description,setDescription]=useState("");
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
  const [imageUrl, setImageUrl] = useState("");
  const [published, setPublished] = useState(true);
  const [editing, setEditing] = useState<ProductWithDetails | null>(null);
  const [editingImageUrl,setEditingImageUrl]=useState("");

  async function handleCreateProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const parsedPrice=Number(priceBdt);
      const parsedStock=Number(stockQuantity);
      if(!Number.isSafeInteger(parsedPrice)||parsedPrice<0||parsedPrice>2147483647||!Number.isSafeInteger(parsedStock)||parsedStock<0||parsedStock>2147483647){
        setFeedback("Price and stock must be whole numbers between 0 and 2,147,483,647.");
        return;
      }
      if(!categories.some(category=>category.slug===categorySlug)){
        setFeedback("No valid category is selected. Add or reload a category before creating this product.");
        return;
      }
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
          description,
          categorySlug,
          compatibilityTags,
          imageUrl,
          published,
          variantLabel,
          sku,
          priceBdt: parsedPrice,
          stockQuantity: parsedStock,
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
      setDescription("");
      setSku("");
      setImageUrl("");
      setFeedback("Product created.");
      router.refresh();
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
    const data = await res.json();
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? data.product : p))
      );
      router.refresh();
    } else setFeedback(data.error ?? "Could not update product.");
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
    const data = await res.json();
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? data.product : p))
      );
      router.refresh();
    } else setFeedback(data.error ?? "Could not update stock.");
  }

  async function saveEdit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!editing) return;
    const form=new FormData(e.currentTarget);
    const priceRaw=form.get("priceBdt");
    const stockRaw=form.get("stockQuantity");
    const parsedPrice=priceRaw===null?undefined:Number(priceRaw);
    const parsedStock=stockRaw===null?undefined:Number(stockRaw);
    if((parsedPrice!==undefined&&(!Number.isSafeInteger(parsedPrice)||parsedPrice<0||parsedPrice>2147483647))||(parsedStock!==undefined&&(!Number.isSafeInteger(parsedStock)||parsedStock<0||parsedStock>2147483647))){setFeedback("Price and stock must be whole numbers between 0 and 2,147,483,647.");return;}
    const firstVariant=editing.variants[0];
    const payload={productId:editing.id,name:String(form.get("name")),brand:String(form.get("brand")),categorySlug:String(form.get("categorySlug")),description:String(form.get("description")),compatibilityTags:String(form.get("tags")).split(",").map(x=>x.trim()).filter(Boolean),imageUrl:String(form.get("imageUrl")),published:form.get("published")==="on",...(firstVariant?{variantId:firstVariant.id,variantLabel:String(form.get("variantLabel")??firstVariant.label),sku:String(form.get("sku")??firstVariant.sku),...(parsedPrice!==undefined?{priceBdt:parsedPrice}:{}),...(parsedStock!==undefined?{stockQuantity:parsedStock}:{})}:{})};
    const res=await fetch("/api/admin/products",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await res.json();
    if(!res.ok){setFeedback(data.error??"Could not save product.");return;}
    setProducts(prev=>prev.map(p=>p.id===editing.id?{...p,name:payload.name,brand:payload.brand,description:payload.description,compatibilityTags:payload.compatibilityTags,published:payload.published,categorySlug:payload.categorySlug,images:payload.imageUrl?[{id:p.images[0]?.id??`product-image-${p.id}`,productId:p.id,variantId:null,storagePath:payload.imageUrl,imageUrl:payload.imageUrl,altText:payload.name,sortOrder:0}]:[],variants:p.variants.map((v,i)=>i? v:{...v,...(firstVariant?{label:payload.variantLabel,sku:payload.sku,priceBdt:payload.priceBdt,stockQuantity:payload.stockQuantity}:{})})}:p));setEditing(null);setFeedback("Product updated.");router.refresh();
  }
  async function deleteProduct(product:ProductWithDetails){
    const res=await fetch(`/api/admin/products?id=${encodeURIComponent(product.id)}`,{method:"DELETE"});const data=await res.json();if(!res.ok){setFeedback(data.error??"Could not delete product.");return;}setProducts(prev=>data.archived?prev.map(p=>p.id===product.id?{...p,published:false}:p):prev.filter(p=>p.id!==product.id));setFeedback(data.message??"Product deleted.");router.refresh();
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
        {categories.length===0&&<p role="alert" className="mt-2 text-sm text-[var(--status-danger-text)]">No categories are available. Add or seed a category before creating products.</p>}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Product Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <textarea
            placeholder="Product description (optional)"
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            maxLength={500}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <div className="space-y-2">
            <label htmlFor="new-product-image-url" className="block text-xs font-medium">Image URL (optional)</label>
            <input id="new-product-image-url" type="url" placeholder="https://..." value={imageUrl} onChange={e=>setImageUrl(e.target.value)} className="w-full rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm" />
            {imageUrl.trim()&&<ProductImage key={imageUrl} src={imageUrl.trim()} alt={name||"New product image preview"} className="h-24 w-24 rounded-[10px] border border-[var(--border-crisp)]" fallbackText="Preview unavailable. Use a working HTTPS image URL." />}
          </div>
          <input
            type="text"
            required
            placeholder="Brand (e.g. Anker) *"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-2 text-sm"
          />
          <select
            required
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
        <label className="mt-3 inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={published} onChange={e=>setPublished(e.target.checked)} /> Published</label>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving||categories.length===0}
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
          <Fragment key={product.id}>
          <div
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
              <button type="button" onClick={()=>{setEditing(product);setEditingImageUrl(product.images[0]?.imageUrl??(product.images[0]?.storagePath.startsWith("https://")?product.images[0].storagePath:""));}} className="rounded-[10px] border border-[var(--border-crisp)] px-3 py-1.5 text-xs">Edit</button>
              <button type="button" onClick={()=>void deleteProduct(product)} className="rounded-[10px] border border-[var(--status-danger-border)] px-3 py-1.5 text-xs text-[var(--status-danger-text)]">Delete</button>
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
          {editing?.id===product.id && <form onSubmit={saveEdit} className="mt-4 grid gap-3 rounded-xl bg-[var(--bg-page)] p-4 sm:grid-cols-2 lg:grid-cols-4">
            <input name="name" required defaultValue={product.name} aria-label="Product title" className="rounded-lg border px-3 py-2 text-sm" />
            <input name="brand" required defaultValue={product.brand} aria-label="Brand" className="rounded-lg border px-3 py-2 text-sm" />
            <select name="categorySlug" defaultValue={product.categorySlug} aria-label="Category" className="rounded-lg border px-3 py-2 text-sm">{categories.map(c=><option key={c.id} value={c.slug}>{c.name}</option>)}</select>
            <input name="tags" defaultValue={product.compatibilityTags.join(", ")} aria-label="Compatibility" className="rounded-lg border px-3 py-2 text-sm" />
            <textarea name="description" defaultValue={product.description} aria-label="Description" className="rounded-lg border px-3 py-2 text-sm" />
            <div className="space-y-2">
              <label htmlFor={`edit-product-image-${product.id}`} className="block text-xs font-medium">Image URL (optional)</label>
              <input id={`edit-product-image-${product.id}`} name="imageUrl" type="url" value={editingImageUrl} onChange={e=>setEditingImageUrl(e.target.value)} aria-label="Image URL" placeholder="https://..." className="w-full rounded-lg border px-3 py-2 text-sm" />
              {(editing?.id===product.id)&&editingImageUrl.trim()&&<ProductImage key={editingImageUrl} src={editingImageUrl.trim()} alt={`${product.name} image preview`} className="h-24 w-24 rounded-[10px] border border-[var(--border-crisp)]" fallbackText="Preview unavailable. Use a working HTTPS image URL." />}
            </div>
            {product.variants[0] && <><input name="variantLabel" defaultValue={product.variants[0].label} aria-label="Variant" className="rounded-lg border px-3 py-2 text-sm" /><input name="sku" defaultValue={product.variants[0].sku} aria-label="SKU" className="rounded-lg border px-3 py-2 text-sm" /><input name="priceBdt" required type="number" min="0" max="2147483647" defaultValue={product.variants[0].priceBdt} aria-label="Price BDT" className="rounded-lg border px-3 py-2 text-sm" /><input name="stockQuantity" required type="number" min="0" max="2147483647" defaultValue={product.variants[0].stockQuantity} aria-label="Stock" className="rounded-lg border px-3 py-2 text-sm" /></>}
            <label className="inline-flex items-center gap-2 text-sm"><input name="published" type="checkbox" defaultChecked={product.published} /> Published</label>
            <div className="flex gap-2"><button className="rounded-lg bg-[var(--accent)] px-3 py-2 text-xs text-white">Save</button><button type="button" onClick={()=>setEditing(null)} className="rounded-lg border px-3 py-2 text-xs">Cancel</button></div>
          </form>}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

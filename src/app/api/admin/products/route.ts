import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { getDemoServerStore } from "@/lib/server-store";

const createProductSchema = z.object({
  name: z.string().trim().min(2).max(120),
  brand: z.string().trim().min(1).max(60),
  categorySlug: z.string().trim().min(1),
  description: z.string().trim().max(500).default(""),
  compatibilityTags: z.array(z.string().trim().min(1)).min(1),
  warrantyText: z.string().trim().max(120).default("Warranty terms to be confirmed with the shop"),
  variantLabel: z.string().trim().min(1).max(80),
  sku: z.string().trim().min(2).max(40),
  priceBdt: z.number().int().min(0),
  stockQuantity: z.number().int().min(0),
});

const patchProductSchema = z.object({
  productId: z.string().min(1),
  published: z.boolean().optional(),
  compatibilityTags: z.array(z.string().trim().min(1)).optional(),
  variantId: z.string().optional(),
  priceBdt: z.number().int().min(0).optional(),
  stockQuantity: z.number().int().min(0).optional(),
});

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = getDemoServerStore();
  return NextResponse.json({
    products: store.products,
    categories: store.categories,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await request.json();
    const parsed = createProductSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid product data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const store = getDemoServerStore();
    const category = store.categories.find((c) => c.slug === data.categorySlug);
    if (!category) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }

    const productId = `prod-${Date.now()}`;
    const baseSlug = toSlug(data.name) || productId;
    const slug = store.products.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const newProduct = {
      id: productId,
      categoryId: category.id,
      categorySlug: category.slug,
      categoryName: category.name,
      name: data.name,
      slug,
      brand: data.brand,
      description: data.description,
      compatibilityTags: data.compatibilityTags,
      warrantyText: data.warrantyText,
      published: true,
      featured: false,
      variants: [
        {
          id: `var-${Date.now()}`,
          productId,
          label: data.variantLabel,
          color: null,
          compatibilityTags: data.compatibilityTags,
          sku: data.sku.toUpperCase(),
          priceBdt: data.priceBdt,
          compareAtPriceBdt: null,
          stockQuantity: data.stockQuantity,
          active: true,
        },
      ],
      images: [
        {
          id: `img-${Date.now()}`,
          productId,
          variantId: null,
          storagePath: "demo://admin-created",
          altText: data.name,
          sortOrder: 1,
        },
      ],
    };

    store.products.unshift(newProduct);
    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = await request.json();
    const parsed = patchProductSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid update data." },
        { status: 400 }
      );
    }

    const {
      productId,
      published,
      compatibilityTags,
      variantId,
      priceBdt,
      stockQuantity,
    } = parsed.data;
    const store = getDemoServerStore();
    const product = store.products.find((p) => p.id === productId);
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    if (published !== undefined) product.published = published;
    if (compatibilityTags !== undefined) {
      product.compatibilityTags = compatibilityTags;
    }

    if (variantId) {
      const variant = product.variants.find((v) => v.id === variantId);
      if (!variant) {
        return NextResponse.json(
          { error: "Variant not found." },
          { status: 404 }
        );
      }
      if (priceBdt !== undefined) variant.priceBdt = priceBdt;
      if (stockQuantity !== undefined) variant.stockQuantity = stockQuantity;
    }

    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { STORE_CONFIG } from "@/config/store";
import { getProductBySlug } from "@/lib/catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);

  if (!product) {
    return {
      title: `Product Not Found | ${STORE_CONFIG.name}`,
    };
  }

  return {
    title: `${product.name} | ${STORE_CONFIG.name}`,
    description: product.description,
    openGraph: {
      title: `${product.name} | ${STORE_CONFIG.name}`,
      description: product.description,
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const { product, isDemoMode } = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <ProductDetailClient product={product} isDemoMode={isDemoMode} />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductOrder } from "@/components/shop/product-order";
import { SHOP_COPY } from "@/lib/i18n/shop-copy";
import { SHOP_PRODUCTS, getShopProduct } from "@/lib/shop-products";

export const dynamicParams = false;

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) return {};
  const copy = SHOP_COPY.de.products[product.slug];
  return {
    title: `${copy.name} · Zelloo Shop`,
    description: copy.short,
    alternates: { canonical: `/shop/${product.slug}` },
  };
}

export default async function ShopProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getShopProduct(slug)) notFound();
  return <ProductOrder slug={slug} />;
}

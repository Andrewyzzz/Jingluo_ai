import { notFound } from "next/navigation";
import { getAllSlugs, getProductBySlug } from "@/lib/products";
import ProductDetailClient from "./ProductDetailClient";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "商品未找到 · 鲸落 AI Shop" };
  return {
    title: `${product.name} · 鲸落 AI Shop`,
    description: product.tagline,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailClient product={product} />;
}

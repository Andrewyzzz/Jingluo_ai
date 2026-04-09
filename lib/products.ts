import productsData from "@/data/products.json";
import type { Product, Subcategory } from "./types";

const products = productsData as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function getProductsBySubcategory(sub: Subcategory): Product[] {
  return products.filter((p) => p.subcategory === sub);
}

export function getSubcategories(): Subcategory[] {
  return ["独享账号", "代订阅"];
}

export function formatPrice(price: number): string {
  return `¥${price.toLocaleString("zh-CN")}`;
}

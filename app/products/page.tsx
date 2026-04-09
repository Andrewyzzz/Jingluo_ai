import { getAllProducts } from "@/lib/products";
import ProductsClient from "./ProductsClient";

export const metadata = {
  title: "全部商品 · 鲸落 AI Shop",
};

export default function ProductsPage() {
  const products = getAllProducts();
  return <ProductsClient products={products} />;
}

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="glass-card group rounded-[2rem] overflow-hidden flex flex-col hover:-translate-y-2 cyan-glow transition-all duration-500"
    >
      <div className="relative w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-fixed/20 blur-3xl rounded-full pointer-events-none" />
        <Image
          src="/jingluo_logo.png"
          alt={product.name}
          width={400}
          height={300}
          className="relative z-10 w-3/4 h-3/4 object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col gap-3 flex-grow">
        <span className="font-label text-[10px] uppercase tracking-[0.25em] text-primary/60">
          {product.subcategory}
        </span>
        <h3 className="font-headline text-base text-on-surface line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>
        <div className="flex justify-between items-end mt-auto pt-3">
          <div className="font-body text-2xl font-semibold text-primary">
            {formatPrice(product.price)}
          </div>
          <span className="px-3 py-1 rounded-full bg-primary-fixed/40 border border-primary-fixed/60 text-[10px] font-label tracking-wider text-on-primary-fixed">
            {product.specBadge}
          </span>
        </div>
      </div>
    </Link>
  );
}

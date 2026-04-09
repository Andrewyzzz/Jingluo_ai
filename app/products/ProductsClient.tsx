"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Fuse from "fuse.js";
import type { Product, Subcategory } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

const SUBCATEGORIES: Subcategory[] = ["独享账号", "代订阅"];

function ProductsInner({ products }: { products: Product[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSub = searchParams.get("sub") as Subcategory | null;

  const [query, setQuery] = useState("");
  const [activeSub, setActiveSub] = useState<Subcategory | "all">(
    initialSub && SUBCATEGORIES.includes(initialSub) ? initialSub : "all"
  );

  // Sync URL when subcategory changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeSub !== "all") params.set("sub", activeSub);
    const qs = params.toString();
    router.replace(`/products${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [activeSub, router]);

  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: ["name", "tagline", "description", "specBadge"],
        threshold: 0.4,
        ignoreLocation: true,
      }),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products;
    if (activeSub !== "all") {
      list = list.filter((p) => p.subcategory === activeSub);
    }
    if (query.trim()) {
      const results = fuse.search(query.trim());
      const ids = new Set(results.map((r) => r.item.id));
      list = list.filter((p) => ids.has(p.id));
    }
    return list;
  }, [products, activeSub, query, fuse]);

  return (
    <div className="pt-32 px-6 lg:px-12 max-w-screen-2xl mx-auto pb-20">
      {/* Page header */}
      <div className="mb-12 space-y-3">
        <span className="font-label text-xs uppercase tracking-[0.4em] text-primary">
          Curation
        </span>
        <h1 className="text-5xl lg:text-6xl font-headline text-on-surface">全部商品</h1>
        <p className="text-on-surface-variant max-w-xl">
          所有 Claude 订阅与独享账户服务，按规格清晰排列。
        </p>
      </div>

      {/* Search bar */}
      <div className="glass-card rounded-full px-6 py-3 mb-12 flex items-center gap-3 max-w-2xl">
        <span className="material-symbols-outlined text-on-surface-variant text-xl">
          search
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索商品名称、规格、描述…"
          className="flex-grow bg-transparent border-none outline-none text-sm placeholder-on-surface-variant/60 text-on-surface"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="material-symbols-outlined text-on-surface-variant text-base hover:text-primary transition-colors"
          >
            close
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar */}
        <aside className="lg:w-60 lg:flex-shrink-0">
          <div className="glass-card rounded-[2rem] p-6 lg:sticky lg:top-32">
            <h3 className="font-headline text-sm uppercase tracking-[0.2em] text-primary/70 mb-6">
              分类
            </h3>
            <nav className="space-y-1">
              {/* Top-level: Claude */}
              <div className="font-headline text-base text-on-surface mb-2">
                Claude
              </div>
              <button
                onClick={() => setActiveSub("all")}
                className={`block w-full text-left pl-4 py-2 text-sm transition-all border-l-2 ${
                  activeSub === "all"
                    ? "border-primary-fixed text-primary font-semibold"
                    : "border-transparent text-on-surface-variant hover:text-primary"
                }`}
              >
                全部
              </button>
              {SUBCATEGORIES.map((sub) => (
                <button
                  key={sub}
                  onClick={() => setActiveSub(sub)}
                  className={`block w-full text-left pl-4 py-2 text-sm transition-all border-l-2 ${
                    activeSub === sub
                      ? "border-primary-fixed text-primary font-semibold"
                      : "border-transparent text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm text-on-surface-variant">
              共 {filtered.length} 件商品
            </span>
          </div>
          {filtered.length === 0 ? (
            <div className="glass-card rounded-[2rem] p-20 text-center text-on-surface-variant">
              没有找到匹配的商品，换个关键词试试？
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsClient({ products }: { products: Product[] }) {
  return (
    <Suspense fallback={<div className="pt-32 px-6 text-center">加载中…</div>}>
      <ProductsInner products={products} />
    </Suspense>
  );
}

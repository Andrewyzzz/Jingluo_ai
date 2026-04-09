"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";

type Tab = "description" | "process" | "payment" | "wechat";

const TABS: { id: Tab; label: string }[] = [
  { id: "description", label: "详细描述" },
  { id: "process", label: "购买流程" },
  { id: "payment", label: "付款方式" },
  { id: "wechat", label: "客服微信" },
];

export default function ProductDetailClient({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  return (
    <div className="pt-32 px-6 lg:px-12 max-w-screen-xl mx-auto pb-20">
      {/* Breadcrumb */}
      <nav className="mb-8 text-xs font-label tracking-widest text-on-surface-variant/70 uppercase flex gap-2 items-center">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary">
          Products
        </Link>
        <span>/</span>
        <Link
          href={`/products?sub=${product.subcategory}`}
          className="hover:text-primary"
        >
          {product.subcategory}
        </Link>
      </nav>

      {/* Two-column hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image */}
        <div className="glass-card rounded-[2.5rem] p-10 aspect-square flex items-center justify-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-72 h-72 bg-primary-fixed/30 blur-3xl rounded-full" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-secondary-container/40 blur-3xl rounded-full" />
          <Image
            src="/jingluo_logo.png"
            alt={product.name}
            width={600}
            height={600}
            className="relative z-10 w-4/5 h-4/5 object-contain drop-shadow-2xl"
            priority
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <span className="font-label text-xs uppercase tracking-[0.4em] text-primary">
              {product.category} · {product.subcategory}
            </span>
            <h1 className="text-3xl lg:text-4xl font-headline text-on-surface mt-4 leading-tight">
              {product.name}
            </h1>
          </div>

          <p className="text-lg italic font-headline text-on-surface-variant leading-relaxed">
            {product.tagline}
          </p>

          <div className="flex items-end gap-4 pt-4">
            <div className="font-body text-5xl font-semibold text-primary">
              {formatPrice(product.price)}
            </div>
            <span className="px-4 py-1.5 rounded-full bg-primary-fixed/50 border border-primary-fixed text-xs font-label tracking-wider text-on-primary-fixed mb-2">
              {product.specBadge}
            </span>
          </div>

          {/* Highlights */}
          <ul className="space-y-2 pt-2">
            {product.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-primary text-base mt-0.5">
                  check_circle
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4 pt-6">
            <button
              onClick={() => setShowPurchaseModal(true)}
              className="bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-full font-headline tracking-widest text-base cyan-glow"
            >
              立即购买
            </button>
            <button
              onClick={() => {
                setActiveTab("wechat");
                document
                  .getElementById("tab-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-10 py-4 rounded-full font-headline tracking-widest text-base text-on-surface border border-on-surface/20 hover:border-primary transition-colors"
            >
              联系客服
            </button>
          </div>
        </div>
      </div>

      {/* Tab section */}
      <section id="tab-section" className="mt-24">
        <div className="glass-card rounded-[2.5rem] p-8 lg:p-12">
          <div className="flex flex-wrap gap-2 border-b border-on-surface/10 mb-8">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-6 py-3 font-headline text-sm transition-all border-b-2 -mb-px ${
                  activeTab === t.id
                    ? "border-primary-fixed text-primary"
                    : "border-transparent text-on-surface-variant hover:text-primary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="min-h-[240px]">
            {activeTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-base leading-loose text-on-surface-variant whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === "process" && (
              <ol className="space-y-6">
                {[
                  ["浏览商品并选购", "在产品页选择心仪的规格，确认详情。"],
                  ["完成付款", "支持微信 / 支付宝扫码支付。"],
                  ["添加客服微信", "支付后请扫码或搜索添加客服微信。"],
                  ["客服核单发货", "客服核对订单后，第一时间发送账号或权益。"],
                ].map(([title, desc], i) => (
                  <li key={i} className="flex gap-6">
                    <span className="text-3xl font-headline italic text-primary/30 w-12 flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="font-headline text-base text-on-surface">
                        {title}
                      </h4>
                      <p className="text-sm text-on-surface-variant mt-1">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {activeTab === "payment" && (
              <div className="space-y-4 text-on-surface-variant text-base leading-relaxed">
                <p>
                  目前支持以下付款方式，请在付款后保留截图，并联系客服核对订单：
                </p>
                <ul className="space-y-2 ml-6 list-disc">
                  <li>微信支付（扫码）</li>
                  <li>支付宝（扫码）</li>
                </ul>
                <p className="text-sm text-on-surface-variant/80 pt-4">
                  所有商品均提供 30 天按比例退款保障，请放心购买。
                </p>
              </div>
            )}

            {activeTab === "wechat" && (
              <div className="flex flex-col items-center gap-6 py-6">
                <div className="glass-card-strong rounded-[1.5rem] p-6 shadow-glow">
                  <Image
                    src="/qr/wechat-customer.svg"
                    alt="客服微信二维码"
                    width={200}
                    height={200}
                  />
                </div>
                <p className="font-headline text-base text-on-surface">
                  微信扫码添加客服
                </p>
                <p className="text-xs text-on-surface-variant">
                  （二维码占位，正式上线前会替换为真实客服微信）
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Purchase modal */}
      {showPurchaseModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/40 backdrop-blur-md p-6"
          onClick={() => setShowPurchaseModal(false)}
        >
          <div
            className="glass-card-strong rounded-[2rem] p-8 lg:p-12 max-w-2xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPurchaseModal(false)}
              className="absolute top-4 right-4 material-symbols-outlined text-on-surface-variant hover:text-primary"
            >
              close
            </button>
            <h3 className="font-headline text-2xl text-on-surface text-center mb-2">
              立即购买
            </h3>
            <p className="text-center text-sm text-on-surface-variant mb-8">
              扫码付款 → 添加客服微信 → 客服核单发货
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col items-center gap-3">
                <div className="bg-white rounded-2xl p-4 shadow-glow">
                  <Image
                    src="/qr/wechat-pay.svg"
                    alt="微信支付二维码"
                    width={180}
                    height={180}
                  />
                </div>
                <p className="font-headline text-sm text-on-surface">
                  Step 1 · 扫码付款
                </p>
                <p className="text-xs text-on-surface-variant text-center">
                  金额：{formatPrice(product.price)}
                </p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="bg-white rounded-2xl p-4 shadow-glow">
                  <Image
                    src="/qr/wechat-customer.svg"
                    alt="客服微信二维码"
                    width={180}
                    height={180}
                  />
                </div>
                <p className="font-headline text-sm text-on-surface">
                  Step 2 · 加客服微信
                </p>
                <p className="text-xs text-on-surface-variant text-center">
                  发送付款截图给客服核单
                </p>
              </div>
            </div>
            <p className="text-center text-xs text-on-surface-variant/70 mt-8">
              （二维码均为占位图，正式上线前会替换）
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

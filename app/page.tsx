import Link from "next/link";
import Image from "next/image";
import { getAllProducts, formatPrice } from "@/lib/products";

export default function HomePage() {
  const products = getAllProducts();
  const featured = products.find((p) => p.slug === "claude-max20x-vip") ?? products[0];

  return (
    <div className="pt-32 px-6 lg:px-20 max-w-screen-2xl mx-auto">
      {/* === Hero === */}
      <section className="flex flex-col lg:flex-row items-center justify-between min-h-[640px] gap-12 py-12">
        <div className="w-full lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <span className="font-label text-xs uppercase tracking-[0.4em] text-primary">
              Float beyond limits
            </span>
            <h1 className="text-6xl lg:text-8xl font-headline text-on-surface leading-tight">
              重磅新品
            </h1>
            <p className="text-xl font-headline italic text-on-surface-variant max-w-md">
              让算力如鲸落入海。鲸落 AI Shop 为开发者与重度用户呈献顶级 Claude 服务，自由穿越所有边界。
            </p>
          </div>
          <div className="pt-4 flex gap-4">
            <Link
              href="/products"
              className="inline-block bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-full font-headline tracking-widest text-lg cyan-glow"
            >
              立即查看
            </Link>
            <Link
              href="/guide"
              className="inline-block px-10 py-4 rounded-full font-headline tracking-widest text-lg text-on-surface border border-on-surface/20 hover:border-primary transition-colors"
            >
              购买须知
            </Link>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <Link
            href={`/products/${featured.slug}`}
            className="glass-card p-8 rounded-[2.5rem] w-full max-w-md aspect-[4/5] flex flex-col justify-between shadow-ambient relative overflow-hidden group cyan-glow"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-fixed/30 blur-3xl rounded-full" />
            <div className="relative z-10">
              <span className="text-xs font-label tracking-widest text-primary/60">
                FEATURED · 顶配尊享
              </span>
              <h3 className="text-2xl font-headline mt-2 text-on-surface line-clamp-2">
                {featured.name}
              </h3>
            </div>
            <div className="flex-grow flex items-center justify-center py-6 relative z-10">
              <Image
                src="/jingluo_logo.png"
                alt={featured.name}
                width={500}
                height={300}
                className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-end relative z-10">
              <div className="font-body text-3xl font-semibold text-primary">
                {formatPrice(featured.price)}
              </div>
              <span className="px-4 py-1.5 rounded-full bg-primary-fixed/50 border border-primary-fixed text-xs font-label tracking-wider text-on-primary-fixed">
                {featured.specBadge}
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* === Section 2: 产品分类 === */}
      <section className="py-24">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.3em] text-primary/60">
              Curation
            </span>
            <h2 className="text-4xl font-headline text-on-surface">产品分类</h2>
          </div>
          <Link
            href="/products"
            className="font-headline text-sm border-b border-primary/20 pb-1 hover:border-primary transition-colors"
          >
            浏览全部
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            href="/products?sub=独享账号"
            className="glass-card group p-10 rounded-[2rem] flex flex-col items-start space-y-6 hover:-translate-y-2 cyan-glow transition-all duration-500"
          >
            <div className="w-16 h-16 rounded-full bg-primary-fixed/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl font-light">
                auto_awesome
              </span>
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-headline">独享成品账户</h4>
              <p className="text-xs text-on-surface-variant font-label tracking-widest uppercase">
                Ready-to-use Accounts
              </p>
              <p className="text-sm text-on-surface-variant pt-2 leading-relaxed">
                开箱即用的独立账号，无需绑定个人邮箱，交付即体验。
              </p>
            </div>
          </Link>

          <Link
            href="/products?sub=代订阅"
            className="glass-card group p-10 rounded-[2rem] flex flex-col items-start space-y-6 hover:-translate-y-2 cyan-glow transition-all duration-500"
          >
            <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl font-light">
                workspace_premium
              </span>
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-headline">个人代订阅服务</h4>
              <p className="text-xs text-on-surface-variant font-label tracking-widest uppercase">
                Subscribe on Your Account
              </p>
              <p className="text-sm text-on-surface-variant pt-2 leading-relaxed">
                在您的自有账号上代开订阅，安全平滑、无需迁移数据。
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* === Section 3: 购买须知 === */}
      <section className="py-24 mb-24">
        <div className="glass-card p-12 lg:p-20 rounded-[3rem]">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-headline text-on-surface mb-4">购买须知</h2>
            <p className="font-label text-xs tracking-widest text-on-surface-variant/60 uppercase">
              Guide to Your Voyage
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              {
                num: "01",
                title: "浏览商品",
                desc: "进入我们的产品专区，自由挑选最符合您心意的商品。确认详情无误后，即可将心动好物轻松收入囊中！",
              },
              {
                num: "02",
                title: "完成付款",
                desc: "目前支持微信 / 支付宝支付方式，直接扫码支付即可，让您的购物体验既顺畅又安心。",
              },
              {
                num: "03",
                title: "添加客服微信",
                desc: "订单支付成功后，请务必扫码或搜索添加我们的专属客服微信。我们将为您提供一对一的订单核实与贴心专属服务。",
              },
              {
                num: "04",
                title: "客服发货",
                desc: "客服核对您的订单信息无误后，将在第一时间为您极速发货（或发送权益）。后续的进度追踪或任何疑问，随时在微信与我们保持联系！",
              },
            ].map((step) => (
              <div key={step.num} className="space-y-4 relative group">
                <div className="text-5xl font-headline italic text-primary/15 transition-colors group-hover:text-primary/30">
                  {step.num}
                </div>
                <div className="space-y-2">
                  <h5 className="text-lg font-headline">{step.title}</h5>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

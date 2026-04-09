import Link from "next/link";

export const metadata = {
  title: "购买须知 · 鲸落 AI Shop",
};

const STEPS = [
  {
    num: "01",
    title: "浏览商品并选择心仪商品",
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
];

export default function GuidePage() {
  return (
    <div className="pt-32 px-6 lg:px-12 max-w-screen-xl mx-auto pb-20">
      <div className="text-center mb-16 space-y-4">
        <span className="font-label text-xs uppercase tracking-[0.4em] text-primary">
          Guide to Your Voyage
        </span>
        <h1 className="text-5xl lg:text-6xl font-headline text-on-surface">
          购买须知
        </h1>
        <p className="text-on-surface-variant max-w-xl mx-auto">
          四步完成购买，简单顺畅。
        </p>
      </div>

      <div className="glass-card rounded-[3rem] p-10 lg:p-16 space-y-12">
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-start group"
          >
            <div className="text-7xl lg:text-8xl font-headline italic text-primary/15 transition-colors group-hover:text-primary/30 lg:w-32 flex-shrink-0">
              {step.num}
            </div>
            <div className="flex-grow space-y-3 lg:pt-4">
              <h3 className="text-2xl font-headline text-on-surface">
                {step.title}
              </h3>
              <p className="text-base text-on-surface-variant leading-loose max-w-2xl">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/products"
          className="inline-block bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-full font-headline tracking-widest text-lg cyan-glow"
        >
          开始浏览商品
        </Link>
      </div>
    </div>
  );
}

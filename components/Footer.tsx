import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 flex flex-col items-center gap-6 w-full px-8 pt-20 pb-10 mt-20">
      <div className="font-headline italic text-lg text-on-surface">
        鲸落 AI Shop
      </div>
      <div className="font-headline text-xs tracking-[0.2em] text-on-surface/50">
        Float beyond limits · 让算力如鲸落入海
      </div>
      <div className="flex flex-wrap justify-center gap-6 md:gap-10">
        <Link
          href="/"
          className="font-headline text-[11px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-colors"
        >
          Home
        </Link>
        <Link
          href="/products"
          className="font-headline text-[11px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-colors"
        >
          Products
        </Link>
        <Link
          href="/guide"
          className="font-headline text-[11px] tracking-[0.2em] uppercase text-on-surface/40 hover:text-primary transition-colors"
        >
          Guide
        </Link>
      </div>
      <div className="text-center font-headline text-[10px] tracking-[0.3em] text-on-surface/30 mt-4">
        © {new Date().getFullYear()} 鲸落 AI Shop. All rights reserved.
      </div>
    </footer>
  );
}

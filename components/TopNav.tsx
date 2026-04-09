import Link from "next/link";
import Image from "next/image";

export default function TopNav() {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-7xl px-4">
      <div className="glass-card rounded-full shadow-ambient flex justify-between items-center px-6 lg:px-10 py-3">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/jingluo_logo.png"
            alt="鲸落 AI Shop"
            width={56}
            height={28}
            className="h-7 w-auto drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <span className="hidden sm:block font-headline text-lg italic text-on-surface">
            鲸落 AI Shop
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 lg:gap-10">
          <Link
            href="/"
            className="font-headline tracking-widest uppercase text-xs text-on-surface/70 hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="font-headline tracking-widest uppercase text-xs text-on-surface/70 hover:text-primary transition-colors"
          >
            Products
          </Link>
          <Link
            href="/guide"
            className="font-headline tracking-widest uppercase text-xs text-on-surface/70 hover:text-primary transition-colors"
          >
            Guide
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="hidden sm:inline-block bg-primary-fixed text-on-primary-fixed px-5 py-2 rounded-full font-headline text-xs tracking-widest cyan-glow"
          >
            浏览全部
          </Link>
        </div>
      </div>
    </header>
  );
}

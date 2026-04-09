import type { Metadata } from "next";
import "./globals.css";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "鲸落 AI Shop · Float beyond limits",
  description:
    "鲸落 AI Shop · 让算力如鲸落入海。Claude 独享账号 / 代订阅 一站式服务。",
  icons: {
    icon: "/jingluo_logo_512.png",
    apple: "/jingluo_logo_512.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Noto+Serif+SC:wght@400;500;700&family=Noto+Serif:ital,wght@1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body text-on-surface relative overflow-x-hidden">
        <div className="grain-overlay" />
        <TopNav />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

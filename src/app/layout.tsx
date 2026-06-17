import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "道德经 · 玄之又玄 — Tao Te Ching",
  description:
    "沉浸式探索《道德经》81章的智慧。太极粒子宇宙、81章知识星球、道家智慧神谕——向世界弘扬中国道教文化。The Tao that can be spoken is not the eternal Tao.",
  keywords: [
    "道德经",
    "Tao Te Ching",
    "老子",
    "Lao Tzu",
    "道教",
    "Taoism",
    "道家",
    "东方哲学",
    "冥想",
    "智慧",
    "中国文化",
  ],
  openGraph: {
    title: "道德经 · 玄之又玄 — Tao Te Ching",
    description:
      "沉浸式探索《道德经》81章的智慧。The Tao that can be spoken is not the eternal Tao.",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "道德经 · 玄之又玄",
    description:
      "沉浸式探索《道德经》81章的智慧。The Tao that can be spoken is not the eternal Tao.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <head>
        {/* 中文字体 */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#000000" />
      </head>
      <body
        className="min-h-screen bg-black text-white antialiased"
        style={
          {
            "--font-tao": "'Ma Shan Zheng', serif",
            "--font-body": "'Noto Serif SC', serif",
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}

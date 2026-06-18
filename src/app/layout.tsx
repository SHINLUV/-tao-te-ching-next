import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DaoFlow · 问老子",
  description:
    "你遇到的问题，老子帮你看看。DaoFlow — AI时代的东方智慧平台。",
  keywords: [
    "问老子",
    "DaoFlow",
    "道德经",
    "老子",
    "道家智慧",
    "AI问答",
    "东方哲学",
    "Tao Te Ching",
    "Lao Tzu",
    "Taoism",
  ],
  openGraph: {
    title: "DaoFlow · 问老子 — AI东方智慧",
    description:
      "你遇到的问题，老子帮你看看。以道家智慧解答人生困惑。",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "DaoFlow · 问老子",
    description:
      "你遇到的问题，老子帮你看看。",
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

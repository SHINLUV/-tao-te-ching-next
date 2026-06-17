import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "道德经 · 问道 — AI道家智慧指引",
  description:
    "以《道德经》智慧解答人生困惑。AI问道、道家灵签、每日道语——东方哲学遇见未来科技。The Tao that can be spoken is not the eternal Tao.",
  keywords: [
    "道德经",
    "Tao Te Ching",
    "AI问道",
    "道家智慧",
    "老子",
    "Lao Tzu",
    "道教",
    "Taoism",
    "灵签",
    "每日道语",
    "东方哲学",
    "冥想",
    "中国文化",
    "AI oracle",
  ],
  openGraph: {
    title: "道德经 · 问道 — AI道家智慧指引",
    description:
      "以《道德经》智慧解答人生困惑。AI问道、道家灵签、每日道语——东方哲学遇见未来科技。",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "道德经 · 问道 — AI道家智慧",
    description:
      "以《道德经》智慧解答人生困惑。AI问道、道家灵签、每日道语——东方哲学遇见未来科技。",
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

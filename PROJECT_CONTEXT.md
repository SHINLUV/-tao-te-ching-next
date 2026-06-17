# 道德经 · 玄之又玄 (Next.js) — 项目上下文

## 一句话
Next.js 全栈沉浸式道德经交互网站，10大区块，Awwwards级别东方美学设计。

## 当前状态
✅ v1.0 完成 — 2026-06-18
- 构建通过，零错误
- 开发服务器运行中 (localhost:3000)

## 技术栈
- **框架**: Next.js 16 + React 19 + TypeScript 5
- **样式**: Tailwind CSS 4
- **3D**: Three.js + @react-three/fiber + @react-three/drei
- **动画**: Framer Motion 12 + GSAP (待集成 ScrollTrigger)
- **平滑滚动**: Lenis
- **部署目标**: Vercel / Cloudflare Pages

## 页面结构（10大区块）
1. **Hero** — Three.js 粒子太极 + "道可道非常道" 文字浮现
2. **什么是道** — 道/德/无/为/自然 五个大字，悬浮显示解释
3. **八十一章** — 81颗章节星球，搜索/分类/随机阅读
4. **老子的一生** — 10个时间节点，滚动驱动的画卷展开
5. **道家核心** — 5个发光圆环，点击展开经典/现代/商业/人生案例
6. **道家智慧实验室** — 6个话题选择，随机匹配章节（神谕系统）
7. **道教名山** — 4座名山卡片，点击展开详细和文化地位
8. **全球影响力** — 统计数据 + 世界地图 + 名人引言
9. **每日一句** — 随机金句，复制/分享
10. **Footer** — Three.js 银河背景 + "知者不言，言者不知"

## 文件结构
```
src/
├── app/
│   ├── globals.css          # Tailwind v4 + 自定义设计令牌
│   ├── layout.tsx           # 根布局，SEO元数据，字体加载
│   ├── page.tsx             # 主页面，Lenis平滑滚动，组合10区块
│   └── components/
│       ├── Hero.tsx
│       ├── WhatIsTao.tsx
│       ├── ChaptersUniverse.tsx
│       ├── ChapterPanel.tsx
│       ├── LaoTzuTimeline.tsx
│       ├── CoreConcepts.tsx
│       ├── WisdomLab.tsx
│       ├── TaoistCulture.tsx
│       ├── GlobalImpact.tsx
│       ├── DailyQuote.tsx
│       ├── Footer.tsx
│       ├── three/
│       │   ├── TaijiParticles.tsx
│       │   └── GalaxyBackground.tsx
│       └── shared/
│           ├── SectionTitle.tsx
│           └── ScrollProgress.tsx
├── lib/
│   ├── chapters.ts          # 81章完整数据
│   ├── concepts.ts          # 5大核心概念
│   ├── timeline.ts          # 10个历史节点
│   └── mountains.ts         # 4座道教名山
└── hooks/
    ├── useScrollProgress.ts
    └── useMousePosition.ts
```

## 设计系统
- **配色**: 黑 (#000) + 深空蓝 (#020405) + 玉石青 (#7a9a8a) + 月光白 (#e8efe8)
- **字体**: 马山正 (标题, Google Fonts) + Noto Serif SC (正文)
- **禁止元素**: 红金配色、龙凤堆砌、廉价古风

## 最近改动
2026-06-18 v1.0: 完整Next.js项目搭建，10区块全部实现，81章数据录入，构建通过零错误

# 道德经 · 问道 (Next.js) — 项目上下文

## 一句话
AI驱动的道家智慧指引产品，从「好看的道德经阅读网站」升级为「具有传播能力、用户停留能力、分享能力的AI问道产品」。

## 当前状态
✅ v2.0 完成 — 2026-06-18
- 构建通过，零错误
- 6大新功能全部实现

## 技术栈
- **框架**: Next.js 16 + React 19 + TypeScript 5
- **样式**: Tailwind CSS 4
- **3D**: Three.js + @react-three/fiber + @react-three/drei
- **动画**: Framer Motion 12
- **平滑滚动**: Lenis
- **分享卡片**: Canvas 2D API（零依赖）
- **部署目标**: Vercel / Cloudflare Pages

## 页面结构（15区块）
1. **Hero** — Three.js 粒子太极 + "道可道非常道" 文字浮现
2. **AI问道** 🆕 — 巨大输入框 + 仪式感动画 + 智能章节匹配
3. **人生场景** 🆕 — 8大场景快捷入口（焦虑/创业/财富/工作/成长/家庭/感情/迷茫）
4. **道家灵签** 🆕 — 81签八卦旋转抽签系统
5. **什么是道** — 道/德/无/为/自然 五个大字
6. **八十一章** — 81颗章节星球，搜索/分类/随机阅读
7. **老子的一生** — 10个时间节点滚动画卷
8. **道家核心** — 5个发光圆环概念展开
9. **道教名山** — 4座名山卡片
10. **全球影响力** — 统计数据 + 世界地图 + 名人引言
11. **每日道语** 🆕 — 随机金句 + 生成分享海报
12. **Footer** — Three.js 银河背景

## 新增功能详情

### AI问道（核心功能）
- 关键词匹配引擎（src/lib/oracle.ts）
- 126个关键词覆盖焦虑/创业/感情/财富等12个场景
- 仪式感3秒动画：云雾聚集→太极旋转→粒子汇聚
- 展示：章节原文→白话→现代解读→行动建议
- 预留AI API接口接入点

### 道家灵签系统
- 81签对应81章（src/lib/fortune.ts）
- 每签含：签文/签意/吉凶/现代解释/建议
- 八卦旋转抽签动画
- 支持复制/分享/生成海报

### 分享裂变系统
- Canvas 2D渲染卡片（1080×1350）
- 水墨背景 + 金文字体 + 太极装饰
- 一键下载PNG
- src/lib/shareCard.ts

### 鼠标粒子跟随
- 200个Three.js粒子组成
- 玉石色/月光白/淡金渐变
- 平滑跟随鼠标 + 缓慢自转

## 文件结构
```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── components/
│       ├── Hero.tsx
│       ├── AiOracle.tsx          🆕 AI问道
│       ├── LifeScenarios.tsx     🆕 人生场景
│       ├── FortuneSticks.tsx     🆕 道家灵签
│       ├── WhatIsTao.tsx
│       ├── ChaptersUniverse.tsx
│       ├── ChapterPanel.tsx
│       ├── LaoTzuTimeline.tsx
│       ├── CoreConcepts.tsx
│       ├── WisdomLab.tsx         (保留，已由新组件替代)
│       ├── TaoistCulture.tsx
│       ├── GlobalImpact.tsx
│       ├── DailyQuote.tsx        🆕 增强：分享海报
│       ├── Footer.tsx
│       ├── three/
│       │   ├── TaijiParticles.tsx
│       │   ├── GalaxyBackground.tsx
│       │   └── MouseParticles.tsx 🆕 鼠标粒子
│       └── shared/
│           ├── SectionTitle.tsx
│           └── ScrollProgress.tsx
├── lib/
│   ├── chapters.ts
│   ├── concepts.ts
│   ├── timeline.ts
│   ├── mountains.ts
│   ├── oracle.ts      🆕 AI匹配引擎
│   ├── fortune.ts     🆕 81签数据
│   └── shareCard.ts   🆕 分享卡片生成器
└── hooks/
    ├── useScrollProgress.ts
    └── useMousePosition.ts
```

## 设计系统
- **配色**: 黑 (#000) + 深空蓝 (#020405) + 玉石青 (#7a9a8a) + 月光白 (#e8efe8) + 淡金 (#c9a96e)
- **字体**: 马山正 (标题) + Noto Serif SC (正文)
- **禁止元素**: 红金配色、龙凤堆砌、廉价古风、寺庙风格
- **风格关键词**: 东方哲学 × 未来主义 × 高级极简 × 宇宙感 × 神秘感

## 最近改动
2026-06-18 v2.0: AI问道核心功能上线，道家灵签81签系统，8大人生场景库，Canvas分享卡片生成器，鼠标粒子跟随，全站体验升级

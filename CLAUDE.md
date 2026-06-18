# DaoFlow · 问老子 — 项目开发全史

## 项目定位

**DaoFlow** 是 AI 时代的东方智慧平台。**问老子** 是第一个杀手功能——让老子回答你的人生困惑。

定位不是国学网站、不是道教网站、不是古风网站。是 **现代东方极简**——安静、留白、深度、克制。

三层品牌架构：
```
檀枫书院（信任锚点·个人IP）
  └── DaoFlow（产品品牌·用户资产）
        └── 问老子（传播引擎·核心功能）
```

## 技术栈

| 层 | 选型 | 备注 |
|----|------|------|
| 框架 | Next.js 16.2.9 (Turbopack) | App Router |
| 样式 | Tailwind CSS v4 + `globals.css` 设计 Token | 无 tailwind.config |
| 动画 | Framer Motion + Lenis 平滑滚动 | |
| 3D | React Three Fiber | Hero 太极粒子 + Footer 银河背景 |
| AI | Agnes AI API (`agnes-2.0-flash`) | 服务端代理 `/api/oracle` |
| 分享卡片 | Canvas 2D 零依赖渲染 | 1080×1350 PNG |
| 字体 | Ma Shan Zheng（书法）+ Noto Serif SC（正文） | Google Fonts |
| 部署 | Vercel | `tao-te-ching-next.vercel.app` |

## 项目结构

```
src/
  app/
    globals.css          # 设计 Token + 工具类(.card/.btn-*)
    layout.tsx            # SEO metadata + 字体加载
    page.tsx              # 主页面，11个section + Lenis + MouseParticles
    api/oracle/route.ts   # Agnes AI 服务端代理（POST /api/oracle）
    components/
      shared/
        SectionTitle.tsx  # 统一标题组件（已降字号）
        ScrollProgress.tsx
      three/
        TaijiParticles.tsx   # Hero 太极粒子
        GalaxyBackground.tsx # Footer 银河
        MouseParticles.tsx   # 全局鼠标粒子
      Hero.tsx            # 首页 — "问老子。" + 输入框
      AiOracle.tsx        # 核心 — 输入→仪式动画→老子说结果页
      LifeScenarios.tsx   # 8个场景→选问题→得答案
      FortuneSticks.tsx   # 八卦抽签
      WhatIsTao.tsx       # 5个道字悬浮解释
      ChaptersUniverse.tsx # 81章星球网格 + ChapterPanel弹窗
      LaoTzuTimeline.tsx  # 老子生平时间轴
      CoreConcepts.tsx    # 5个道家核心概念圆环
      WisdomLab.tsx       # 6个困惑→随机章节
      TaoistCulture.tsx   # 4大道教名山卡片
      GlobalImpact.tsx    # 全球影响力统计 + 名人引言
      DailyQuote.tsx      # 每日道语 + 海报生成
      Footer.tsx          # 知者不言 + 品牌信息
  lib/
    chapters.ts   # 81章数据 + 搜索
    oracle.ts     # OracleResult接口 + 本地12章数据 + AI匹配
    shareCard.ts  # Canvas分享卡片生成器
    fortune.ts    # 灵签数据
    concepts.ts   # 道家核心概念
    timeline.ts   # 老子生平事件
    mountains.ts  # 道教名山数据
```

## Phase 1: DaoFlow V2 · 问老子升级（2026-06-18）

### 核心理念转变

之前：AI 知识库 → 用户问 → AI 查道德经 → 返回建议列表
之后：老子本人在说话 → 用户问 → 老子点拨 → 洞见/道理/反问/金句

### 新 OracleResult 接口

```ts
interface OracleResult {
  chapter: Chapter;
  insight: string;      // 洞见 — 看透问题本质，≤50字
  perspective: string;  // 道理 — 老子视角，≤80字
  question: string;     // 反问 — 让人沉思，不给答案
  quote: string;        // 金句 — 今日一句，可独立分享
  relevance: string;
}
```

移除了 `modernAdvice` + `actionItems`。

### AI Prompt 重写

```
你不是讲解《道德经》的学者——你是老子本人在说话。
- 禁止：鸡汤、说教、AI式分析、列表、编号、"你可以"、"建议你"
- 多用：反问、留白、比喻、自然意象（水/谷/风/树/江海/婴儿）
- 语言：70%现代中文 + 20%道家思想 + 10%自然意象
```

### 结果页结构

```
[☯ 道 为 你 指 引]
  老子说
  洞见（大字号）
  —·—
  道理
  ┌ 沉思：反问 ┐
  ┌ 今日一句：金句 ┐
  相关章节
  [再问老子] [📤 分享今日一句]
```

### 首页改造（Hero.tsx）

- "道可道 非常道" → "问老子。"
- "Begin the Way" → 输入框 + "问老子"按钮
- Hero 输入通过 `sessionStorage` 传递到 AiOracle 组件

### 分享卡片

- Quote 模式：极简黑底（#080808）+ 金句大字（Ma Shan Zheng 48px）+ 暖金线 + "—— 老子" → 底部 DaoFlow/问老子/檀枫书院出品
- Oracle/Fortune/Daily 模式：水墨背景 + 竖排大字 + 底部品牌信息

### 品牌更新

| 位置 | 旧 | 新 |
|------|----|----|
| title | 道德经·问道 | DaoFlow · 问老子 |
| Footer | 道德经·玄之又玄 | 檀枫书院出品 · DaoFlow · 问老子 |

---

## Phase 2: 视觉系统重做（2026-06-19）

### 问题诊断

17 个组件视觉混乱——有些像科技网站、有些像国学网站、有些像 AI 工具。文字对比度差（多处 opacity/10~25 不可读）。

### 新色彩系统

```
背景     #0b0b0a（暖微调，非纯黑）
卡片底   #111110 / hover #191918
主文字   #e8e4df（暖白，非刺眼 #fff）
次要文字 #96918a
提示文字 #5e5b56
禁用文字 #3a3734
玉色     #7a9a8a / #c4d4c8
暖金     #b8a080（替代旧 #c9a96e）
边框     rgba(255,255,255,0.05) / 0.08 / rgba(122,154,138,0.25)
```

### 统一规范

- **卡片 2 种**：`.card`（默认）+ `.card-highlight`（高亮），统一 `rounded-2xl`
- **按钮 3 种**：`.btn-primary` / `.btn-secondary` / `.btn-ghost`，统一 `rounded-full`
- **SectionTitle 降级**：`text-5xl~7xl` → `text-3xl~4xl`，仅 Hero 保留大标题
- **所有组件** `bg-black` → `#0b0b0a`

### 氛围关键词

安静 / 留白 / 深度 / 克制 / 当代东方 / 冥想感

用户进入后应感到"安静"而非"炫酷"。

---

## Phase 3: 部署踩坑

### 模型不匹配

- 初始配置 `agnes-gpt-4o` → 503 model_not_found
- 试过 `gpt-4o`, `deepseek-chat` → 全部 503
- 通过 `GET /v1/models` 查询可用模型
- 正确模型：`agnes-2.0-flash`
- 必须同时配置：`AGNES_API_KEY` + `AGNES_API_BASE` + `AGNES_MODEL`

### Vercel 环境变量

- `.env.local` 被 gitignore，部署时不会上传
- Vercel 旧环境变量指向错误模型 → AI 静默降级到本地模板
- 修复：Vercel 后台手动设置 3 个环境变量后重新部署

### 当前生产配置

```
AGNES_API_KEY=sk-xxx（Agnes AI 密钥）
AGNES_API_BASE=https://apihub.agnes-ai.com/v1
AGNES_MODEL=agnes-2.0-flash
```

## 关键设计决策

1. **"问老子"是功能不是品牌** — DaoFlow 是品牌，问老子是获客引擎。类比：Google 搜索 vs Google
2. **回答不做建议做点拨** — 不给列表、不说"你应该"，用反问和留白让用户自己悟
3. **分享卡片是传播核心** — 每个回答自动生成黑底金句卡片，底部带品牌水印
4. **全站少动多静** — 移除了光扫按钮、减少了浮动粒子、降低了动画强度
5. **暖底替代纯黑** — `#0b0b0a` 比 `#000000` 更温暖，消除冰冷科技感

## 未来方向

- 问庄子 / 问王阳明 / 人生罗盘（有序扩展功能线）
- 用户账号 + 问答历史（留存）
- 分享卡片直接分享到社交媒体
- 修行计划 Pro（商业化）

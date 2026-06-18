/**
 * AI问道 API Route — 服务端代理 Agnes AI 调用
 * POST /api/oracle
 */

import { NextResponse } from "next/server";
import { chapters } from "@/lib/chapters";

// Agnes AI 配置（仅服务端可读）
const API_KEY = process.env.AGNES_API_KEY || "";
const API_BASE = process.env.AGNES_API_BASE || "https://apihub.agnes-ai.com/v1";
const MODEL = process.env.AGNES_MODEL || "agnes-2.0-flash";

// 关键词映射（与 oracle.ts 同步）
const keywordMap: Record<string, number[]> = {
  创业: [2, 9, 22, 41, 63, 64],
  失败: [22, 23, 41, 45, 64, 78],
  事业: [2, 9, 17, 34, 63, 77],
  焦虑: [8, 13, 16, 19, 44, 46],
  担心: [8, 13, 19, 44, 50],
  恐惧: [13, 46, 50, 67, 74],
  压力: [8, 9, 13, 19, 43, 44],
  感情: [13, 25, 34, 42, 52, 61],
  爱情: [13, 25, 34, 42, 52],
  关系: [13, 25, 34, 39, 42, 61],
  财富: [9, 19, 44, 46, 53, 77],
  钱: [9, 12, 19, 44, 46, 53],
  工作: [2, 8, 11, 17, 34, 63, 77],
  职场: [2, 11, 17, 28, 43, 63],
  迷茫: [1, 16, 21, 23, 25, 41, 48],
  方向: [1, 16, 21, 25, 41, 48],
  人生: [1, 16, 21, 22, 25, 33, 41, 48, 76],
  成长: [22, 33, 41, 48, 54, 63, 64, 71],
  家庭: [8, 25, 28, 39, 52, 54, 61],
  坚持: [22, 33, 41, 63, 64],
  放弃: [22, 23, 41, 45, 64],
  选择: [1, 16, 22, 25, 36, 40, 42],
  自信: [22, 24, 33, 38, 54, 70],
  孤独: [8, 20, 25, 39, 52, 67],
  快乐: [12, 19, 33, 44, 46, 80],
  自由: [1, 13, 25, 34, 37, 48, 57],
};

const defaultChapterIds = [1, 8, 16, 22, 25, 41, 48, 63, 71, 81];

function buildPrompt(question: string, candidates: typeof chapters) {
  const chaptersContext = candidates
    .map(
      (c) =>
        `第${c.id}章「${c.chineseTitle}」${c.chinese.slice(0, 40)}…… → ${c.interpretation.slice(0, 60)}`
    )
    .join("\n");

  return `## 用户的问题
${question}

## 候选章节（参考，从中选一章最契合的）
${chaptersContext}

## 你的回答
用道家的视角，帮用户照见自己。不是给答案，是点拨。不是分析，是觉知。

结构：
- insight（洞见）：≤50字，直击问题本质
- perspective（道理）：≤80字，道家视角，现代中文，可用自然意象
- question（反问）：一个问题，不给答案，让用户沉思
- quote（金句）：一句可独立分享的格言

## 输出格式（严格JSON，不要代码块）
{"chapterId":数字,"insight":"...","perspective":"...","question":"...","quote":"..."}`;
}

function parseAIResponse(content: string) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    if (
      typeof parsed.chapterId === "number" &&
      typeof parsed.insight === "string" &&
      typeof parsed.perspective === "string" &&
      typeof parsed.question === "string" &&
      typeof parsed.quote === "string"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const { question } = await request.json();

  if (!question || typeof question !== "string") {
    return NextResponse.json({ error: "请提供问题" }, { status: 400 });
  }

  // 1. 关键词初筛 Top 5
  const q = question.toLowerCase().trim();
  const matchedIds = new Set<number>();
  for (const [keyword, ids] of Object.entries(keywordMap)) {
    if (q.includes(keyword)) ids.forEach((id) => matchedIds.add(id));
  }
  const candidateIds =
    matchedIds.size > 0
      ? Array.from(matchedIds).slice(0, 5)
      : defaultChapterIds.slice(0, 5);

  const candidates = candidateIds
    .map((id) => chapters.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  // 2. 尝试调用 AI
  if (API_KEY) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(`${API_BASE}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: [
            {
              role: "system",
              content:
                "你是一位道家智者——不是讲解《道德经》的学者，而是老子在说话。你不是客服，不是心理咨询师，不是知识讲解员。你在用道家的视角帮用户照见自己。\n\n核心原则：\n- 禁止：鸡汤、说教、AI式分析、列表、编号、\"首先/其次/最后\"、\"你可以\"、\"建议你\"\n- 多用：反问、留白、比喻、自然意象（水/谷/风/树/江海/婴儿）\n- 语言：70%现代中文 + 20%道家思想 + 10%自然意象\n- 语气：像一位懂你的长者，不是在讲课，是在和你一起看问题\n\n你的每一次回答都包含4段：\n1. 洞见(insight)——看透本质，≤50字\n2. 道理(perspective)——道家视角，≤80字\n3. 反问(question)——一个问题，不给答案\n4. 金句(quote)——今日一句，可独立分享\n\n返回严格JSON格式。",
            },
            { role: "user", content: buildPrompt(question, candidates) },
          ],
          temperature: 0.7,
          max_tokens: 1024,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        const aiResult = content ? parseAIResponse(content) : null;

        if (aiResult) {
          const chapter =
            chapters.find((c) => c.id === aiResult.chapterId) ||
            candidates[0]!;
          return NextResponse.json({
            success: true,
            source: "ai",
            chapter,
            insight: aiResult.insight,
            perspective: aiResult.perspective,
            question: aiResult.question,
            quote: aiResult.quote,
          });
        }
      }
    } catch (err) {
      console.error("AI API 失败，降级:", err);
    }
  }

  // 3. 降级：本地匹配
  const chapter = candidates[0]!;
  return NextResponse.json({
    success: true,
    source: "local",
    chapter,
    insight: "你在问这个问题，说明你已经觉察到了什么。",
    perspective: `老子在第${chapter.id}章说：${chapter.chinese.slice(0, 20)}……这或许和你此刻的问题有关。`,
    question: "如果这个问题反过来问，你会怎么回答？",
    quote: chapter.chinese.slice(0, 24),
  });
}

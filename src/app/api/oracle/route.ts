/**
 * AI问道 API Route — 服务端代理 Agnes AI 调用
 * POST /api/oracle
 */

import { NextResponse } from "next/server";
import { chapters } from "@/lib/chapters";

// Agnes AI 配置（仅服务端可读）
const API_KEY = process.env.AGNES_API_KEY || "";
const API_BASE = process.env.AGNES_API_BASE || "https://apihub.agnes-ai.com/v1";
const MODEL = process.env.AGNES_MODEL || "agnes-gpt-4o";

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
        `[第${c.id}章 · ${c.chineseTitle}]
原文：${c.chinese}
白话：${c.interpretation}
标签：${c.tags.join("、")}`
    )
    .join("\n\n");

  return `你是一位深谙《道德经》的道家智者。用户带着困惑来问道。

## 用户的问题
${question}

## 候选章节（从81章中初筛的相关章节）
${chaptersContext}

## 任务
1. 从候选中选出最契合用户问题的一章
2. 以道家智者的口吻，给出300字以内的现代解读。要求：
   - 结合用户的具体问题
   - 引用该章的智慧
   - 语气像一位有智慧的长者，不是ChatGPT
   - 不要用"首先/其次/最后"这种AI腔
   - 说人话，有温度，像在对话
3. 给出3条具体的、今天就能做的行动建议

## 输出格式（严格JSON，不要markdown代码块）
{
  "chapterId": 数字,
  "modernAdvice": "你的解读",
  "actionItems": ["行动1", "行动2", "行动3"]
}`;
}

function parseAIResponse(content: string) {
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    if (
      typeof parsed.chapterId === "number" &&
      typeof parsed.modernAdvice === "string" &&
      Array.isArray(parsed.actionItems)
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
                "你是一位道家智者，精通《道德经》81章。你以老子般的智慧解答人生困惑，语气像有温度的长者，不说AI腔。你总是返回严格的JSON格式。",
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
            modernAdvice: aiResult.modernAdvice,
            actionItems: aiResult.actionItems,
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
    modernAdvice: `《道德经》第${chapter.id}章告诉我们：${chapter.interpretation.slice(0, 120)}...当你放下对特定结果的执着，顺其自然，答案自会浮现。`,
    actionItems: [
      "静心重读这段原文，体会其中的智慧",
      "思考你的问题与本章的关联",
      "把感悟写下来，三天后再看",
    ],
  });
}

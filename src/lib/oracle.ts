/**
 * AI问道 - 智能章节匹配引擎
 * 当无AI接口时使用关键词+语义匹配，保证完整体验
 */

import { chapters, getRandomChapter, type Chapter } from "./chapters";

// 关键词 → 章节ID 映射表（基于道德经核心思想）
const keywordMap: Record<string, number[]> = {
  // 创业/事业
  创业: [2, 9, 22, 41, 63, 64],
  失败: [22, 23, 41, 45, 64, 78],
  事业: [2, 9, 17, 34, 63, 77],
  生意: [9, 22, 36, 63, 64],
  成功: [2, 9, 17, 22, 34, 41, 63],
  放弃: [22, 23, 41, 45, 64],
  坚持: [22, 33, 41, 63, 64],

  // 焦虑/压力
  焦虑: [8, 13, 16, 19, 44, 46],
  担心: [8, 13, 19, 44, 50],
  恐惧: [13, 46, 50, 67, 74],
  压力: [8, 9, 13, 19, 43, 44],
  烦恼: [8, 13, 19, 44, 48],
  不安: [8, 13, 16, 19, 44, 46],
  平静: [16, 19, 26, 45, 55],
  心静: [16, 19, 26, 45],

  // 感情/关系
  感情: [13, 25, 34, 42, 52, 61],
  爱情: [13, 25, 34, 42, 52],
  关系: [13, 25, 34, 39, 42, 61],
  分手: [13, 22, 23, 42, 52],
  婚姻: [13, 25, 34, 42, 61],
  家庭: [8, 25, 28, 39, 52, 54, 61],

  // 财富/金钱
  财富: [9, 19, 44, 46, 53, 77],
  钱: [9, 12, 19, 44, 46, 53],
  穷: [9, 19, 33, 44, 46, 53],
  富有: [9, 19, 33, 44, 53, 77],
  物质: [12, 19, 44, 46, 53],
  贪: [9, 12, 19, 44, 46],

  // 工作/职场
  工作: [2, 8, 11, 17, 34, 63, 77],
  职场: [2, 11, 17, 28, 43, 63],
  同事: [11, 25, 28, 39, 43, 68],
  老板: [17, 28, 34, 39, 58, 66],
  领导: [17, 28, 34, 39, 58, 66],
  管理: [3, 17, 28, 34, 57, 58, 60],

  // 迷茫/方向
  迷茫: [1, 16, 21, 23, 25, 41, 48],
  方向: [1, 16, 21, 25, 41, 48],
  人生: [1, 16, 21, 22, 25, 33, 41, 48, 76],
  意义: [1, 16, 21, 25, 41, 48],
  目标: [1, 9, 21, 25, 33, 63, 64],
  未来: [1, 16, 21, 25, 41, 63, 64],

  // 成长/修身
  成长: [22, 33, 41, 48, 54, 63, 64, 71],
  修身: [8, 10, 15, 22, 26, 33, 38, 54],
  学习: [22, 41, 48, 54, 71],
  进步: [22, 33, 41, 54, 63, 64, 71],
  改变: [22, 23, 25, 36, 40, 42, 48],

  // 健康/生命
  健康: [10, 12, 15, 44, 50, 55, 59],
  身体: [10, 12, 15, 55, 59],
  生病: [13, 22, 23, 50, 55, 71],
  死亡: [33, 50, 55, 76],
  生命: [1, 10, 16, 33, 50, 51, 76],

  // 选择/决策
  选择: [1, 16, 22, 25, 36, 40, 42],
  决定: [1, 16, 22, 25, 36, 40],
  犹豫: [1, 22, 25, 36, 40, 63],
  机会: [1, 9, 22, 36, 40, 73],

  // 自我
  自信: [22, 24, 33, 38, 54, 70],
  自卑: [22, 23, 24, 33, 39],
  孤独: [8, 20, 25, 39, 52, 67],
  快乐: [12, 19, 33, 44, 46, 80],
  幸福: [12, 19, 25, 33, 44, 61, 80],
  自由: [1, 13, 25, 34, 37, 48, 57],
};

// 默认匹配章节（通用智慧）
const defaultChapterIds = [1, 8, 16, 22, 25, 41, 48, 63, 71, 81];

export interface OracleResult {
  chapter: Chapter;
  insight: string;      // 洞见 — 看透问题本质，≤50字
  perspective: string;  // 道理 — 老子视角，≤80字
  question: string;     // 反问 — 让人沉思，不给答案
  quote: string;        // 金句 — 今日一句，可独立分享
  relevance: string;
}

// 每个章节对应的老子式回答（洞见·道理·反问·金句）
const modernAdviceMap: Record<number, {
  insight: string;
  perspective: string;
  question: string;
  quote: string;
}> = {
  1: {
    insight: "你不是在找答案，你是在找自己。",
    perspective: "道不远人。你越分析，越看不清。越安静，越接近。",
    question: "如果这个问题一辈子都没有答案，你还会纠结吗？",
    quote: "放下对答案的执着，答案自会浮现。",
  },
  2: {
    insight: "你怕的不是失败，你怕的是失败后的自己不像自己了。",
    perspective: "没有丑就无所谓美，没有低谷就无所谓高峰。圣人不争，所以天下没人能跟他争。",
    question: "你最在意的那个结果，三年后还重要吗？",
    quote: "不争，故天下莫能与之争。",
  },
  8: {
    insight: "你不是不够强，是你太想变强了。",
    perspective: "水不争，万物却离不开它。柔下来，反而什么都能接住。",
    question: "如果今天什么都不做，天会塌下来吗？",
    quote: "上善若水，水善利万物而不争。",
  },
  9: {
    insight: "你不是缺什么，你是装得太满了。",
    perspective: "杯子满了，再加就溢。人满了，再追就垮。退一步，空间反而更大。",
    question: "你最近一次说'够了'是什么时候？",
    quote: "持而盈之，不如其已。",
  },
  16: {
    insight: "你焦虑的根源，是太久没有安静下来了。",
    perspective: "万物都在生长，但最终都回到根。回到根就是静。静，才能看清什么是真的。",
    question: "上一次你什么都不想，只是呼吸，是什么时候？",
    quote: "致虚极，守静笃。万物并作，吾以观复。",
  },
  22: {
    insight: "你现在的弯曲，恰恰是变强的信号。",
    perspective: "弯曲才能保全，委屈才能伸展。树被风吹弯了，但根扎得更深。",
    question: "如果这次'委屈'是未来的你在帮现在的你，你愿意接受吗？",
    quote: "曲则全，枉则直。",
  },
  25: {
    insight: "你想控制的东西，正在控制你。",
    perspective: "人效法地，地效法天，天效法道，道效法自然。自然从不控制任何东西，但一切都在运行。",
    question: "如果放弃控制这件事，会发生什么？",
    quote: "人法地，地法天，天法道，道法自然。",
  },
  33: {
    insight: "你以为你在跟别人比，其实你是在跟想象中的自己比。",
    perspective: "了解别人是聪明，了解自己是智慧。战胜别人是力量，战胜自己才是真正的强。知足的人，才是真正的富有。",
    question: "你拥有的东西里面，有多少是你真正需要的？",
    quote: "知足者富，强行者有志。",
  },
  41: {
    insight: "你知道了太多，做到了太少。",
    perspective: "最聪明的人听到道，立刻去做。大器需要时间，大象没有形状。真正的好东西，都不会来得太快。",
    question: "你'知道但没做'的那件事，为什么不今天做一点点？",
    quote: "大器晚成，大音希声。",
  },
  48: {
    insight: "你太想'得到'什么，却忘了'丢掉'什么。",
    perspective: "学习是做加法，修道是做减法。一天丢一件不需要的，丢到最后，什么都不用做。",
    question: "如果只能保留三件事，你会保留什么？",
    quote: "为学日益，为道日损。",
  },
  63: {
    insight: "你被'大事'压住了，但大事从来不是一天做成的。",
    perspective: "天下最难的事从最容易的地方开始，天下最大的事从最小的地方开始。千里之行，不是一步跨过去的。",
    question: "你能做的最小一步是什么？就今天。",
    quote: "天下难事必作于易，天下大事必作于细。",
  },
  64: {
    insight: "你看到的'失败'，可能只是半路上的风景。",
    perspective: "合抱的大树从细芽开始，九层高台从一筐土开始。你正在做的事，不必现在就完美。",
    question: "如果三年后的你回头看今天，他会怎么评价你现在的坚持？",
    quote: "千里之行，始于足下。",
  },
  71: {
    insight: "你的困惑，恰恰说明你比大多数人清醒。",
    perspective: "知道自己不知道——这是最高级的智慧。只有愚者才觉得自己什么都知道。",
    question: "你有没有允许自己对某些事说'我不知道'？",
    quote: "知不知，尚矣；不知知，病也。",
  },
  81: {
    insight: "你在找完美的答案，但完美的东西往往不真实。",
    perspective: "真话不漂亮，漂亮的话不真。智者不卖弄，卖弄的不是智者。你不需要完美的方案，你只需要一个让你朝前走的方向。",
    question: "如果'够好'就够了，你现在会做什么？",
    quote: "信言不美，美言不信。",
  },
};

// 生成默认回答（当章节不在映射表中时）
function generateDefaultAdvice(chapter: Chapter): {
  insight: string;
  perspective: string;
  question: string;
  quote: string;
} {
  return {
    insight: "你在问这个问题，说明你已经觉察到了什么。",
    perspective: `老子在第${chapter.id}章说：${chapter.chinese.slice(0, 20)}……这或许和你此刻的问题有关。`,
    question: "如果这个问题反过来问，你会怎么回答？",
    quote: chapter.chinese.slice(0, 24),
  };
}

/**
 * 根据用户问题匹配最相关的章节
 * 基于关键词匹配 + 随机变化避免重复
 */
export function matchChapter(question: string): OracleResult {
  const q = question.toLowerCase().trim();

  // 收集匹配的章节ID
  const matchedIds = new Set<number>();

  // 关键词扫描
  for (const [keyword, ids] of Object.entries(keywordMap)) {
    if (q.includes(keyword)) {
      ids.forEach((id) => matchedIds.add(id));
    }
  }

  // 如果没有命中任何关键词，使用默认章节
  const candidates =
    matchedIds.size > 0 ? Array.from(matchedIds) : defaultChapterIds;

  // 加权随机选择（给排名靠前的更高权重）
  const pickWeighted = (arr: number[]): number => {
    const weights = arr.map((_, i) => arr.length - i); // 递减权重
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    for (let i = 0; i < arr.length; i++) {
      random -= weights[i];
      if (random <= 0) return arr[i];
    }
    return arr[0];
  };

  const chapterId = pickWeighted(candidates);
  const chapter = chapters.find((c) => c.id === chapterId) || getRandomChapter();

  const adviceData = modernAdviceMap[chapter.id] || generateDefaultAdvice(chapter);

  return {
    chapter,
    insight: adviceData.insight,
    perspective: adviceData.perspective,
    question: adviceData.question,
    quote: adviceData.quote,
    relevance: matchedIds.size > 0 ? "高度相关" : "道法自然",
  };
}

/**
 * 根据生活场景类别获取推荐章节列表
 */
export function getScenarioChapters(scenario: string): Chapter[] {
  const ids = keywordMap[scenario] || defaultChapterIds;
  return ids
    .map((id) => chapters.find((c) => c.id === id))
    .filter(Boolean) as Chapter[];
}

/**
 * 获取场景预设问题
 */
export function getScenarioQuestions(scenario: string): string[] {
  const questions: Record<string, string[]> = {
    焦虑: [
      "我最近总是心神不宁，该怎么办？",
      "压力太大，晚上睡不着怎么办？",
      "总是担心还没发生的事，怎么放下？",
    ],
    迷茫: [
      "我不知道自己真正想要什么",
      "感觉人生没有方向怎么办？",
      "怎样找到适合自己的路？",
    ],
    创业: [
      "创业遇到瓶颈，该坚持还是放弃？",
      "合伙人之间出现矛盾怎么办？",
      "项目失败了，我该如何重新开始？",
    ],
    财富: [
      "为什么我总觉得钱不够用？",
      "如何正确看待金钱？",
      "财富和幸福的关系是什么？",
    ],
    工作: [
      "职场关系复杂，该怎么处理？",
      "工作很累但没有成就感怎么办？",
      "该不该换工作？",
    ],
    成长: [
      "如何更好地认识自己？",
      "怎样成为一个更好的人？",
      "如何培养自律的习惯？",
    ],
    家庭: [
      "家人之间关系紧张怎么办？",
      "如何平衡家庭和事业？",
      "怎样教育孩子才是正确的？",
    ],
    感情: [
      "感情中总是患得患失怎么办？",
      "如何处理感情中的矛盾？",
      "要不要继续这段关系？",
    ],
  };

  return questions[scenario] || ["我想听听道的智慧"];
}

/**
 * ============================================================
 * AI 智能问道 — 通过 /api/oracle 调用 Agnes AI
 * ============================================================
 */

/**
 * AI 智能问道（异步，通过服务端 API Route 调用 AI）
 * 失败时自动降级到本地关键词匹配
 */
export async function aiMatchChapter(question: string): Promise<OracleResult> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);

    const response = await fetch("/api/oracle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (response.ok) {
      const data = await response.json();
      if (data.success && data.chapter) {
        return {
          chapter: data.chapter,
          insight: data.insight,
          perspective: data.perspective,
          question: data.question,
          quote: data.quote,
          relevance: data.source === "ai" ? "AI 智慧指引" : "道法自然",
        };
      }
    }
  } catch (err) {
    console.log("🔻 /api/oracle 不可用，降级到本地匹配");
  }

  // 降级：本地关键词匹配
  return matchChapter(question);
}

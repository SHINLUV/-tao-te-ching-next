"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { matchChapter, aiMatchChapter, type OracleResult } from "@/lib/oracle";
import { generateShareCard, downloadCard } from "@/lib/shareCard";

const exampleQuestions = [
  "创业失败怎么办？",
  "我很焦虑怎么办？",
  "如何处理感情问题？",
  "我该继续坚持吗？",
];

// 仪式感动画阶段
type Phase = "idle" | "animating" | "result";

export default function AiOracle() {
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<OracleResult | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!question.trim() || phase === "animating") return;

    setPhase("animating");
    setResult(null);

    // 仪式感延迟 + AI 调用（最小3秒体验）
    const startTime = Date.now();
    const oracleResult = await aiMatchChapter(question);
    const elapsed = Date.now() - startTime;
    if (elapsed < 2800) {
      await new Promise((r) => setTimeout(r, 2800 - elapsed));
    }

    setResult(oracleResult);
    setPhase("result");
  }, [question, phase]);

  const handleReset = () => {
    setQuestion("");
    setPhase("idle");
    setResult(null);
  };

  const handleShare = async () => {
    if (!result) return;
    setIsDownloading(true);
    try {
      const blob = await generateShareCard({
        type: "oracle",
        chineseText: result.chapter.chinese,
        englishText: result.chapter.english,
        chapterNumber: result.chapter.id,
        chapterTitle: result.chapter.chineseTitle,
        interpretation: result.modernAdvice,
      });
      downloadCard(blob, `问道-第${result.chapter.id}章-${result.chapter.chineseTitle}.png`);
    } catch (e) {
      console.error("生成分享卡片失败", e);
    }
    setIsDownloading(false);
  };

  return (
    <section
      id="ai-oracle"
      className="relative min-h-screen bg-black py-32 px-6 overflow-hidden"
    >
      {/* 背景 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,154,138,0.06)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,0,0,0.8)_0%,transparent_50%)]" />

      {/* 浮动光点 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#7a9a8a]/30"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              opacity: [0, 0.5, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3 + Math.random() * 4,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionTitle
          chinese="问道"
          english="Ask the Tao"
          subtitle="以《道德经》的智慧解答人生困惑"
        />

        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -30 }}
              className="max-w-2xl mx-auto"
            >
              {/* 输入框 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="relative group"
              >
                {/* 光晕边框 */}
                <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-transparent via-[#7a9a8a]/20 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative bg-white/[0.02] border border-white/[0.06] rounded-3xl p-8 md:p-12 backdrop-blur-sm group-focus-within:border-[#7a9a8a]/20 transition-all duration-500">
                  {/* 标题 */}
                  <h3 className="text-2xl md:text-3xl text-white/80 text-center mb-3 font-light tracking-[0.1em]">
                    今日有何困惑？
                  </h3>
                  <p className="text-sm text-[#7a9a8a]/40 text-center mb-8 tracking-[0.05em]">
                    以《道德经》的智慧解答人生问题
                  </p>

                  {/* 输入区域 */}
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit();
                      }
                    }}
                    placeholder="写下你的困惑..."
                    rows={3}
                    className="w-full bg-transparent border-none outline-none resize-none text-lg text-white/70 placeholder:text-white/15 text-center leading-relaxed"
                    autoFocus
                  />

                  {/* 提交按钮 */}
                  <div className="flex justify-center mt-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmit}
                      disabled={!question.trim()}
                      className={`px-10 py-3.5 rounded-full text-sm tracking-[0.15em] transition-all duration-500 ${
                        question.trim()
                          ? "bg-white/10 border border-[#7a9a8a]/30 text-[#c4d4c8] hover:bg-white/15 hover:border-[#7a9a8a]/50"
                          : "bg-white/[0.02] border border-white/[0.04] text-white/20"
                      }`}
                    >
                      开始问道
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* 示例问题 */}
              <div className="mt-10">
                <p className="text-xs text-[#7a9a8a]/20 text-center mb-4 tracking-[0.1em] uppercase">
                  或许你想问
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {exampleQuestions.map((q, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setQuestion(q);
                      }}
                      className="px-5 py-2.5 rounded-full text-sm text-[#7a9a8a]/40 border border-white/[0.04] bg-white/[0.01] hover:text-[#c4d4c8] hover:border-[#7a9a8a]/20 hover:bg-white/[0.03] transition-all duration-300"
                    >
                      {q}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* 仪式感动画 */}
          {phase === "animating" && (
            <motion.div
              key="animating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              {/* 云雾聚集 */}
              <div className="relative w-64 h-64 mb-12">
                {/* 外层旋转环 */}
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#7a9a8a]/10"
                  animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                />

                {/* 中层旋转环 - 反向 */}
                <motion.div
                  className="absolute inset-4 rounded-full border border-[#7a9a8a]/15"
                  animate={{ rotate: -360, scale: [1.05, 1, 1.05] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                />

                {/* 云雾粒子 */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-[#7a9a8a]/40"
                    style={{
                      left: "50%",
                      top: "50%",
                    }}
                    animate={{
                      x: [0, Math.cos((i / 12) * Math.PI * 2) * 80],
                      y: [0, Math.sin((i / 12) * Math.PI * 2) * 80],
                      opacity: [0, 0.8, 0],
                      scale: [0, 1.5, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.5,
                      delay: i * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                {/* 中心太极 */}
                <motion.div
                  className="absolute inset-8 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                >
                  <div className="text-5xl opacity-30">☯</div>
                </motion.div>
              </div>

              {/* 文字提示 */}
              <motion.div
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-center"
              >
                <p className="text-lg text-[#7a9a8a]/50 tracking-[0.2em]">
                  正在感应天地之道
                </p>
                <p className="text-xs text-[#7a9a8a]/20 mt-2 tracking-[0.1em]">
                  以你之困惑 · 问道于老子
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* 结果展示 */}
          {phase === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl mx-auto"
            >
              {/* 结果头部 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                  className="text-5xl mb-6"
                >
                  ☯
                </motion.div>
                <p className="text-xs text-[#7a9a8a]/30 tracking-[0.2em] uppercase mb-2">
                  道 为 你 指 引
                </p>
                <p className="text-sm text-[#7a9a8a]/50">
                  &ldquo;{question}&rdquo;
                </p>
              </motion.div>

              {/* 匹配章节卡片 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.04] backdrop-blur-sm mb-6"
              >
                {/* 章节标签 */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full text-xs bg-[#7a9a8a]/10 text-[#7a9a8a]/60 border border-[#7a9a8a]/15">
                    第{result.chapter.id}章
                  </span>
                  <span className="text-sm text-[#c4d4c8]/60">
                    {result.chapter.chineseTitle}
                  </span>
                  <span className="text-xs text-[#7a9a8a]/30 ml-auto">
                    {result.relevance}
                  </span>
                </div>

                {/* 原文 */}
                <div className="mb-8">
                  <p
                    className="text-xl md:text-2xl text-[#c4d4c8] leading-relaxed"
                    style={{ fontFamily: "var(--font-tao), serif" }}
                  >
                    {result.chapter.chinese}
                  </p>
                </div>

                {/* 分隔 */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex-1 h-px bg-[#7a9a8a]/10" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7a9a8a]/30" />
                  <span className="flex-1 h-px bg-[#7a9a8a]/10" />
                </div>

                {/* 白话翻译 */}
                <div className="mb-6">
                  <p className="text-xs text-[#7a9a8a]/30 tracking-[0.1em] mb-2 uppercase">
                    白话
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {result.chapter.interpretation}
                  </p>
                </div>

                {/* 现代解读 */}
                <div className="mb-6">
                  <p className="text-xs text-[#7a9a8a]/30 tracking-[0.1em] mb-2 uppercase">
                    现代解读
                  </p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {result.modernAdvice}
                  </p>
                </div>

                {/* 今日建议 */}
                <div className="mb-4">
                  <p className="text-xs text-[#7a9a8a]/30 tracking-[0.1em] mb-3 uppercase">
                    今日建议
                  </p>
                  <div className="space-y-2">
                    {result.actionItems.map((action, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + i * 0.15 }}
                        className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]"
                      >
                        <span className="text-[#7a9a8a]/50 text-sm mt-0.5">
                          {i + 1}.
                        </span>
                        <span className="text-sm text-white/50">{action}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* 操作按钮 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="flex justify-center gap-4 flex-wrap"
              >
                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-full text-sm bg-white/[0.03] border border-white/[0.06] text-white/50 hover:text-white hover:border-[#7a9a8a]/20 transition-all"
                >
                  再问一次
                </button>
                <button
                  onClick={handleShare}
                  disabled={isDownloading}
                  className="px-8 py-3 rounded-full text-sm bg-white/[0.05] border border-[#7a9a8a]/20 text-[#c4d4c8] hover:bg-[#7a9a8a]/10 hover:border-[#7a9a8a]/40 transition-all disabled:opacity-50"
                >
                  {isDownloading ? "生成中..." : "📤 生成分享卡片"}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

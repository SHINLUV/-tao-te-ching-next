"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { matchChapter, aiMatchChapter, type OracleResult } from "@/lib/oracle";
import { generateShareCard, downloadCard } from "@/lib/shareCard";

const exampleQuestions = [
  "工作没有意义怎么办？",
  "总是焦虑未来，怎么放下？",
  "分手后走不出来怎么办？",
  "不知道该坚持还是放弃",
];

type Phase = "idle" | "animating" | "result";

export default function AiOracle() {
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<OracleResult | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // 从 Hero 传递的问题自动提交
  useEffect(() => {
    const pending = sessionStorage.getItem("pendingOracleQuestion");
    if (pending) {
      sessionStorage.removeItem("pendingOracleQuestion");
      setQuestion(pending);
      const timer = setTimeout(() => {
        doSubmit(pending);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  const doSubmit = useCallback(async (q: string) => {
    if (!q.trim() || phase === "animating") return;

    setPhase("animating");
    setResult(null);

    const startTime = Date.now();
    const oracleResult = await aiMatchChapter(q);
    const elapsed = Date.now() - startTime;
    if (elapsed < 2800) {
      await new Promise((r) => setTimeout(r, 2800 - elapsed));
    }

    setResult(oracleResult);
    setPhase("result");
  }, [phase]);

  const handleSubmit = useCallback(async () => {
    if (!question.trim() || phase === "animating") return;
    await doSubmit(question);
  }, [question, phase, doSubmit]);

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
        type: "quote",
        chineseText: result.quote,
        chapterNumber: result.chapter.id,
        chapterTitle: result.chapter.chineseTitle,
      });
      downloadCard(blob, `问老子-第${result.chapter.id}章.png`);
    } catch (e) {
      console.error("生成分享卡片失败", e);
    }
    setIsDownloading(false);
  };

  return (
    <section
      id="ai-oracle"
      className="relative min-h-screen py-32 px-6 overflow-hidden"
      style={{ background: "#0b0b0a" }}
    >
      {/* 背景 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,154,138,0.04)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,0,0,0.6)_0%,transparent_50%)]" />

      {/* 浮动光点 — 减少到8个，降低科技感 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full bg-[#7a9a8a]/20"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4 + Math.random() * 5,
              delay: Math.random() * 6,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionTitle
          chinese="问道"
          english="Ask the Tao"
          subtitle="你问我答，以道观之"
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
                <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-transparent via-[#7a9a8a]/10 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative card backdrop-blur-sm group-focus-within:border-[#7a9a8a]/20 transition-all duration-500 !p-8 md:!p-12">
                  <h3 className="text-xl md:text-2xl text-[#e8e4df]/80 text-center mb-2 font-light tracking-[0.08em]">
                    你遇到了什么问题？
                  </h3>
                  <p className="text-sm text-[#5e5b56] text-center mb-8">
                    让老子帮你看看
                  </p>

                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit();
                      }
                    }}
                    placeholder="你遇到了什么问题？"
                    rows={3}
                    className="w-full bg-transparent border-none outline-none resize-none text-lg text-[#e8e4df]/70 placeholder:text-[#3a3734] text-center leading-relaxed"
                    autoFocus
                  />

                  <div className="flex justify-center mt-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmit}
                      disabled={!question.trim()}
                      className={
                        question.trim()
                          ? "btn-primary"
                          : "bg-white/[0.02] border border-white/[0.04] text-[#3a3734] px-10 py-3.5 rounded-full text-sm tracking-[0.1em] transition-all duration-500"
                      }
                    >
                      问老子
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* 示例问题 */}
              <div className="mt-10">
                <p className="text-xs text-[#5e5b56] text-center mb-4 tracking-[0.1em] uppercase">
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
                      className="btn-ghost !text-sm !text-[#5e5b56] border border-white/[0.04] hover:!text-[#e8e4df] hover:border-[#7a9a8a]/20"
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
              <div className="relative w-64 h-64 mb-12">
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#7a9a8a]/8"
                  animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-4 rounded-full border border-[#7a9a8a]/10"
                  animate={{ rotate: -360, scale: [1.05, 1, 1.05] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                />
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-[#7a9a8a]/30"
                    style={{ left: "50%", top: "50%" }}
                    animate={{
                      x: [0, Math.cos((i / 12) * Math.PI * 2) * 80],
                      y: [0, Math.sin((i / 12) * Math.PI * 2) * 80],
                      opacity: [0, 0.6, 0],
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
                <motion.div
                  className="absolute inset-8 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                >
                  <div className="text-5xl opacity-20">☯</div>
                </motion.div>
              </div>

              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-center"
              >
                <p className="text-base text-[#7a9a8a]/40 tracking-[0.2em]">
                  正在感应天地之道
                </p>
                <p className="text-xs text-[#5e5b56] mt-2">
                  以你之困惑 · 问道于老子
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* 结果展示 — 老子说 */}
          {phase === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl mx-auto"
            >
              {/* 头部 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full border border-[#7a9a8a]/15 flex items-center justify-center"
                >
                  <span className="text-2xl text-[#7a9a8a]/70">☯</span>
                </motion.div>
                <p className="text-xs text-[#5e5b56] tracking-[0.2em] uppercase mb-2">
                  道 为 你 指 引
                </p>
                <p className="text-sm text-[#96918a] italic">
                  &ldquo;{question}&rdquo;
                </p>
              </motion.div>

              {/* 老子说 主体卡片 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card backdrop-blur-sm mb-6 !p-8 md:!p-10"
              >
                {/* 老子说 标题 */}
                <div className="text-center mb-8">
                  <span
                    className="text-xl text-[#c4d4c8]/30"
                    style={{ fontFamily: "var(--font-tao), serif" }}
                  >
                    老子说
                  </span>
                </div>

                {/* 第一段：洞见 — 大字 */}
                <p className="text-lg md:text-xl text-[#e8e4df]/80 leading-relaxed mb-6 text-center font-light">
                  {result.insight}
                </p>

                {/* 分隔 */}
                <div className="flex items-center gap-3 my-6">
                  <span className="flex-1 h-px bg-white/[0.04]" />
                  <span className="w-1 h-1 bg-[#7a9a8a]/20 rounded-full" />
                  <span className="flex-1 h-px bg-white/[0.04]" />
                </div>

                {/* 第二段：道理 */}
                <p className="text-base text-[#96918a] leading-relaxed mb-6 text-center">
                  {result.perspective}
                </p>

                {/* 第三段：反问 — 沉思卡片 */}
                <div className="card-highlight text-center mb-4">
                  <p className="text-xs text-[#5e5b56] tracking-[0.1em] uppercase mb-3">
                    沉思
                  </p>
                  <p className="text-base text-[#c4d4c8] leading-relaxed font-light italic">
                    {result.question}
                  </p>
                </div>
              </motion.div>

              {/* 今日一句 金句卡片 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="card-highlight mb-6 text-center"
              >
                <p className="text-xs text-[#5e5b56] tracking-[0.1em] uppercase mb-3">
                  今日一句
                </p>
                <p
                  className="text-xl md:text-2xl text-[#c4d4c8] leading-relaxed font-light"
                  style={{ fontFamily: "var(--font-tao), serif" }}
                >
                  {result.quote}
                </p>
              </motion.div>

              {/* 相关章节 */}
              <div className="text-center mb-8">
                <span className="text-xs text-[#5e5b56] tracking-[0.1em] uppercase">
                  相关章节 · 第{result.chapter.id}章 {result.chapter.chineseTitle}
                </span>
              </div>

              {/* 操作按钮 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="flex justify-center gap-4 flex-wrap"
              >
                <button onClick={handleReset} className="btn-secondary">
                  再问老子
                </button>
                <button
                  onClick={handleShare}
                  disabled={isDownloading}
                  className="btn-primary"
                >
                  {isDownloading ? "生成中..." : "📤 分享今日一句"}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

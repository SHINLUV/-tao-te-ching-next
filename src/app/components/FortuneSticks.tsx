"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { drawFortuneStick, type FortuneStick } from "@/lib/fortune";
import { generateShareCard, downloadCard } from "@/lib/shareCard";

type Phase = "idle" | "drawing" | "result";

export default function FortuneSticks() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<FortuneStick | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDraw = async () => {
    setPhase("drawing");
    setResult(null);
    await new Promise((r) => setTimeout(r, 3200));
    const stick = drawFortuneStick();
    setResult(stick);
    setPhase("result");
  };

  const handleReset = () => {
    setPhase("idle");
    setResult(null);
  };

  const handleShare = async () => {
    if (!result) return;
    setIsDownloading(true);
    try {
      const blob = await generateShareCard({
        type: "fortune",
        chineseText: result.text,
        chapterNumber: result.chapter.id,
        chapterTitle: result.chapter.chineseTitle,
        fortuneLevel: result.level,
        interpretation: result.modernInterpretation,
      });
      downloadCard(blob, `灵签-第${result.id}签-${result.name}.png`);
    } catch (e) {
      console.error("生成分享卡片失败", e);
    }
    setIsDownloading(false);
  };

  const levelConfig: Record<string, { color: string; bg: string }> = {
    上上: { color: "#b8a080", bg: "rgba(184,160,128,0.08)" },
    上:   { color: "#7a9a8a", bg: "rgba(122,154,138,0.08)" },
    中:   { color: "#c4d4c8", bg: "rgba(196,212,200,0.06)" },
    下:   { color: "#96918a", bg: "rgba(150,145,138,0.04)" },
  };

  return (
    <section
      id="fortune-sticks"
      className="relative min-h-screen py-32 px-6 overflow-hidden"
      style={{ background: "#0b0b0a" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,154,138,0.03)_0%,transparent_70%)]" />

      <div className="max-w-3xl mx-auto relative z-10">
        <SectionTitle
          chinese="心诚则灵"
          english="Fortune Oracle"
          subtitle="以虔诚之心，求得道家智慧的指引"
        />

        <AnimatePresence mode="wait">
          {/* 初始状态 - 抽签按钮 */}
          {phase === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-16"
            >
              {/* 八卦装饰 */}
              <div className="relative w-40 h-40 mb-12">
                <motion.div
                  className="absolute inset-0 rounded-full border border-[#7a9a8a]/8"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-px h-4 bg-[#7a9a8a]/8"
                      style={{
                        left: "50%", top: "2px",
                        transform: `rotate(${i * 45}deg) translateY(-70px)`,
                        transformOrigin: "center center",
                      }}
                    />
                  ))}
                </motion.div>
                <motion.div
                  className="absolute inset-4 rounded-full border border-[#7a9a8a]/10"
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-8 rounded-full border border-[#7a9a8a]/15"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-4xl opacity-15"
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
                  >
                    ☯
                  </motion.div>
                </div>
              </div>

              <p className="text-sm text-[#5e5b56] text-center max-w-md mb-10 leading-relaxed">
                八十一签，每一签对应《道德经》一章
                <br />
                以虔诚之心求道，以智慧之眼观签
              </p>

              {/* 抽签按钮 — 移除光扫效果 */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDraw}
                className="btn-primary !text-base !tracking-[0.2em] !px-16 !py-4"
              >
                问道抽签
              </motion.button>
            </motion.div>
          )}

          {/* 抽签动画 */}
          {phase === "drawing" && (
            <motion.div
              key="drawing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-20"
            >
              <div className="relative w-72 h-72 mb-12">
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-[#7a9a8a]/10"
                  animate={{
                    rotate: [0, 720], scale: [1, 1.1, 1], opacity: [1, 0.6, 1],
                  }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute inset-8 rounded-full border border-[#7a9a8a]/15"
                  animate={{ rotate: [0, -540], scale: [1, 0.9, 1] }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute inset-16 rounded-full border border-[#7a9a8a]/8"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full bg-[#7a9a8a]"
                    style={{ left: "50%", top: "50%" }}
                    animate={{
                      x: [0, Math.cos((i / 24) * Math.PI * 2) * 120],
                      y: [0, Math.sin((i / 24) * Math.PI * 2) * 120],
                      opacity: [0.8, 0], scale: [1, 0],
                    }}
                    transition={{ duration: 2.5, delay: i * 0.08, ease: "easeOut" }}
                  />
                ))}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 1080] }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                    className="text-6xl opacity-15"
                  >
                    ☯
                  </motion.div>
                </div>
              </div>

              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-center"
              >
                <p className="text-base text-[#7a9a8a]/40 tracking-[0.2em]">
                  八卦转动 · 道启灵签
                </p>
                <p className="text-xs text-[#5e5b56] mt-2">心诚则灵</p>
              </motion.div>
            </motion.div>
          )}

          {/* 签文结果 */}
          {phase === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 80 }}
                className="text-center mb-8"
              >
                <motion.div
                  className="inline-flex items-center gap-3 px-6 py-2 rounded-full text-sm tracking-[0.2em]"
                  style={{
                    background: levelConfig[result.level].bg,
                    color: levelConfig[result.level].color,
                    border: `1px solid ${levelConfig[result.level].color}20`,
                  }}
                >
                  <span>✦</span>
                  {result.level}
                  <span>✦</span>
                </motion.div>
                <h3 className="text-2xl text-[#c4d4c8] mt-4 tracking-[0.15em]">
                  {result.name}
                </h3>
              </motion.div>

              {/* 签文卡片 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card backdrop-blur-sm mb-6 !p-8 md:!p-10"
              >
                <div className="mb-8 text-center">
                  <p className="text-xs text-[#5e5b56] tracking-[0.15em] uppercase mb-4">
                    签 文
                  </p>
                  <p
                    className="text-xl md:text-2xl text-[#c4d4c8] leading-relaxed"
                    style={{ fontFamily: "var(--font-tao), serif" }}
                  >
                    {result.text}
                  </p>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <span className="flex-1 h-px bg-white/[0.04]" />
                  <span className="text-xs text-[#5e5b56]">✧</span>
                  <span className="flex-1 h-px bg-white/[0.04]" />
                </div>

                <div className="mb-6">
                  <p className="text-xs text-[#5e5b56] tracking-[0.1em] mb-2 uppercase">签 意</p>
                  <p className="text-sm text-[#96918a] leading-relaxed">{result.meaning}</p>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-[#5e5b56] tracking-[0.1em] mb-2 uppercase">对应章节</p>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs bg-[#7a9a8a]/8 text-[#7a9a8a]/50 border border-[#7a9a8a]/10">
                      第{result.chapter.id}章
                    </span>
                    <span className="text-sm text-[#c4d4c8]/50">
                      {result.chapter.chineseTitle}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-[#5e5b56] tracking-[0.1em] mb-2 uppercase">现代解释</p>
                  <p className="text-sm text-[#96918a]/80 leading-relaxed">{result.modernInterpretation}</p>
                </div>

                <div>
                  <p className="text-xs text-[#5e5b56] tracking-[0.1em] mb-2 uppercase">建议</p>
                  <p className="text-sm text-[#96918a]/80 leading-relaxed p-4 card">
                    {result.advice}
                  </p>
                </div>
              </motion.div>

              {/* 操作按钮 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex justify-center gap-4 flex-wrap"
              >
                <button onClick={handleReset} className="btn-secondary">
                  再抽一签
                </button>
                <button
                  onClick={() => {
                    if (result) {
                      navigator.clipboard.writeText(
                        `【${result.name}】${result.level}\n\n${result.text}\n\n—— 《道德经》第${result.chapter.id}章 · ${result.chapter.chineseTitle}\n\n#道德经 #道家灵签`
                      );
                    }
                  }}
                  className="btn-secondary"
                >
                  📋 复制签文
                </button>
                <button
                  onClick={handleShare}
                  disabled={isDownloading}
                  className="btn-primary"
                >
                  {isDownloading ? "生成中..." : "📤 生成分享海报"}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

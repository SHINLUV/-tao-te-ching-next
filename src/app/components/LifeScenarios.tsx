"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { matchChapter, aiMatchChapter, getScenarioQuestions, type OracleResult } from "@/lib/oracle";
import { generateShareCard, downloadCard } from "@/lib/shareCard";

const scenarios = [
  { id: "焦虑", icon: "🌊", label: "焦虑", english: "Anxiety", description: "内心不安，无法平静" },
  { id: "创业", icon: "🌱", label: "创业", english: "Startup", description: "创业路上的困惑与抉择" },
  { id: "财富", icon: "💎", label: "财富", english: "Wealth", description: "关于金钱、价值与富足" },
  { id: "工作", icon: "🏔️", label: "工作", english: "Career", description: "职场与事业的迷茫" },
  { id: "成长", icon: "🌳", label: "成长", english: "Growth", description: "自我认知与提升" },
  { id: "家庭", icon: "🏡", label: "家庭", english: "Family", description: "家人关系与责任" },
  { id: "感情", icon: "💫", label: "感情", english: "Love", description: "情感中的困惑" },
  { id: "迷茫", icon: "🌫️", label: "迷茫", english: "Lost", description: "不知前路何方" },
];

export default function LifeScenarios() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [result, setResult] = useState<OracleResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleSelectScenario = (scenarioId: string) => {
    setSelectedScenario(scenarioId);
    setSelectedQuestion(null);
    setResult(null);
  };

  const handleSelectQuestion = async (question: string) => {
    setSelectedQuestion(question);
    setIsLoading(true);
    setResult(null);

    const startTime = Date.now();
    const oracleResult = await aiMatchChapter(question);
    const elapsed = Date.now() - startTime;
    if (elapsed < 1800) {
      await new Promise((r) => setTimeout(r, 1800 - elapsed));
    }

    setResult(oracleResult);
    setIsLoading(false);
  };

  const handleReset = () => {
    setSelectedScenario(null);
    setSelectedQuestion(null);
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
        interpretation: result.insight,
      });
      downloadCard(blob, `问道-第${result.chapter.id}章-${result.chapter.chineseTitle}.png`);
    } catch (e) {
      console.error("生成分享卡片失败", e);
    }
    setIsDownloading(false);
  };

  const scenarioQuestions = selectedScenario
    ? getScenarioQuestions(selectedScenario)
    : [];

  return (
    <section
      id="life-scenarios"
      className="relative min-h-screen py-32 px-6 overflow-hidden"
      style={{ background: "#0b0b0a" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(122,154,138,0.03)_0%,transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          chinese="人生场景"
          english="Life Scenarios"
          subtitle="选择你最关心的话题，道自会给你答案"
        />

        {/* 场景选择网格 */}
        {!selectedScenario && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {scenarios.map((scenario, i) => (
              <motion.button
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectScenario(scenario.id)}
                className="card text-left !p-5"
              >
                <span className="text-3xl mb-4 block">{scenario.icon}</span>
                <h3 className="text-base text-[#e8e4df]/70 mb-1">{scenario.label}</h3>
                <p className="text-xs text-[#5e5b56]">{scenario.english}</p>
                <p className="text-xs text-[#96918a]/50 mt-2">{scenario.description}</p>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* 选中场景后的问题选择 */}
        <AnimatePresence mode="wait">
          {selectedScenario && !selectedQuestion && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-xl mx-auto"
            >
              <button
                onClick={handleReset}
                className="btn-ghost text-sm mb-8"
              >
                ← 回到所有场景
              </button>

              <div className="text-center mb-10">
                <span className="text-4xl block mb-3">
                  {scenarios.find((s) => s.id === selectedScenario)?.icon}
                </span>
                <h3 className="text-xl text-[#e8e4df]/70 mb-2">
                  {selectedScenario}
                </h3>
                <p className="text-sm text-[#5e5b56]">
                  选择一个问题，让《道德经》为你指引
                </p>
              </div>

              <div className="space-y-3">
                {scenarioQuestions.map((q, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectQuestion(q)}
                    className="w-full p-4 card text-left text-sm text-[#96918a] hover:text-[#c4d4c8]"
                  >
                    {q}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* 加载动画 */}
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-16"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                className="w-12 h-12 rounded-full border border-[#7a9a8a]/10 border-t-[#7a9a8a]/30 mb-6"
              />
              <p className="text-sm text-[#5e5b56]">问道中...</p>
            </motion.div>
          )}

          {/* 结果展示 */}
          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <button
                onClick={() => {
                  setSelectedQuestion(null);
                  setResult(null);
                }}
                className="btn-ghost text-sm mb-8"
              >
                ← 换一个问题
              </button>

              {/* 结果卡片 */}
              <div className="card backdrop-blur-sm mb-6 !p-8 md:!p-10">
                <div className="flex items-center gap-3 mb-8">
                  <span className="px-3 py-1 rounded-full text-xs bg-[#7a9a8a]/8 text-[#7a9a8a]/50 border border-[#7a9a8a]/10">
                    第{result.chapter.id}章
                  </span>
                  <span className="text-sm text-[#c4d4c8]/50">
                    {result.chapter.chineseTitle}
                  </span>
                </div>

                <p
                  className="text-xl md:text-2xl text-[#c4d4c8] leading-relaxed mb-8"
                  style={{ fontFamily: "var(--font-tao), serif" }}
                >
                  {result.chapter.chinese}
                </p>

                <div className="flex items-center gap-3 mb-6">
                  <span className="flex-1 h-px bg-white/[0.04]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7a9a8a]/20" />
                  <span className="flex-1 h-px bg-white/[0.04]" />
                </div>

                <p className="text-sm text-[#96918a] leading-relaxed mb-4 text-center">
                  {result.insight}
                </p>
                <p className="text-sm text-[#96918a]/70 leading-relaxed mb-6 text-center">
                  {result.perspective}
                </p>

                <div className="card-highlight text-center mb-4">
                  <p className="text-xs text-[#5e5b56] mb-2">沉思</p>
                  <p className="text-sm text-[#c4d4c8]/80 italic">{result.question}</p>
                </div>

                <p
                  className="text-base text-[#c4d4c8] leading-relaxed mb-4 text-center font-light"
                  style={{ fontFamily: "var(--font-tao), serif" }}
                >
                  {result.quote}
                </p>
              </div>

              {/* 按钮 */}
              <div className="flex justify-center gap-4 flex-wrap">
                <button
                  onClick={() => { setSelectedQuestion(null); setResult(null); }}
                  className="btn-secondary"
                >
                  再问一个问题
                </button>
                <button onClick={handleReset} className="btn-secondary">
                  回到所有场景
                </button>
                <button
                  onClick={handleShare}
                  disabled={isDownloading}
                  className="btn-primary"
                >
                  {isDownloading ? "生成中..." : "📤 生成分享卡片"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

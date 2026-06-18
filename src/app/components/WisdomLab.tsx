"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { getRandomChapter } from "@/lib/chapters";
import type { Chapter } from "@/lib/chapters";

const concerns = [
  { id: "anxiety", icon: "🌊", label: "焦虑", english: "Anxiety", description: "心浮气躁，不得安宁" },
  { id: "confusion", icon: "🌫️", label: "迷茫", english: "Confusion", description: "不知前路何方" },
  { id: "startup", icon: "🌱", label: "创业", english: "Startup", description: "创业路上的困惑" },
  { id: "wealth", icon: "💎", label: "财富", english: "Wealth", description: "关于金钱与价值" },
  { id: "love", icon: "💫", label: "感情", english: "Relationships", description: "情感中的困惑" },
  { id: "career", icon: "🏔️", label: "工作", english: "Career", description: "职场中的迷茫" },
];

const encouragements = [
  "万物并作，吾以观复 — 静下心来，答案自会浮现",
  "上善若水，水善利万物而不争 — 像水一样柔韧",
  "大器晚成 — 最好的东西需要时间",
  "知足者富 — 你已经拥有很多",
  "反者道之动 — 困难的背面就是机会",
  "道法自然 — 顺其自然，不必强求",
  "柔弱胜刚强 — 温柔也是一种力量",
  "千里之行，始于足下 — 迈出第一步就好",
];

export default function WisdomLab() {
  const [selectedConcern, setSelectedConcern] = useState<string | null>(null);
  const [result, setResult] = useState<{ chapter: Chapter; encouragement: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelect = async (concernId: string) => {
    setSelectedConcern(concernId);
    setIsLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1200));
    const chapter = getRandomChapter();
    const encouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
    setResult({ chapter, encouragement });
    setIsLoading(false);
  };

  return (
    <section
      id="wisdom-lab"
      className="relative min-h-screen py-32 px-6"
      style={{ background: "#0b0b0a" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,154,138,0.03)_0%,transparent_70%)]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionTitle
          chinese="道家智慧实验室"
          english="Wisdom Oracle"
          subtitle="选择一个你关心的话题，让《道德经》为你指引方向"
        />

        {!result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {concerns.map((concern, i) => (
              <motion.button
                key={concern.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelect(concern.id)}
                disabled={isLoading}
                className={`p-6 text-left transition-all duration-300 card ${
                  selectedConcern === concern.id
                    ? "!border-[#7a9a8a]/25 !bg-[#7a9a8a]/5"
                    : ""
                } ${isLoading && selectedConcern !== concern.id ? "opacity-30" : ""}`}
              >
                <span className="text-3xl mb-3 block">{concern.icon}</span>
                <h3 className="text-lg text-[#e8e4df]/70 mb-1">{concern.label}</h3>
                <p className="text-xs text-[#5e5b56]">{concern.english}</p>
                <p className="text-xs text-[#96918a]/50 mt-2">{concern.description}</p>
              </motion.button>
            ))}
          </motion.div>
        )}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="w-16 h-16 rounded-full border-2 border-[#7a9a8a]/10 border-t-[#7a9a8a]/40 mb-6"
            />
            <p className="text-sm text-[#5e5b56]">正在感应天地之道...</p>
          </motion.div>
        )}

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                className="text-6xl mb-8"
              >
                ☯
              </motion.div>

              <div className="max-w-xl mx-auto mb-10 card !p-8">
                <span className="text-xs text-[#5e5b56] tracking-[0.2em] uppercase">
                  《道德经》为你指引
                </span>
                <h3 className="text-2xl md:text-3xl text-[#c4d4c8] mt-3 mb-4 font-bold">
                  第{result.chapter.id}章 · {result.chapter.chineseTitle}
                </h3>
                <p className="text-lg text-[#e8e4df]/70 leading-relaxed">
                  {result.chapter.chinese}
                </p>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-base text-[#7a9a8a]/50 italic mb-10"
              >
                {result.encouragement}
              </motion.p>

              <button
                onClick={() => { setResult(null); setSelectedConcern(null); }}
                className="btn-secondary"
              >
                再问一次
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

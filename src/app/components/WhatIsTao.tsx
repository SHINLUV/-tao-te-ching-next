"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";

const characters = [
  {
    char: "道",
    pinyin: "Dào",
    description:
      "宇宙运行的根本规律。不可言说、不可定义，却孕育天地万物。它是万物之源，也是万物之归。",
  },
  {
    char: "德",
    pinyin: "Dé",
    description:
      "顺应道之后的自然呈现。不是刻意的品德，而是与道合一后的自然流露。道赋予生命，德滋养生命。",
  },
  {
    char: "无",
    pinyin: "Wú",
    description:
      "不是虚无，而是无限的可能性。正如杯子因为中空才能盛水，房间因为空旷才能住人。无是有的源头。",
  },
  {
    char: "为",
    pinyin: "Wéi",
    description:
      "无为不是不作为，而是不违背自然规律的作为。像水往低处流，不是努力的结果，而是自然如此。",
  },
  {
    char: "自然",
    pinyin: "Zìrán",
    description:
      "万物本来的样子。道的最根本属性——自己如此、本该如此。人法地、地法天、天法道、道法自然。",
  },
];

export default function WhatIsTao() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="what-is-tao"
      className="relative min-h-screen bg-black py-32 px-6"
    >
      {/* 背景星空 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,154,138,0.03)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          chinese="什么是道"
          english="What is the Tao"
          subtitle="鼠标悬浮于每个字，感受道的深意"
        />

        {/* 五个大字 */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-24">
          {characters.map((item, i) => (
            <motion.div
              key={item.char}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              className="relative cursor-default"
            >
              <motion.span
                className="block text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-[#c4d4c8] to-[#7a9a8a] transition-all duration-500"
                style={{
                  fontFamily: "var(--font-tao), serif",
                  filter:
                    activeIndex === i
                      ? "drop-shadow(0 0 30px rgba(122,154,138,0.5))"
                      : "none",
                }}
                animate={{
                  scale: activeIndex === i ? 1.15 : 1,
                  y: activeIndex === i ? -8 : 0,
                }}
              >
                {item.char}
              </motion.span>
              <span className="block text-center text-xs text-[#7a9a8a]/40 mt-2 tracking-wider">
                {item.pinyin}
              </span>
            </motion.div>
          ))}
        </div>

        {/* 解释面板 */}
        <AnimatePresence mode="wait">
          {activeIndex !== null && (
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="max-w-2xl mx-auto overflow-hidden"
            >
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.04] backdrop-blur-sm">
                <p className="text-base md:text-lg text-[#c4d4c8]/80 leading-relaxed">
                  {characters[activeIndex].description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

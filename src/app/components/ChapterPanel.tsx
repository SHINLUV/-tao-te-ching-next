"use client";

import { motion } from "framer-motion";
import type { Chapter } from "@/lib/chapters";

interface ChapterPanelProps {
  chapter: Chapter;
  onClose: () => void;
  onRandom: () => void;
}

export default function ChapterPanel({
  chapter,
  onClose,
  onRandom,
}: ChapterPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* 遮罩 */}
      <div className="absolute inset-0 bg-[#0b0b0a]/85 backdrop-blur-md" />

      {/* 内容 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto card !p-8 md:!p-12"
      >
        {/* 章节号 */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#e8e4df] to-[#7a9a8a]">
            {chapter.id}
          </span>
          <div>
            <h2 className="text-xl md:text-2xl text-[#e8e4df]/90">
              {chapter.chineseTitle}
            </h2>
            <p className="text-sm text-[#5e5b56]">{chapter.category}</p>
          </div>
        </div>

        {/* 中文原文 */}
        <blockquote className="mb-8 p-6 card-highlight border-l-2 border-l-[#7a9a8a]/25">
          <p className="text-lg md:text-xl leading-relaxed text-[#c4d4c8]/80 font-light">
            {chapter.chinese}
          </p>
        </blockquote>

        {/* 英文翻译 */}
        <div className="mb-8 p-6 card">
          <p className="text-sm md:text-base leading-relaxed text-[#96918a] italic">
            {chapter.english}
          </p>
        </div>

        {/* 白话解读 */}
        <div className="mb-8">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#5e5b56] mb-3">
            现代解读
          </h3>
          <p className="text-sm md:text-base leading-relaxed text-[#96918a]">
            {chapter.interpretation}
          </p>
        </div>

        {/* 标签 */}
        <div className="flex flex-wrap gap-2 mb-8">
          {chapter.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs bg-[#7a9a8a]/8 text-[#7a9a8a]/50 border border-[#7a9a8a]/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-3">
          <button onClick={onRandom} className="btn-secondary">
            随机下一章
          </button>
          <button onClick={onClose} className="btn-ghost">
            关闭
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

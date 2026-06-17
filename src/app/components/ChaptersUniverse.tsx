"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { chapters, categories, searchChapters } from "@/lib/chapters";
import type { Chapter } from "@/lib/chapters";
import ChapterPanel from "./ChapterPanel";

export default function ChaptersUniverse() {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("全部");
  const [randomMode, setRandomMode] = useState(false);

  const filteredChapters = useMemo(() => {
    let result = chapters;
    if (searchQuery) {
      result = searchChapters(searchQuery);
    }
    if (activeCategory !== "全部") {
      result = result.filter((c) => c.category === activeCategory);
    }
    return result;
  }, [searchQuery, activeCategory]);

  const handleRandom = () => {
    setRandomMode(true);
    const random = chapters[Math.floor(Math.random() * chapters.length)];
    setTimeout(() => {
      setSelectedChapter(random);
      setRandomMode(false);
    }, 600);
  };

  return (
    <section
      id="chapters-universe"
      className="relative min-h-screen bg-[#020405] py-32 px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,154,138,0.04)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle
          chinese="八十一章"
          english="81 Chapters of Wisdom"
          subtitle="每颗星球蕴藏一章智慧，点击探索"
        />

        {/* 搜索和控制栏 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-3 justify-center mb-16"
        >
          {/* 搜索 */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索章节..."
              className="w-48 md:w-64 px-5 py-2.5 bg-white/[0.03] border border-white/[0.06] rounded-full text-sm text-white/70 placeholder:text-white/20 focus:outline-none focus:border-[#7a9a8a]/40 transition-all"
            />
          </div>

          {/* 分类过滤 */}
          {["全部", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#7a9a8a]/15 border-[#7a9a8a]/40 text-[#c4d4c8]"
                  : "bg-white/[0.02] border-white/[0.04] text-white/40 hover:text-white/70"
              } border`}
            >
              {cat}
            </button>
          ))}

          {/* 随机阅读 */}
          <button
            onClick={handleRandom}
            className="px-6 py-2.5 rounded-full text-sm bg-white/[0.04] border border-white/[0.08] text-[#c4d4c8]/70 hover:text-white hover:border-[#7a9a8a]/30 transition-all"
          >
            {randomMode ? "..." : "✨ 随机"}
          </button>
        </motion.div>

        {/* 章节星球 */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-3 md:gap-4">
          {filteredChapters.map((chapter, i) => (
            <motion.button
              key={chapter.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.02 }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedChapter(chapter)}
              className="aspect-square rounded-full bg-white/[0.03] border border-white/[0.05] flex flex-col items-center justify-center gap-1 hover:bg-white/[0.06] hover:border-[#7a9a8a]/25 transition-all duration-300 group"
            >
              <span className="text-lg md:text-xl font-bold text-[#7a9a8a]/50 group-hover:text-[#c4d4c8]/80 transition-colors">
                {chapter.id}
              </span>
              <span className="text-[10px] text-white/20 group-hover:text-white/40 transition-colors">
                {chapter.chineseTitle}
              </span>
            </motion.button>
          ))}
        </div>

        {filteredChapters.length === 0 && (
          <p className="text-center text-white/20 mt-16">
            未找到匹配章节，请尝试其他关键词
          </p>
        )}
      </div>

      {/* 章节详情面板 */}
      <AnimatePresence>
        {selectedChapter && (
          <ChapterPanel
            chapter={selectedChapter}
            onClose={() => setSelectedChapter(null)}
            onRandom={handleRandom}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

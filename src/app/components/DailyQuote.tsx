"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { chapters } from "@/lib/chapters";
import type { Chapter } from "@/lib/chapters";
import SectionTitle from "./shared/SectionTitle";

export default function DailyQuote() {
  const [quote, setQuote] = useState<{
    text: string;
    chapter: Chapter;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const generateQuote = () => {
    const chapter = chapters[Math.floor(Math.random() * chapters.length)];
    // 取第一句作为金句
    const firstSentence = chapter.chinese.split("。")[0] + "。";
    setQuote({ text: firstSentence, chapter });
    setCopied(false);
  };

  useEffect(() => {
    generateQuote();
  }, []);

  const handleCopy = async () => {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(
        `${quote.text}\n\n—— 《道德经》第${quote.chapter.id}章 · ${quote.chapter.chineseTitle}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleShare = async () => {
    if (!quote) return;
    const shareText = `${quote.text}\n\n—— 《道德经》第${quote.chapter.id}章\n\n#道德经 #TaoTeChing`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "今日道",
          text: shareText,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // fallback
    }
  };

  if (!quote) return null;

  return (
    <section
      id="daily-quote"
      className="relative min-h-screen bg-black py-32 px-6 flex items-center"
    >
      {/* 动态水墨扩散背景 */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
            ease: "easeInOut",
          }}
        >
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(122,154,138,0.15)_0%,transparent_60%)] blur-3xl" />
        </motion.div>
        <motion.div
          className="absolute top-[30%] left-[20%] w-[500px] h-[500px]"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: "easeInOut",
          }}
        >
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(196,212,200,0.1)_0%,transparent_60%)] blur-3xl" />
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <SectionTitle
          chinese="每日一句"
          english="Tao of the Day"
          subtitle="让道德经的智慧，陪伴你每一天"
        />

        {/* 金句卡片 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={quote.chapter.id + quote.text}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="p-10 md:p-16 rounded-3xl bg-white/[0.02] border border-white/[0.04] backdrop-blur-sm"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-2xl md:text-3xl lg:text-4xl text-[#c4d4c8] leading-relaxed mb-8 font-light"
              style={{ fontFamily: "var(--font-tao), serif" }}
            >
              {quote.text}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-4"
            >
              <span className="w-8 h-px bg-[#7a9a8a]/30" />
              <span className="text-sm text-[#7a9a8a]/50">
                《道德经》第{quote.chapter.id}章 · {quote.chapter.chineseTitle}
              </span>
              <span className="w-8 h-px bg-[#7a9a8a]/30" />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* 操作按钮 */}
        <div className="flex justify-center gap-4 mt-12">
          <button
            onClick={generateQuote}
            className="px-8 py-3 rounded-full text-sm bg-white/[0.03] border border-white/[0.06] text-white/60 hover:text-white hover:border-[#7a9a8a]/30 transition-all"
          >
            ✨ 再来一句
          </button>
          <button
            onClick={handleCopy}
            className="px-8 py-3 rounded-full text-sm bg-white/[0.03] border border-white/[0.06] text-white/60 hover:text-white hover:border-[#7a9a8a]/30 transition-all"
          >
            {copied ? "✓ 已复制" : "📋 复制"}
          </button>
          <button
            onClick={handleShare}
            className="px-8 py-3 rounded-full text-sm bg-white/[0.03] border border-white/[0.06] text-white/60 hover:text-white hover:border-[#7a9a8a]/30 transition-all"
          >
            📤 分享
          </button>
        </div>
      </div>
    </section>
  );
}

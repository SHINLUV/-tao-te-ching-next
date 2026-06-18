"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { chapters } from "@/lib/chapters";
import type { Chapter } from "@/lib/chapters";
import SectionTitle from "./shared/SectionTitle";
import { generateShareCard, downloadCard } from "@/lib/shareCard";

export default function DailyQuote() {
  const [quote, setQuote] = useState<{ text: string; chapter: Chapter } | null>(null);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const generateQuote = () => {
    const chapter = chapters[Math.floor(Math.random() * chapters.length)];
    const firstSentence = chapter.chinese.split("。")[0] + "。";
    setQuote({ text: firstSentence, chapter });
    setCopied(false);
  };

  useEffect(() => { generateQuote(); }, []);

  const handleCopy = async () => {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(
        `${quote.text}\n\n—— 《道德经》第${quote.chapter.id}章 · ${quote.chapter.chineseTitle}\n\n#道德经 #TaoTeChing`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleShare = async () => {
    if (!quote) return;
    const shareText = `${quote.text}\n\n—— 《道德经》第${quote.chapter.id}章\n\n#道德经 #TaoTeChing`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "每日道语", text: shareText });
      } else {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {}
  };

  const handleGenerateCard = async () => {
    if (!quote) return;
    setIsDownloading(true);
    try {
      const blob = await generateShareCard({
        type: "daily",
        chineseText: quote.text,
        englishText: quote.chapter.english.split(".")[0] + ".",
        chapterNumber: quote.chapter.id,
        chapterTitle: quote.chapter.chineseTitle,
        interpretation: quote.chapter.interpretation.slice(0, 120) + "...",
      });
      downloadCard(blob, `每日道语-第${quote.chapter.id}章-${quote.chapter.chineseTitle}.png`);
    } catch (e) {
      console.error("生成分享卡片失败", e);
    }
    setIsDownloading(false);
  };

  if (!quote) return null;

  return (
    <section
      id="daily-quote"
      className="relative min-h-screen py-32 px-6 flex items-center"
      style={{ background: "#0b0b0a" }}
    >
      {/* 动态水墨扩散背景 */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.05, 0.03] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        >
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(122,154,138,0.1)_0%,transparent_60%)] blur-3xl" />
        </motion.div>
        <motion.div
          className="absolute top-[30%] left-[20%] w-[500px] h-[500px]"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.02, 0.04, 0.02] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        >
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(196,212,200,0.08)_0%,transparent_60%)] blur-3xl" />
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <SectionTitle
          chinese="每日道语"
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
            className="card backdrop-blur-sm !p-10 md:!p-16"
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
              className="flex items-center justify-center gap-4 mb-4"
            >
              <span className="w-8 h-px bg-white/[0.06]" />
              <span className="text-sm text-[#5e5b56]">
                《道德经》第{quote.chapter.id}章 · {quote.chapter.chineseTitle}
              </span>
              <span className="w-8 h-px bg-white/[0.06]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-xs text-[#5e5b56] max-w-md mx-auto leading-relaxed"
            >
              {quote.chapter.interpretation.slice(0, 100)}...
            </motion.p>
          </motion.div>
        </AnimatePresence>

        {/* 操作按钮 */}
        <div className="flex justify-center gap-4 mt-12 flex-wrap">
          <button onClick={generateQuote} className="btn-secondary">
            ✨ 再来一句
          </button>
          <button onClick={handleCopy} className="btn-secondary">
            {copied ? "✓ 已复制" : "📋 复制"}
          </button>
          <button onClick={handleShare} className="btn-secondary">
            📤 分享
          </button>
          <button
            onClick={handleGenerateCard}
            disabled={isDownloading}
            className="btn-primary"
          >
            {isDownloading ? "生成中..." : "🖼️ 生成海报"}
          </button>
        </div>
      </div>
    </section>
  );
}

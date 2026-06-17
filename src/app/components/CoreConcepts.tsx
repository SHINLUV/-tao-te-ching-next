"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { concepts } from "@/lib/concepts";
import type { Concept } from "@/lib/concepts";

const conceptIcons: Record<string, string> = {
  dao: "☯",
  de: "⚘",
  "wu-wei": "☯",
  "soft-hard": "☬",
  "tian-ren-he-yi": "☯",
};

function ConceptDetail({ concept }: { concept: Concept }) {
  const tabs = [
    { key: "classicQuote", label: "经典原文" },
    { key: "modernCase", label: "现代案例" },
    { key: "businessCase", label: "商业案例" },
    { key: "lifeCase", label: "人生案例" },
  ] as const;

  const [activeTab, setActiveTab] = useState<string>("classicQuote");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="mt-12 p-8 rounded-3xl bg-white/[0.02] border border-white/[0.04]"
    >
      <div className="flex gap-3 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-full text-xs transition-all ${
              activeTab === tab.key
                ? "bg-[#7a9a8a]/15 text-[#c4d4c8] border border-[#7a9a8a]/30"
                : "text-white/30 hover:text-white/60"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "classicQuote" && (
            <blockquote className="border-l-2 border-[#7a9a8a]/30 pl-6 py-2">
              <p className="text-lg text-[#c4d4c8]/90 leading-relaxed">
                {concept.classicQuote}
              </p>
            </blockquote>
          )}
          {activeTab === "modernCase" && (
            <p className="text-sm text-white/70 leading-relaxed">
              {concept.modernCase}
            </p>
          )}
          {activeTab === "businessCase" && (
            <p className="text-sm text-white/70 leading-relaxed">
              {concept.businessCase}
            </p>
          )}
          {activeTab === "lifeCase" && (
            <p className="text-sm text-white/70 leading-relaxed">
              {concept.lifeCase}
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

export default function CoreConcepts() {
  const [activeConcept, setActiveConcept] = useState<Concept | null>(null);

  return (
    <section
      id="core-concepts"
      className="relative min-h-screen bg-black py-32 px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(122,154,138,0.04)_0%,transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          chinese="道家核心"
          english="Core Principles"
          subtitle="点击每个圆环，探索道的智慧"
        />

        {/* 五个发光圆环 */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {concepts.map((concept, i) => (
            <motion.button
              key={concept.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setActiveConcept(
                  activeConcept?.id === concept.id ? null : concept
                )
              }
              className="group relative"
            >
              {/* 光晕 */}
              <div
                className={`absolute inset-0 rounded-full blur-2xl transition-all duration-500 ${
                  activeConcept?.id === concept.id
                    ? "bg-[#7a9a8a]/20 scale-125"
                    : "bg-[#7a9a8a]/5 group-hover:bg-[#7a9a8a]/10"
                }`}
              />

              {/* 圆环 */}
              <div
                className={`relative w-32 h-32 md:w-40 md:h-40 rounded-full flex flex-col items-center justify-center border transition-all duration-500 ${
                  activeConcept?.id === concept.id
                    ? "border-[#7a9a8a]/50 bg-white/[0.04] scale-110"
                    : "border-white/[0.06] bg-white/[0.01] group-hover:border-[#7a9a8a]/25"
                }`}
              >
                <span className="text-2xl mb-1 opacity-50">
                  {conceptIcons[concept.id]}
                </span>
                <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-[#7a9a8a]">
                  {concept.chinese}
                </span>
                <span className="text-[10px] text-[#7a9a8a]/40 mt-1 tracking-wider">
                  {concept.english}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* 详情展开 */}
        <AnimatePresence>
          {activeConcept && <ConceptDetail concept={activeConcept} />}
        </AnimatePresence>
      </div>
    </section>
  );
}

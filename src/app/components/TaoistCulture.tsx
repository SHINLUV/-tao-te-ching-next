"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { mountains } from "@/lib/mountains";
import type { Mountain } from "@/lib/mountains";

function MountainCard({ mountain }: { mountain: Mountain }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      layout
      onClick={() => setIsExpanded(!isExpanded)}
      className="group cursor-pointer relative"
      whileHover={{ y: -8 }}
    >
      {/* 云雾悬浮 */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-full h-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute top-0 left-1/4 w-24 h-6 bg-white/[0.03] rounded-full blur-xl" />
        <div className="absolute top-2 left-1/3 w-20 h-4 bg-white/[0.04] rounded-full blur-lg" />
        <div className="absolute top-1 right-1/4 w-16 h-5 bg-white/[0.03] rounded-full blur-xl" />
      </div>

      <div
        className={`p-6 rounded-3xl border transition-all duration-500 ${
          isExpanded
            ? "border-[#7a9a8a]/30 bg-white/[0.03]"
            : "border-white/[0.04] bg-white/[0.01] group-hover:border-[#7a9a8a]/20"
        }`}
      >
        <h3 className="text-2xl text-white/80 mb-1">{mountain.chineseName}</h3>
        <p className="text-sm text-[#7a9a8a]/50 mb-1">{mountain.name}</p>
        <div className="flex gap-3 text-xs text-white/20 mb-4">
          <span>📍 {mountain.location}</span>
          <span>⛰ {mountain.elevation}</span>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <p className="text-sm text-white/60 leading-relaxed mb-4">
                {mountain.description}
              </p>
              <div className="p-4 rounded-xl bg-[#7a9a8a]/5 border border-[#7a9a8a]/10">
                <span className="text-xs text-[#7a9a8a]/40 tracking-[0.2em] uppercase">
                  道教地位
                </span>
                <p className="text-sm text-[#c4d4c8]/70 mt-1">
                  {mountain.significance}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isExpanded && (
          <p className="text-xs text-white/15 mt-2">
            点击了解更多...
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function TaoistCulture() {
  return (
    <section
      id="taoist-culture"
      className="relative min-h-screen bg-black py-32 px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,154,138,0.03)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          chinese="道教名山"
          english="Sacred Taoist Mountains"
          subtitle="探索中国四大道教圣地的文化与历史"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mountains.map((mountain, i) => (
            <motion.div
              key={mountain.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <MountainCard mountain={mountain} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

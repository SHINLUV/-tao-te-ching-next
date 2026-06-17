"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  chinese: string;
  english: string;
  subtitle?: string;
}

export default function SectionTitle({
  chinese,
  english,
  subtitle,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="text-center mb-20"
    >
      <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white via-[#c4d4c8] to-[#7a9a8a]">
        {chinese}
      </h2>
      <p className="text-lg md:text-xl text-[#7a9a8a]/80 font-light tracking-[0.2em] uppercase">
        {english}
      </p>
      {subtitle && (
        <p className="mt-6 text-base text-[#5a6a78]/60 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

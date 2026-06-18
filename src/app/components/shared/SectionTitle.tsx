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
      <h2
        className="text-3xl md:text-4xl font-normal mb-3 tracking-[0.08em] text-[#e8e4df]"
        style={{ fontFamily: "var(--font-tao), serif" }}
      >
        {chinese}
      </h2>
      <p className="text-sm text-[#5e5b56] tracking-[0.15em] uppercase">
        {english}
      </p>
      {subtitle && (
        <p className="mt-5 text-sm text-[#5e5b56] max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

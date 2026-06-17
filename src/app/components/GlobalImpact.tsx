"use client";

import { motion, useInView, useSpring, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import SectionTitle from "./shared/SectionTitle";

function StatCounter({
  value,
  label,
  suffix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spring = useSpring(0, { duration: 3000 });
  const [displayValue, setDisplayValue] = useState(0);

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplayValue(Math.floor(latest));
  });

  if (isInView) spring.set(value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center p-8 rounded-3xl bg-white/[0.02] border border-white/[0.04]"
    >
      <motion.span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-[#7a9a8a]">
        {displayValue}
        {suffix}
      </motion.span>
      <p className="text-sm text-[#7a9a8a]/50 mt-3">{label}</p>
    </motion.div>
  );
}

const stats = [
  { value: 80, suffix: "+", label: "被翻译的语言数量" },
  { value: 2500, suffix: "", label: "年持续影响力" },
  { value: 500, suffix: "M+", label: "全球累计发行量" },
  { value: 100, suffix: "+", label: "国家与地区传播" },
];

const quotes = [
  {
    text: "老子思想的集大成——《道德经》，像一个永不枯竭的井泉，满载宝藏，放下汲桶，唾手可得。",
    author: "尼采",
    title: "德国哲学家",
  },
  {
    text: "The Tao Te Ching is one of the world's greatest books... It speaks to each of us at our own level.",
    author: "Ursula K. Le Guin",
    title: "美国作家",
  },
  {
    text: "我无为而民自化，我好静而民自正 —— 这是任何CEO都应该学习的无为管理哲学。",
    author: "John Heider",
    title: "《The Tao of Leadership》作者",
  },
  {
    text: "《道德经》是关于如何生活的终极智慧书。我已经读了40年，每次重读都有新发现。",
    author: "Ray Dalio",
    title: "桥水基金创始人",
  },
];

export default function GlobalImpact() {
  return (
    <section
      id="global-impact"
      className="relative min-h-screen bg-[#020405] py-32 px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(122,154,138,0.04)_0%,transparent_70%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          chinese="全球影响力"
          english="Global Impact"
          subtitle="《道德经》在世界范围内的传播与影响"
        />

        {/* 数据统计 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {stats.map((stat, i) => (
            <StatCounter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* 世界地图示意 - CSS 艺术 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative w-full aspect-[2/1] max-w-3xl mx-auto mb-24 rounded-3xl border border-white/[0.04] bg-white/[0.01] overflow-hidden"
        >
          {/* 抽象光点代表传播 */}
          <div className="absolute inset-0">
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-[#7a9a8a]"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${10 + Math.random() * 80}%`,
                  opacity: 0.2 + Math.random() * 0.6,
                }}
                animate={{
                  opacity: [0.1, 0.6, 0.1],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + Math.random() * 3,
                  delay: Math.random() * 2,
                }}
              />
            ))}
            {/* 中心光源 - 代表中国/老子 */}
            <div className="absolute top-[45%] left-[65%] w-3 h-3 rounded-full bg-white shadow-[0_0_30px_rgba(122,154,138,0.6)]" />

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-[#7a9a8a]/20">
              从中国出发，道的光辉遍及世界每个角落
            </p>
          </div>
        </motion.div>

        {/* 名人引言 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quotes.map((quote, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04] border-l-2 border-l-[#7a9a8a]/30"
            >
              <p className="text-sm text-white/60 leading-relaxed mb-4 italic">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer>
                <span className="text-sm text-[#c4d4c8]/70">
                  {quote.author}
                </span>
                <span className="text-xs text-[#7a9a8a]/40 ml-2">
                  {quote.title}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

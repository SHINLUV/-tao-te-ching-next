"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { timelineEvents } from "@/lib/timeline";
import type { TimelineEvent } from "@/lib/timeline";

function TimelineItem({
  event,
  index,
}: {
  event: TimelineEvent;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7], [0.3, 1, 1]);
  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [index % 2 === 0 ? -60 : 60, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  const stageColors: Record<string, string> = {
    birth: "#7a9a8a",
    career: "#c4d4c8",
    writing: "#e8efe8",
    departure: "#8a9a7a",
    legacy: "#6a8a7a",
  };

  const color = stageColors[event.stage] || "#7a9a8a";

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x, scale }}
      className={`flex items-center gap-8 mb-24 ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* 内容卡 */}
      <div className="flex-1 p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-500">
        <span
          className="text-xs tracking-[0.2em] uppercase mb-2 block"
          style={{ color }}
        >
          {event.year}
        </span>
        <h3 className="text-xl md:text-2xl text-white/90 mb-1">
          {event.chineseTitle}
        </h3>
        <p className="text-sm text-[#7a9a8a]/50 mb-3 font-light">
          {event.title}
        </p>
        <p className="text-sm text-white/60 leading-relaxed">
          {event.description}
        </p>
      </div>

      {/* 时间轴节点 */}
      <div className="hidden md:flex flex-col items-center">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: color }}
        />
        <div className="w-px h-16 bg-gradient-to-b from-current to-transparent mt-2 opacity-20" />
      </div>

      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}

export default function LaoTzuTimeline() {
  return (
    <section
      id="laotzu-timeline"
      className="relative min-h-screen bg-[#020405] py-32 px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,154,138,0.03)_0%,transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          chinese="老子的一生"
          english="The Life of Lao Tzu"
          subtitle="从周朝守藏室到函谷关著书，一个神秘智者的传奇"
        />

        <div className="relative">
          {/* 中央时间线 */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#7a9a8a]/20 to-transparent" />

          {timelineEvents.map((event, i) => (
            <TimelineItem key={i} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionTitle from "./shared/SectionTitle";
import { timelineEvents } from "@/lib/timeline";
import type { TimelineEvent } from "@/lib/timeline";

function TimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7], [0.3, 1, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -60 : 60, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  const stageColors: Record<string, string> = {
    birth: "#7a9a8a", career: "#c4d4c8", writing: "#b8a080", departure: "#96918a", legacy: "#7a9a8a",
  };

  const color = stageColors[event.stage] || "#7a9a8a";

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x, scale }}
      className={`flex items-center gap-8 mb-24 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      <div className="flex-1 card !p-6 md:!p-8">
        <span className="text-xs tracking-[0.2em] uppercase mb-2 block" style={{ color }}>
          {event.year}
        </span>
        <h3 className="text-xl md:text-2xl text-[#e8e4df]/80 mb-1">{event.chineseTitle}</h3>
        <p className="text-sm text-[#5e5b56] mb-3 font-light">{event.title}</p>
        <p className="text-sm text-[#96918a] leading-relaxed">{event.description}</p>
      </div>

      <div className="hidden md:flex flex-col items-center">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
        <div className="w-px h-16 bg-gradient-to-b from-current to-transparent mt-2 opacity-15" />
      </div>

      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}

export default function LaoTzuTimeline() {
  return (
    <section
      id="laotzu-timeline"
      className="relative min-h-screen py-32 px-6"
      style={{ background: "#0b0b0a" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,154,138,0.02)_0%,transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionTitle
          chinese="老子的一生"
          english="The Life of Lao Tzu"
          subtitle="从周朝守藏室到函谷关著书，一个神秘智者的传奇"
        />

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#7a9a8a]/10 to-transparent" />

          {timelineEvents.map((event, i) => (
            <TimelineItem key={i} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

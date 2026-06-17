"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, useScroll, useTransform } from "framer-motion";
import TaijiParticles from "./three/TaijiParticles";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const taijiScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const taijiOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.6, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 1], [1, 0.5, 0]);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const scrollToNext = () => {
    document
      .getElementById("what-is-tao")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Three.js 粒子太极 */}
      <motion.div
        className="absolute inset-0 z-10"
        style={{ scale: taijiScale, opacity: taijiOpacity }}
      >
        {isMounted && (
          <Canvas
            camera={{ position: [0, 0, 5], fov: 60 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <TaijiParticles />
          </Canvas>
        )}
      </motion.div>

      {/* 渐变暗角 */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-radial from-transparent via-transparent to-black/80" />

      {/* 光晕 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(122,154,138,0.08)_0%,transparent_70%)] pointer-events-none z-15" />

      {/* 文字层 */}
      <motion.div
        className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none"
        style={{ y: textY, opacity: textOpacity }}
      >
        {/* 主标题 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#c4d4c8] to-[#7a9a8a] mb-8"
          style={{ fontFamily: "var(--font-tao), serif" }}
        >
          道可道
          <br />
          非常道
        </motion.h1>

        {/* 英文副标题 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="text-sm md:text-lg text-[#7a9a8a]/70 font-light tracking-[0.25em] uppercase mb-16 text-center max-w-md"
        >
          The Tao that can be spoken
          <br />
          is not the eternal Tao
        </motion.p>

        {/* 按钮 - pointer-events-auto 让按钮可点击 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="pointer-events-auto"
        >
          <button
            onClick={scrollToNext}
            className="group relative px-10 py-4 bg-white/5 border border-white/10 rounded-full text-white/80 text-sm tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:border-[#7a9a8a]/50 hover:text-white hover:bg-white/10"
          >
            <span className="relative z-10">Begin the Way</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </motion.div>
      </motion.div>

      {/* 底部引导箭头 */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 2.5, duration: 1 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="text-[#7a9a8a]/40"
        >
          <path
            d="M12 5v14M5 12l7 7 7-7"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </section>
  );
}

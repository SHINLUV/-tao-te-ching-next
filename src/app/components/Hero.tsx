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
  const [heroInput, setHeroInput] = useState("");
  useEffect(() => setIsMounted(true), []);

  const handleAskLaoTzu = () => {
    const q = heroInput.trim();
    if (!q) return;
    sessionStorage.setItem("pendingOracleQuestion", q);
    document
      .getElementById("ai-oracle")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ background: "#0b0b0a" }}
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
      <div className="absolute inset-0 z-20 pointer-events-none bg-radial from-transparent via-transparent to-[#0b0b0a]/80" />

      {/* 光晕 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(122,154,138,0.06)_0%,transparent_70%)] pointer-events-none z-15" />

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
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-[0.05em] text-transparent bg-clip-text bg-gradient-to-b from-[#e8e4df] via-[#c4d4c8] to-[#7a9a8a] mb-6"
          style={{ fontFamily: "var(--font-tao), serif" }}
        >
          问老子。
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="text-base md:text-xl text-[#96918a] font-light tracking-[0.05em] mb-12 text-center"
        >
          你遇到的问题，老子帮你看看。
        </motion.p>

        {/* 输入框 + 按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="pointer-events-auto flex flex-col sm:flex-row items-center gap-3"
        >
          <input
            type="text"
            value={heroInput}
            onChange={(e) => setHeroInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAskLaoTzu();
            }}
            placeholder="你遇到了什么问题？"
            className="w-72 md:w-80 px-6 py-4 bg-white/[0.04] border border-white/[0.08] rounded-full text-[#e8e4df]/70 text-sm text-center placeholder:text-[#3a3734] outline-none focus:border-[#7a9a8a]/25 focus:bg-white/[0.06] transition-all duration-500"
          />
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAskLaoTzu}
            disabled={!heroInput.trim()}
            className={`px-8 py-4 rounded-full text-sm tracking-[0.15em] transition-all duration-500 ${
              heroInput.trim()
                ? "btn-primary"
                : "bg-white/[0.02] border border-white/[0.04] text-[#3a3734]"
            }`}
          >
            问老子
          </motion.button>
        </motion.div>

        {/* 示例 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2.4 }}
          className="mt-14 text-center pointer-events-none"
        >
          <p className="text-xs text-[#5e5b56] mb-2 tracking-[0.1em] uppercase">
            我问
          </p>
          <p className="text-sm text-[#96918a]/70 italic mb-3">
            &ldquo;工作没有意义怎么办？&rdquo;
          </p>
          <p className="text-xs text-[#5e5b56] mb-2 tracking-[0.1em] uppercase">
            老子说
          </p>
          <p className="text-sm text-[#96918a] font-light leading-relaxed">
            树不会因为明天落叶，
            <br />
            今天就停止生长。
          </p>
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
          className="text-[#5e5b56]"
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

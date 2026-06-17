"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import GalaxyBackground from "./three/GalaxyBackground";

export default function Footer() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <footer className="relative h-screen w-full bg-black overflow-hidden">
      {/* 银河背景 */}
      <div className="absolute inset-0 z-0">
        {isMounted && (
          <Canvas
            camera={{ position: [0, 0, 5], fov: 60 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <GalaxyBackground />
          </Canvas>
        )}
      </div>

      {/* 渐变暗角 */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.9)_100%)]" />

      {/* 内容 */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center"
        >
          {/* 主文案 */}
          <h2
            className="text-5xl md:text-7xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#c4d4c8] to-[#7a9a8a] mb-6"
            style={{ fontFamily: "var(--font-tao), serif" }}
          >
            知者不言
            <br />
            言者不知
          </h2>

          <p className="text-sm md:text-base text-[#7a9a8a]/50 font-light tracking-[0.15em] uppercase mb-20">
            Those who know do not speak.
            <br />
            Those who speak do not know.
          </p>

          {/* 底部信息 */}
          <div className="flex flex-col items-center gap-4">
            <span className="text-2xl opacity-30">☯</span>
            <p className="text-xs text-white/15 tracking-[0.3em]">
              道德经 · 玄之又玄
            </p>
            <p className="text-xs text-white/10">
              Tao Te Ching — The Way and Its Power
            </p>
            <div className="flex gap-6 mt-4">
              <span className="text-[10px] text-white/10 tracking-wider">
                道可道，非常道
              </span>
              <span className="text-[10px] text-white/10">·</span>
              <span className="text-[10px] text-white/10 tracking-wider">
                玄之又玄
              </span>
              <span className="text-[10px] text-white/10">·</span>
              <span className="text-[10px] text-white/10 tracking-wider">
                众妙之门
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

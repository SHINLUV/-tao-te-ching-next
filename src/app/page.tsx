"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Lenis from "lenis";
import Hero from "./components/Hero";
import AiOracle from "./components/AiOracle";
import LifeScenarios from "./components/LifeScenarios";
import WhatIsTao from "./components/WhatIsTao";
import ChaptersUniverse from "./components/ChaptersUniverse";
import LaoTzuTimeline from "./components/LaoTzuTimeline";
import CoreConcepts from "./components/CoreConcepts";
import FortuneSticks from "./components/FortuneSticks";
import TaoistCulture from "./components/TaoistCulture";
import GlobalImpact from "./components/GlobalImpact";
import DailyQuote from "./components/DailyQuote";
import Footer from "./components/Footer";
import ScrollProgress from "./components/shared/ScrollProgress";
import MouseParticles from "./components/three/MouseParticles";

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="text-[#e8e4df] overflow-x-hidden" style={{ background: "#0b0b0a" }}>
      {/* 全局鼠标粒子 - 固定层 */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        {isMounted && (
          <Canvas
            camera={{ position: [0, 0, 8], fov: 60 }}
            dpr={[0.5, 1]}
            gl={{ antialias: false, alpha: true }}
          >
            <MouseParticles />
          </Canvas>
        )}
      </div>

      {/* 内容层 */}
      <div className="relative z-10">
        <ScrollProgress />

        <Hero />
        <AiOracle />
        <LifeScenarios />
        <FortuneSticks />
        <WhatIsTao />
        <ChaptersUniverse />
        <LaoTzuTimeline />
        <CoreConcepts />
        <TaoistCulture />
        <GlobalImpact />
        <DailyQuote />
        <Footer />
      </div>
    </main>
  );
}

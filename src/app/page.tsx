"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import Hero from "./components/Hero";
import WhatIsTao from "./components/WhatIsTao";
import ChaptersUniverse from "./components/ChaptersUniverse";
import LaoTzuTimeline from "./components/LaoTzuTimeline";
import CoreConcepts from "./components/CoreConcepts";
import WisdomLab from "./components/WisdomLab";
import TaoistCulture from "./components/TaoistCulture";
import GlobalImpact from "./components/GlobalImpact";
import DailyQuote from "./components/DailyQuote";
import Footer from "./components/Footer";
import ScrollProgress from "./components/shared/ScrollProgress";

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null);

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
    <main className="bg-black text-white overflow-x-hidden">
      <ScrollProgress />

      <Hero />
      <WhatIsTao />
      <ChaptersUniverse />
      <LaoTzuTimeline />
      <CoreConcepts />
      <WisdomLab />
      <TaoistCulture />
      <GlobalImpact />
      <DailyQuote />
      <Footer />
    </main>
  );
}

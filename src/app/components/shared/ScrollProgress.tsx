"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "道" },
  { id: "what-is-tao", label: "是什么" },
  { id: "chapters-universe", label: "81章" },
  { id: "laotzu-timeline", label: "老子" },
  { id: "core-concepts", label: "核心" },
  { id: "wisdom-lab", label: "智慧" },
  { id: "taoist-culture", label: "名山" },
  { id: "global-impact", label: "世界" },
  { id: "daily-quote", label: "日签" },
];

export default function ScrollProgress() {
  const [activeSection, setActiveSection] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleScroll = () => {
      setIsVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsVisible(false), 2000);

      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(totalHeight > 0 ? window.scrollY / totalHeight : 0);

      const viewMiddle = window.scrollY + window.innerHeight / 2;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= viewMiddle) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      {/* 进度条 */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#7a9a8a] via-[#c4d4c8] to-white z-50"
        style={{ width: `${progress * 100}%` }}
      />

      {/* 导航点 */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3"
          >
            {sections.map((section, i) => (
              <button
                key={section.id}
                onClick={() =>
                  document
                    .getElementById(section.id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group flex items-center gap-3"
              >
                <span className="text-xs text-[#7a9a8a]/0 group-hover:text-[#7a9a8a]/80 transition-all duration-300 whitespace-nowrap">
                  {section.label}
                </span>
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeSection
                      ? "bg-white scale-125 shadow-lg shadow-white/50"
                      : "bg-white/20 group-hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

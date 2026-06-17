"use client";

import { useEffect, useState, useRef } from "react";

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
      setProgress(Math.min(1, Math.max(0, currentProgress)));

      // 检测当前所在区域
      if (sectionRefs.current.length > 0) {
        const viewMiddle = window.scrollY + window.innerHeight / 2;
        for (let i = sectionRefs.current.length - 1; i >= 0; i--) {
          const section = sectionRefs.current[i];
          if (section && section.offsetTop <= viewMiddle) {
            setActiveSection(i);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const registerSection = (el: HTMLElement | null) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
      // 按 DOM 顺序排列
      sectionRefs.current.sort((a, b) => a.offsetTop - b.offsetTop);
    }
  };

  return { progress, activeSection, registerSection };
}

export function useScrollTo() {
  const scrollTo = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return scrollTo;
}

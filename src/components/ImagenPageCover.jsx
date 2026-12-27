import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Leva } from "leva";
import { useEffect, useRef, useState } from "react";

import VariableProximity from "./VariableProximity.jsx";

import Scene from "../imagen/Scene";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Imagen 头部封面（原项目 app/page.tsx 的 Vite 版）
 * 使用原项目的 Scene（React Three Fiber + Three.js WebGPU + TSL 着色器）
 */
export default function ImagenPageCover() {
  const [replayTime, setReplayTime] = useState("");
  const sectionRef = useRef(null);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsActive(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="imagen-wgpu-cover" ref={sectionRef}>
      <Scene replayTime={replayTime} active={isActive} />

      <header className="relative w-full pointer-events-none h-svh flex flex-col gap-6 items-center justify-center">
        <h1 className="text-3xl md:text-8xl tracking-tighter text-black imagen-portfolio-title portfolio-intro-title">
          <VariableProximity
            label="Portfolio"
            containerRef={sectionRef}
            fromFontVariationSettings="'wght' 900"
            toFontVariationSettings="'wght' 900"
          />
        </h1>
        <p className="portfolio-intro-subtitle text-black/70 text-lg">{"Welcome to watch, I'll show you"}</p>
      </header>

      <Leva hidden />
    </section>
  );
}

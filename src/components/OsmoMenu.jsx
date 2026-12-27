import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

import { menuHtml } from "../osmo-menu/menuHtml.js";

gsap.registerPlugin(CustomEase);
CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
gsap.defaults({ ease: "main", duration: 0.7 });

/* 第二页：原始 HTML（含全部 SVG 图形）原样注入 + 原始 GSAP 时间线 */
export default function OsmoMenu() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const navWrap = root.querySelector(".nav");
    if (!navWrap) return;

    gsap.set(navWrap, { display: "none" });
    const overlay = navWrap.querySelector(".overlay");
    const menu = navWrap.querySelector(".menu");
    const bgPanels = navWrap.querySelectorAll(".bg-panel");
    const menuToggles = root.querySelectorAll("[data-menu-toggle]");
    const menuLinks = navWrap.querySelectorAll(".menu-link");
    const fadeTargets = navWrap.querySelectorAll("[data-menu-fade]");
    const menuButton = root.querySelector(".menu-button");
    const menuButtonTexts = menuButton.querySelectorAll("p");
    const menuButtonIcon = menuButton.querySelector(".menu-button-icon");
    const tl = gsap.timeline();

    const openNav = () => {
      navWrap.setAttribute("data-nav", "open");
      tl.clear()
        .set(navWrap, { display: "block" })
        .set(menu, { xPercent: 0 }, "<")
        .fromTo(menuButtonTexts, { yPercent: 0 }, { yPercent: -100, stagger: 0.2 })
        .fromTo(menuButtonIcon, { rotate: 0 }, { rotate: 315 }, "<")
        .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, "<")
        .fromTo(bgPanels, { xPercent: 101 }, { xPercent: 0, stagger: 0.12, duration: 0.575 }, "<")
        .fromTo(menuLinks, { yPercent: 140, rotate: 10 }, { yPercent: 0, rotate: 0, stagger: 0.05 }, "<+=0.35")
        .fromTo(fadeTargets, { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, stagger: 0.04 }, "<+=0.2");
    };

    const closeNav = () => {
      navWrap.setAttribute("data-nav", "closed");
      tl.clear()
        .to(overlay, { autoAlpha: 0 })
        .to(menu, { xPercent: 120 }, "<")
        .to(menuButtonTexts, { yPercent: 0 }, "<")
        .to(menuButtonIcon, { rotate: 0 }, "<")
        .set(navWrap, { display: "none" });
    };

    const bound = [...menuToggles].map((t) => {
      const h = () => (navWrap.getAttribute("data-nav") === "open" ? closeNav() : openNav());
      t.addEventListener("click", h);
      return [t, h];
    });
    const onKey = (e) => { if (e.key === "Escape" && navWrap.getAttribute("data-nav") === "open") closeNav(); };
    document.addEventListener("keydown", onKey);
    return () => { bound.forEach(([t, h]) => t.removeEventListener("click", h)); document.removeEventListener("keydown", onKey); tl.kill(); };
  }, []);

  return <div ref={rootRef} className="osmo-source" dangerouslySetInnerHTML={{ __html: menuHtml }} />;
}

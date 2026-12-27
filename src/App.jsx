import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx?v=portfolio-intro-20261226-1";
import Contact from "./components/Contact.jsx?v=portfolio-intro-20261226-1";
import ImagenPageCover from "./components/ImagenPageCover.jsx?v=portfolio-intro-20261226-1";
import ShaderShowcase from "./components/ShaderShowcase.jsx?v=portfolio-intro-20261226-1";
import WorksShowcase from "./components/WorksShowcase.jsx?v=brand-originals-full-20261227-26";
import GlassCardsPage from "./components/GlassCardsPage.jsx?v=glass-drift-wall-covers-20261227-18";

export default function App() {
  /* ScrollSmoother 通过 transform 驱动内容，浏览器原生锚点跳转会偏移，
     这里统一接管站内锚点滚动。 */
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      event.preventDefault();
      if (hash === "#top") {
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      const target = document.querySelector(hash);
      if (!target) return;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY,
        behavior: "auto",
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />

      {/* 第一页：Cinematic 3D Scroll（Codrops demo 1 原样移植，500svh 滚动体验）
          children 渲染于 #smooth-content 内，紧接 500svh 首屏之后 */}
      <ImagenPageCover />

      {/* 第二个页面：自我介绍（Cover Page Transition 原版） */}
      <ShaderShowcase />

      <div className="site-after-wrap">
        <div className="site-after">
          <GlassCardsPage />

          <WorksShowcase />

          <main id="summary">
            <Contact />
          </main>
        </div>
      </div>
    </>
  );
}

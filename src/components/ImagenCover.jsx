import { useEffect, useRef } from "react";
import gsap from "gsap";

/* Imagen 风格封面：图片从画面外旋转飞入 → 圆角框逐个揭示 → 鼠标视差
   图片使用站点里已有的作品图 */
const PLANES = [
  { src: "/imagen/my-work-1.webp", cls: "p1" },
  { src: "/imagen/couple-coffee.jpeg", cls: "p2" },
  { src: "/imagen/utopia.jpeg", cls: "p3" },
  { src: "/imagen/neural-net.jpeg", cls: "p4" },
  { src: "/imagen/dali-parrots.jpeg", cls: "p5" },
  { src: "/imagen/owl.jpeg", cls: "p6" },
];

export default function ImagenCover() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const planes = [...stage.querySelectorAll(".imagen-plane")];
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      planes.forEach((plane, i) => {
        tl.fromTo(
          plane,
          {
            opacity: 0,
            scale: 0.62,
            rotation: i % 2 ? 14 : -14,
            xPercent: i % 2 ? 42 : -42,
            yPercent: 28,
            clipPath: "inset(38% 44% 38% 44% round 60px)",
          },
          {
            opacity: 1,
            scale: 1,
            rotation: i % 2 ? 3.5 : -3.5,
            xPercent: 0,
            yPercent: 0,
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            duration: 1.5,
          },
          i * 0.14
        );
      });

      tl.from(".imagen-title > *", { opacity: 0, y: 28, duration: 1, stagger: 0.1 }, 0.9);

      // 鼠标视差
      const onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        gsap.to(stage, { x: nx * -46, y: ny * -30, duration: 1.1, ease: "power3.out" });
        planes.forEach((plane, i) => {
          gsap.to(plane, {
            x: nx * (26 + i * 6),
            y: ny * (16 + i * 4),
            duration: 1.2,
            ease: "power3.out",
          });
        });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, root);

    return () => ctx.revert();
  }, []);

  const replay = () => {
    const root = rootRef.current;
    if (!root) return;
    gsap.fromTo(
      root.querySelectorAll(".imagen-plane"),
      { opacity: 0, scale: 0.62, clipPath: "inset(38% 44% 38% 44% round 60px)" },
      { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.2, stagger: 0.1, ease: "expo.out" }
    );
  };

  return (
    <section className="imagen-cover" ref={rootRef}>
      <div className="imagen-stage" ref={stageRef}>
        {PLANES.map((p, i) => (
          <figure className={`imagen-plane ${p.cls}`} key={i}>
            <img src={p.src} alt="" />
          </figure>
        ))}
      </div>

      <header className="imagen-title">
        <h1>Future by AI</h1>
        <p>Images prompted into existence using Gemini</p>
        <div className="imagen-ctas">
          <button type="button" onClick={replay} className="imagen-btn">
            Replay Intro <span>↻</span>
          </button>
          <a className="imagen-btn" href="#shader-showcase">
            With Controls <span>›</span>
          </a>
        </div>
      </header>
    </section>
  );
}

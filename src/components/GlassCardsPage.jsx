import { useEffect, useState } from "react";
import SpecularRim from "./SpecularRim.jsx?v=purple-white-specular-20261122-28";
import DriftWall from "./DriftWall.jsx?v=glass-drift-wall-covers-20261227-18";
import resumeImage from "../assets/resume/cao-xingyue-resume.png";
import internshipFrame from "../assets/internship/frame-2.png";

const RESUME_IMAGE = resumeImage;
const INTERNSHIP_IMAGES = [internshipFrame];

const cards = [
  { index: "01", className: "glass-card--up", title: "我的简历", images: [RESUME_IMAGE] },
  { index: "02", className: "glass-card--down", title: "丰富的实习", images: INTERNSHIP_IMAGES },
  { index: "03", className: "glass-card--up", stat: "10+", label: "线上+线下落地项目" },
];

const COVER_WORK_IMAGES = [
  "/imagen/my-work-1.webp",
  "/imagen/my-work-2.webp",
  "/imagen/my-work-3.webp",
  "/imagen/my-work-4.webp",
  "/imagen/my-work-5.webp",
  "/imagen/my-work-6.webp",
  "/imagen/my-work-7.webp",
];

const DRIFT_WALL_ITEMS = Array.from({ length: 21 }, (_, index) => ({
  image: COVER_WORK_IMAGES[index % COVER_WORK_IMAGES.length],
  title: `封面作品 ${(index % COVER_WORK_IMAGES.length) + 1}`,
}));

export default function GlassCardsPage() {
  const [viewer, setViewer] = useState(null);

  useEffect(() => {
    if (!viewer) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setViewer(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [viewer]);

  return (
    <>
      <section className="glass-study-page" aria-label="玻璃卡片展示">
        <div className="glass-study-page__wall" aria-hidden="true">
          <DriftWall
            decorative
            items={DRIFT_WALL_ITEMS}
            columns={7}
            tileWidth={240}
            tileHeight={135}
            gap={20}
            radius={18}
            tilt={16}
            turn={-14}
            roll={0}
            perspective={1200}
            depth={120}
            speed={32}
            direction="up"
            variance={0.5}
            parallax={0.8}
            pauseOnHover={false}
            lift={56}
            fade={0.5}
            dim={0.5}
            grayscale={false}
            overlayColor="#0b0c1f"
            className="glass-study-page__drift"
          />
        </div>
        <div className="glass-study-page__haze" aria-hidden="true" />
        <div className="glass-study-page__inner">
          {cards.map((card) => (
            <SpecularRim
              className={`glass-card-frame ${card.className}`}
              key={card.index}
              lineColor="#7c3aed"
              baseColor="#ffffff"
              intensity={1.1}
              idleIntensity={0.36}
              glow={1.1}
            >
              <article className="glass-card">
                <div className="glass-card__shine" aria-hidden="true" />
                <span className="glass-card__number">{card.index}</span>
                {card.images ? (
                  <div className="glass-card__resume">
                    <h2 className="glass-card__resume-title">{card.title}</h2>
                    <button
                      type="button"
                      className="glass-card__resume-button"
                      onClick={() => setViewer({ title: card.title, images: card.images })}
                    >
                      点击查看
                    </button>
                  </div>
                ) : (
                  <div className="glass-card__stat">
                    {card.stat ? <strong>{card.stat}</strong> : null}
                    <span>{card.label}</span>
                  </div>
                )}
              </article>
            </SpecularRim>
          ))}
        </div>
      </section>

      {viewer ? (
        <div
          className="resume-preview"
          role="dialog"
          aria-modal="true"
          aria-label={viewer.title}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setViewer(null);
          }}
        >
          <div className={`resume-preview__scroll${viewer.images.length > 1 ? " resume-preview__scroll--gallery" : ""}`}>
            {viewer.images.map((image, index) => (
              <img
                src={image}
                alt={`${viewer.title} ${index + 1}`}
                key={image}
              />
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}

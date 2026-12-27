import { featuredWorks, moreWorks } from "../data/content.js";
import Reveal from "./Reveal.jsx";

function WorkCard({ w, wide = false, delay = 0 }) {
  return (
    <Reveal
      as="article"
      className={`work-card ${wide ? "work-card--wide" : ""}`}
      delay={delay}
    >
      <a className="work-media" href={w.img} target="_blank" rel="noreferrer" aria-label={w.title}>
        <img src={w.img} alt={w.title} loading="lazy" />
        <span className="work-media-fade" />
        <span className="work-media-go">
          VIEW <span>↗</span>
        </span>
      </a>
      <div className="work-info">
        <div className="work-info-top">
          <span className="work-idx mono">{w.index}</span>
          <span className="work-cat mono">{w.category}</span>
          <span className="work-year mono">{w.year}</span>
        </div>
        <h3 className="work-title">
          {w.title}
          <span className="work-title-en">{w.titleEn}</span>
        </h3>
        <p className="work-desc">{w.desc}</p>
        <div className="work-tags">
          {w.tags.map((t) => (
            <span className="work-tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Works() {
  const [a, b, c, d] = featuredWorks;
  return (
    <section id="works" className="works">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">
              <span className="dot" /> 01 / Selected Works
            </p>
            <h2 className="head-title">
              精选<em>作品</em>
            </h2>
          </div>
          <p className="head-note">
            三段互联网大厂实习 + 40+ 项目落地。以下为精选案例，
            更多作品见底部作品集文件。
          </p>
        </Reveal>

        <div className="works-grid">
          <div className="works-row">
            <WorkCard w={a} delay={0} />
            <WorkCard w={b} delay={0.1} />
          </div>
          <div className="works-row works-row--reverse">
            <WorkCard w={c} delay={0} />
            <WorkCard w={d} delay={0.1} />
          </div>
        </div>

        {/* 更多作品 */}
        <Reveal className="more-head">
          <p className="eyebrow">
            <span className="dot" /> 更多作品
          </p>
          <span className="mono dim">05 — 12 / MORE</span>
        </Reveal>
        <Reveal className="more-strip">
          <div className="more-scroll">
            {moreWorks.map((w) => (
              <a className="more-card" href={w.img} target="_blank" rel="noreferrer" key={w.index}>
                <div className="more-media">
                  <img src={w.img} alt={w.title} loading="lazy" />
                  <span className="more-idx mono">{w.index}</span>
                </div>
                <div className="more-info">
                  <span className="more-cat mono">{w.category}</span>
                  <span className="more-title">{w.title}</span>
                  <span className="more-year mono">{w.year}</span>
                </div>
              </a>
            ))}
          </div>
          <div className="more-fade" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}

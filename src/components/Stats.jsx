import { stats } from "../data/content.js";
import Marquee from "./Marquee.jsx";
import Reveal from "./Reveal.jsx";

export default function Stats({ marquee }) {
  return (
    <section id="stats" className="stats">
      <div className="stats-marquee">
        <Marquee items={marquee} />
      </div>
      <div className="stats-grid container">
        {stats.map((s, i) => (
          <Reveal className="stat" delay={i * 0.08} key={s.label}>
            <div className="stat-num">
              {s.value}
              <span className="stat-suffix">{s.suffix}</span>
            </div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-sub">{s.sub}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

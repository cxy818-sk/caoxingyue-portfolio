import { timeline, awards, tools, identity, strengths } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import Marquee from "./Marquee.jsx";
import { IconSpark } from "./icons.jsx";

export default function Experience() {
  return (
    <section id="experience" className="experience experience--light">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">
              <span className="dot" /> 02 / Experience
            </p>
            <h2 className="head-title">
              经历<em>与优势</em>
            </h2>
          </div>
          <p className="head-note">
            {identity.education} · {identity.eduPeriod}
            <br />
            {identity.honors}
          </p>
        </Reveal>

        <div className="exp-grid">
          <div className="exp-timeline">
            {timeline.map((group) => (
              <div className="exp-group" key={group.group}>
                <Reveal className="exp-group-label">
                  <span className="exp-group-name">{group.group}</span>
                  <span className="exp-group-line" />
                </Reveal>
                {group.items.map((item, i) => (
                  <Reveal className="exp-item" key={item.company} delay={i * 0.08}>
                    <span className="exp-dot" />
                    <div className="exp-item-body">
                      <div className="exp-item-head">
                        <h3 className="exp-company">{item.company}</h3>
                        <span className="exp-period mono">{item.period}</span>
                      </div>
                      <div className="exp-role mono">{item.role}</div>
                      <p className="exp-desc">{item.desc}</p>
                      <div className="exp-tags">
                        {item.tags.map((tag) => (
                          <span className="exp-tag" key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            ))}
          </div>

          <div className="exp-side">
            <Reveal className="side-card side-strengths">
              <div className="side-card-title">
                <IconSpark className="side-icon" />
                <span className="mono">核心优势</span>
              </div>
              {strengths.map((s) => (
                <div className="strength" key={s.index}>
                  <span className="strength-idx mono">{s.index}</span>
                  <div>
                    <div className="strength-title">{s.title}</div>
                    <div className="strength-desc">{s.desc}</div>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal className="side-card side-awards" delay={0.08}>
              <div className="side-card-title">
                <span className="mono">获奖经历</span>
              </div>
              {awards.map((award) => (
                <div className="award" key={award.title}>
                  <span className="award-title">{award.title}</span>
                  <span className="award-desc mono">{award.desc}</span>
                </div>
              ))}
            </Reveal>

            <Reveal className="side-card side-tools" delay={0.16}>
              <div className="side-card-title">
                <span className="mono">软件与工具</span>
              </div>
              <div className="tool-list">
                {tools.map((tool) => (
                  <span className="tool-chip" key={tool}>{tool}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="exp-marquee">
        <Marquee items={tools} separator="·" />
      </div>
    </section>
  );
}

import { contact, identity } from "../data/content.js";
import OsmoDock from "./OsmoDock.jsx?v=dock-hover-fix-20261122-11";
import Reveal from "./Reveal.jsx";
import { IconArrowUpRight } from "./icons.jsx";

const contactRows = [
  { k: "E-MAIL", v: contact.email, href: contact.emailHref },
  { k: "TEL", v: contact.tel, href: contact.telHref },
  { k: "WECHAT", v: contact.wechat, href: "https://weixin.qq.com" },
];

export default function Contact() {
  return (
    <section id="contact" className="contact contact--light">
      <div className="contact-bg" aria-hidden="true">
        <i className="orb orb-a" />
        <i className="orb orb-b" />
        <div className="contact-grid" />
      </div>

      <div className="contact-inner container">
        {/* macOS 风格软件窗口 */}
        <Reveal className="mac-window">
          <div className="mac-bar">
            <span className="traffic red" />
            <span className="traffic yellow" />
            <span className="traffic green" />
            <span className="mac-title mono">
              {identity.latin} — CONTACT
            </span>
            <span className="mac-status mono">● OPEN</span>
          </div>
          <div className="mac-body">
            <h2 className="contact-title">谢谢观看</h2>
            <p className="contact-sub">
              下方为联系方式，期待联系
            </p>

            <div className="contact-rows">
              {contactRows.map((r) => (
                <a className="contact-row" href={r.href} key={r.k}>
                  <span className="contact-k mono">{r.k}</span>
                  <span className="contact-v">{r.v}</span>
                  <span className="contact-go">
                    <IconArrowUpRight width="18" height="18" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* 仿 macOS Dock */}
      <OsmoDock />
    </section>
  );
}

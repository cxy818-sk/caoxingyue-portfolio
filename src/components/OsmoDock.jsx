import figmaIcon from "../assets/osmo-dock/figma.png";
import photoshopIcon from "../assets/osmo-dock/adobe-photoshop.png";
import libtvIcon from "../assets/osmo-dock/libtv.png";
import tapnowIcon from "../assets/osmo-dock/tapnow.png";
import chatgptIcon from "../assets/osmo-dock/chatgpt.png";
import codexIcon from "../assets/osmo-dock/codex.png";
import liblibIcon from "../assets/osmo-dock/liblib.svg";
import jimengIcon from "../assets/osmo-dock/jimeng.png";
import afterEffectsIcon from "../assets/osmo-dock/after-effects.svg";
import illustratorIcon from "../assets/osmo-dock/adobe-illustrator.png";
import premiereIcon from "../assets/osmo-dock/adobe-premierepro.png";
import { useState } from "react";

const navItems = [
  { src: null, alt: "Lovart 图标", label: "Lovart", vector: true },
  { src: libtvIcon, alt: "LibTV 图标", label: "LibTV" },
  { src: tapnowIcon, alt: "TapNow 图标", label: "TapNow" },
  { src: chatgptIcon, alt: "ChatGPT 图标", label: "ChatGPT" },
  { src: codexIcon, alt: "Codex 图标", label: "Codex" },
  { src: liblibIcon, alt: "LiblibAI 图标", label: "Liblib" },
  { src: jimengIcon, alt: "即梦 图标", label: "即梦" },
  { src: afterEffectsIcon, alt: "Adobe After Effects 图标", label: "AE" },
  { src: illustratorIcon, alt: "Adobe Illustrator 图标", label: "AI" },
  { src: figmaIcon, alt: "figma app icon", label: "Figma" },
  { src: photoshopIcon, alt: "Photoshop app icon", label: "Photoshop" },
  { src: premiereIcon, alt: "Premiere Pro app icon", label: "Premiere Pro" },
];

export default function OsmoDock() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getItemState = (index) => {
    if (hoveredIndex === null) return "";
    if (hoveredIndex === index) return "hover";
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 1) return "sibling-close";
    if (distance === 2) return "sibling-far";
    return "";
  };

  return (
    <section className="cloneable osmo-dock-cloneable" aria-label="应用导航">
      <div className="nav-wrap">
        <nav className="nav-bar">
          <ul className="nav-list" onMouseLeave={() => setHoveredIndex(null)}>
            {navItems.map((item, index) => (
              <li
                className={`nav-item ${getItemState(index)}`.trim()}
                key={item.label}
                onMouseEnter={() => setHoveredIndex(index)}
              >
                <a href="#" className="nav-item__link" aria-label={item.label}>
                  {item.vector ? (
                    <svg
                      className="image"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      role="img"
                      aria-label={item.alt}
                    >
                      <path
                        fill="currentColor"
                        d="M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0M9.682 17.947h4.586v-1.609h-2.795v-5.773h-1.79zM17.05 7.51a3.37 3.37 0 0 0-3.367 3.373 3.37 3.37 0 0 0 3.367 3.373c1.86 0 3.37-1.51 3.37-3.373a3.37 3.37 0 0 0-3.37-3.373m-1.2 2.17a1.697 1.697 0 0 1 2.404 0c.664.666.664 1.74 0 2.406a1.697 1.697 0 0 1-2.404 0 1.7 1.7 0 0 1 0-2.405M3.956 12.284h4.03v-1.88h-4.03z"
                      />
                    </svg>
                  ) : (
                    <img src={item.src} loading="eager" alt={item.alt} className="image" />
                  )}
                </a>
                <div className="nav-item__tooltip">
                  <div>{item.label}</div>
                </div>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

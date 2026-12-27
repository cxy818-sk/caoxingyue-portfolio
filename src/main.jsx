import { createRoot } from "react-dom/client";
import App from "./App.jsx?v=brand-originals-full-20261227-26";

/* 样式载入顺序：
   1. cinematic.css —— Tailwind 预置样式与工具类（仅首屏 demo 使用）
   2. global.css    —— 站点设计系统
   3. 各模块样式
   4. cinematic-app.css —— 首屏接入样式（需最后加载以便生效） */
import "./styles/cinematic.css";
import "./styles/global.css";
import "./styles/nav.css?v=portfolio-intro-20261226-1";
import "./styles/works.css";
import "./styles/glass-cards.css?v=glass-drift-wall-20261227-15";
import "./styles/specular-rim.css?v=portfolio-intro-20261226-1";
import "./styles/experience.css";
import "./styles/contact.css?v=contact-clean-20261122-3";
import "./styles/osmo-dock.css?v=dock-hover-fix-20261122-11";
import "./styles/cinematic-app.css";
import "./styles/shader-demo.css?v=glass-gap-white-20261227-17";
import "./styles/imagen-cover.css?v=portfolio-intro-20261226-1";

createRoot(document.getElementById("root")).render(<App />);

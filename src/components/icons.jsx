/* 线性 SVG 图标集 —— 单色、克制、统一 1.5px 描边 */

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconMail = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m3.5 7 7.2 5.4a2 2 0 0 0 2.6 0L20.5 7" />
  </svg>
);

export const IconPhone = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 4h4l1.5 4.5-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.7 1.5C10.6 19.7 4.3 13.4 3.5 5.7A1.5 1.5 0 0 1 5 4Z" />
  </svg>
);

export const IconChat = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12Z" />
    <path d="M9 11h.01M13 11h.01M17 11h.01" />
  </svg>
);

export const IconCamera = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1l1.2-2h6.6l1.2 2h1A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z" />
    <circle cx="12" cy="12.5" r="3.2" />
  </svg>
);

export const IconWeibo = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M9 12.5c2.5-1.6 5.6-2.4 7.5-1.5 1.4.7 2 2 1.8 3.5-.3 2-2.6 3.7-5.3 4.2-2.7.5-5.3-.2-6.5-1.8-1-1.4-.4-3.6 2.5-4.4Z" />
    <path d="M14.5 15.5a2 2 0 0 1 1.5 2.2M16.8 3.2c1.6 1 3 2.4 3.7 4.2" />
    <circle cx="11.6" cy="13.4" r="1.1" fill="currentColor" stroke="none" />
    <path d="M8.5 16.8a3 3 0 0 1-1-2.3" />
  </svg>
);

export const IconDoc = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M7 3h7l4 4v14H7V3Z" />
    <path d="M14 3v4h4M10 12h6M10 16h6" />
  </svg>
);

export const IconArrowUp = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

export const IconArrowDown = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 5v14M5 12l7 7 7-7" />
  </svg>
);

export const IconArrowUpRight = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const IconSpark = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    <circle cx="12" cy="12" r="2.4" />
  </svg>
);

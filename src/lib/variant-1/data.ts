import type { Perspective } from './types';

// 首屏贴图：16 张 16:9 照片，按 8 列 × 2 行拼成一张环绕圆柱的贴图
export const images = [
  './img/img1.webp',
  './img/img2.webp',
  './img/img3.webp',
  './img/img4.webp',
  './img/img5.webp',
  './img/img6.webp',
  './img/img7.webp',
  './img/img8.webp',
  './img/img9.webp',
  './img/img10.webp',
  './img/img11.webp',
  './img/img12.webp',
  './img/img13.webp',
  './img/img14.webp',
  './img/img15.webp',
  './img/img16.webp',
];

/**
 * 贴图网格：cols × rows 张 16:9 图片拼成一张大贴图。
 * 圆柱表面比例 = 圆周 : 高，必须与贴图比例一致，照片才不会被拉伸。
 */
export const textureGrid = { cols: 8, rows: 2 };

export const perspectives: Perspective[] = [
  {
    title: 'Welcome',
    position: 'top',
  },
  {
    title: 'Welcome',
    position: 'center',
  },
  {
    title: 'Welcome',
    position: 'center',
  },
  {
    title: 'Welcome',
    position: 'bottom',
  },
];

const isDesktop = typeof window === 'undefined' ? true : window.innerWidth > 768;
const radius = isDesktop ? 2.5 : 2.2;

export const cylinderConfig = {
  radius,
  // 高度由「圆周 : 高 = 贴图宽 : 贴图高」反推，保证每张 16:9 照片在圆柱上仍是 16:9
  height: (2 * Math.PI * radius * (textureGrid.rows * 9)) / (textureGrid.cols * 16),
  radialSegments: 64,
  heightSegments: 1,
};

export const particleConfig = {
  numParticles: 12,
  particleRadius: 3.3, // cylinderRadius + 0.8
  segments: 20,
  angleSpan: 0.3,
};

export const imageConfig = {
  width: 1280,
  height: 720,
};

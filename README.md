# 曹星月 · 个人作品集

视觉设计师 / AI 设计师 / 品牌设计师的暗色系个人作品集（React + Vite · PC 16:9 优先）。

第一页为 Codrops《Cinematic 3D Scroll Experiences with GSAP》Demo 1（Cylinder Carousel）
的原样移植；其后依次为站点的数据、作品、经历与联系模块。

## 本地运行

```bash
npm run dev        # 开发预览 → http://127.0.0.1:5173
npm run build      # 构建静态文件到 dist/
npm run preview    # 预览构建产物
npm run build:css  # 仅当修改了首屏 demo 的 Tailwind 类名时需要执行
```

## 页面结构

1. **Cinematic 首屏（500svh 滚动体验）** —— 原 demo 1:1 移植：
   - WebGL 圆柱（OGL + 自定义着色器），**16 张 16:9 作品图按 8 列 × 2 行拼接贴图**，滚动驱动旋转
   - 背景为**云层视频 + 暗色蒙版**（黑底之上、3D 画布之下，视频只作隐约肌理）
   - 相机沿 CustomEase（cinematicSilk / Flow / Linear / Smooth）运动
   - 四段透视文案（内容为 “Welcome to my portfolio website”）按 0–25–50–75–100% 依次淡入淡出
   - 12 条粒子线随旋转速度亮起
   - GSAP ScrollSmoother 平滑滚动、加载动画、右下 Scroll 提示
   - 已移除 demo 自带的 Codrops 页面框架（左上标题、Demo/Tutorial 链接、左下 #标签）
2. **数据条** —— 实习 / 项目 / AIGC 提效等关键数据 + 能力跑马灯
3. **精选作品** —— 4 个主案例（交错式网格）+ 8 个更多作品横向滚动条
4. **经历与优势** —— 三段大厂实习 + 项目经历时间线、核心优势、获奖、软件工具
5. **收尾联系页** —— 仿 macOS 软件窗口 + 底部仿 macOS Dock（悬停放大 + 提示标签），整屏收尾

## 目录结构

```
public/
  img/img1–16.webp            # 首屏圆柱贴图（16 张 16:9 作品图，1280×720）
  videos/hero-clouds.mp4      # 首屏背景云层视频
  videos/hero-bg.mp4          # 备用 Hero 视频（未使用）
  assets/works/*.jpg          # 作品图（从个人作品集裁切）
  fonts/roboto-flex-*.woff2   # 本地可变字体
src/
  components/pages/variant-1/cylinder-carousel.tsx   # 首屏主组件（demo 原样移植）
  components/{loader,codrops-frame}.tsx              # 首屏加载动画与页面框架
  lib/variant-1/{data,shaders,utils,types}.ts        # 首屏数据、着色器与几何工具
  components/*.jsx                                   # 站点其余模块
  data/content.js                                    # 站点文案与作品数据
  styles/cinematic.src.css                           # Tailwind 入口（仅扫描首屏文件）
  styles/cinematic.css                               # 由 CLI 生成的静态 CSS
  styles/cinematic-app.css                           # 首屏样式 + 站点接入样式
```

## 与原始 demo 的差异（仅为接入站点所做的必要改动）

| 位置 | 改动 | 原因 |
| --- | --- | --- |
| `codrops-frame.tsx` | `react-router` 的 `Link` → 等价的 `<a>` | 避免与站点锚点导航冲突，渲染结果一致 |
| `cylinder-carousel.tsx` | 新增 `children` 插槽，渲染在 `#smooth-content` 内 | ScrollSmoother 以内容高度驱动滚动，站点内容必须同在其内 |
| `cylinder-carousel.tsx` | 移除 `<CodropsFrame>`（左上标题、右上 Demo 链接、左下 #标签） | 按需求只保留滚动动效 |
| `cylinder-carousel.tsx` | 移除对 `document.title` 的覆盖 | 浏览器标签保留站点自身标题 |
| `cylinder-carousel.tsx` | 首屏滚出/回到首屏时切换 `body.page--cinema` | 控制站点导航在首屏内隐藏、滚出后显示 |
| `cylinder-carousel.tsx` | 补充 `cancelAnimationFrame` 清理 | 开发环境 StrictMode 下防止重复渲染 |
| `main.jsx` | 移除 `StrictMode` | 与原始 demo 的生产行为保持一致 |
| Tailwind | 用 `@tailwindcss/cli` 生成静态 CSS | 项目 Vite 8 与 `@tailwindcss/vite` 版本不兼容 |
| `global.css` | 移除 `scroll-behavior: smooth` | 与 GSAP ScrollSmoother 冲突 |

首屏现已只保留滚动动效本身：WebGL 圆柱 + 相机运动 + 四段透视文案 + 粒子线 + 右下 Scroll 提示。
四段透视文案（英文）在 `src/lib/variant-1/data.ts` 的 `perspectives` 中，可替换为个人文案；
`src/components/codrops-frame.tsx` 仍然保留在项目中，若想恢复左右上下的演示页框架可直接引用。

## 定制指南

- **站点文案 / 作品 / 联系方式**：`src/data/content.js`
- **首屏文案**：`src/lib/variant-1/data.ts` 的 `perspectives`
- **首屏贴图**：替换 `public/img/img1–16.webp`（16 张 16:9 图片，按 `textureGrid` 的 8×2 自动拼接成圆柱）
- **首屏背景视频**：替换 `public/videos/hero-clouds.mp4`；清晰度/蒙版强度在 `src/styles/cinematic-app.css` 的
  `.cinema-bg-video`（opacity / filter）与 `.cinema-bg-mask`（渐变压暗）中调整

### 关于 16:9 不变形

圆柱表面比例必须等于贴图比例，否则照片会被拉伸。`cylinderConfig.height` 由下式反推：

```
height = 2πr × (rows × 9) / (cols × 16)
```

当前 r=2.5、8 列 × 2 行，得到 height≈2.209（原 demo 为 2，仅高约 10%），
因此每张照片在圆柱上的显示比例正好是 16:9。
- **配色**：`src/styles/global.css` 顶部 `:root` 变量
- **作品图**：替换 `public/assets/works/` 下的 jpg，或改 `content.js` 中的 `img` 路径

## License

首屏代码来自 [Codrops](https://tympanus.net/codrops/?p=103299)（MIT）。

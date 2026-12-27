import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const pagesBase = process.env.GITHUB_PAGES_BASE || "/";

// React + Vite 个人作品集
export default defineConfig({
  base: pagesBase,
  plugins: [react()],
  resolve: {
    alias: {
      // Codrops demo 源码中的 @/ 路径别名
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5129,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    target: "es2020",
    sourcemap: false,
  },
});

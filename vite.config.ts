import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages 托管：CI 环境下使用仓库子路径 base，本地开发用根路径。
// 仓库名占位符为 vibe-atlas，后续可按实际仓库名调整。
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/vibe-atlas/" : "/",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // 稳定的第三方依赖独立成 chunk：改版只失效业务代码，vendor 长缓存
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "vendor-react";
          if (/node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//.test(id)) return "vendor-motion";
          if (id.includes("node_modules/fuse.js/")) return "vendor-fuse";
        },
      },
    },
  },
});

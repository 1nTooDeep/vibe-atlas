import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages 托管：CI 环境下使用仓库子路径 base，本地开发用根路径。
// 仓库名占位符为 vibe-atlas，后续可按实际仓库名调整。
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/vibe-atlas/" : "/",
  plugins: [react(), tailwindcss()],
});

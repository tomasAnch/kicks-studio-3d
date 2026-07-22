import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { visualizer } from "rollup-plugin-visualizer"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Visualizer solo se activa pasando ANALYZE=1 (pnpm build --mode analyze
    // no aplica acá porque严重影响 build normal). Así no genera stats en deploy.
    process.env.ANALYZE
      ? visualizer({
          filename: "dist/stats.html",
          template: "treemap",
          gzipSize: true,
          emitFile: true,
        })
      : null,
  ].filter(Boolean),
  build: {
    // three.js vive en Scenechunk (~657KB, ya code-spliteado). El warning
    // de >500KB es informativo; sin forma de partirlo sin empeorar el cacheo.
    chunkSizeWarningLimit: 700,
  },
})
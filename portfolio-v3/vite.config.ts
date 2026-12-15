import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  /* served by Netlify at /portfolio-v3/, built into the root dist/ next to the other two */
  base: "/portfolio-v3/",
  build: { outDir: "../dist/portfolio-v3", emptyOutDir: true },
  server: { port: Number(process.env.PORT) || 5173 },
});

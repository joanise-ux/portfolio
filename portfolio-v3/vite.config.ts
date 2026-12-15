import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  /* the home page: built into the root of dist/, after the root build has put the other two there */
  base: "/",
  build: { outDir: "../dist", emptyOutDir: false },
  server: { port: Number(process.env.PORT) || 5173 },
});

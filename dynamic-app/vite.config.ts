import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const port = Number(process.env.PORT) || 5000;
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      // VITE_DEMO=1 builds run with no backend (in-memory data), for previews and sales demos.
      ...(process.env.VITE_DEMO
        ? {
            "firebase/app": path.resolve(import.meta.dirname, "src/demo/firebase-app.ts"),
            "firebase/auth": path.resolve(import.meta.dirname, "src/demo/firebase-auth.ts"),
            "firebase/database": path.resolve(import.meta.dirname, "src/demo/firebase-database.ts"),
          }
        : {}),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: { strict: true },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});

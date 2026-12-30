import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder as before, so existing deploy settings keep working.
  build: { outDir: "build", assetsInlineLimit: 0 },
  test: { environment: "jsdom", setupFiles: "./src/setupTests.js" },
});

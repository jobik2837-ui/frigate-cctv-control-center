import { defineConfig } from "vite";

export default defineConfig({
  test: { exclude: ["test/e2e/**", "node_modules/**"] },
  build: {
    lib: { entry: "src/main.ts", formats: ["es"], fileName: () => "frigate-cctv-panel.js" },
    outDir: "../custom_components/frigate_cctv/frontend",
    emptyOutDir: true,
    target: "es2022",
    minify: true,
    sourcemap: false,
  },
});

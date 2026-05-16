import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 4000 },
  resolve: {
    alias: {
      "@gymflow/shared": path.resolve(__dirname, "../../packages/shared/src/index.ts"),
    },
  },
});

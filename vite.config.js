import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    target: "es2020",
  },

  test: {
    globals: true,
    environment: "jsdom",
   setupFiles: "./src/tests/setup.js",
  },
});
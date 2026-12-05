import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Tests run in the Brazilian time zone on purpose: the date bugs fixed in
// src/lib/hours.js only show up in time zones behind UTC.
process.env.TZ = "America/Sao_Paulo";

// The project writes JSX in .js files (as create-next-app does), but Vite
// only parses JSX in .jsx files. This plugin enables JSX for .js files in src.
const jsxInJsFiles = {
  name: "jsx-in-js-files",
  enforce: "pre",
  async transform(code, id) {
    if (!/[\/]src[\/].*\.js$/.test(id)) return null;
    return transformWithOxc(code, id, {
      lang: "jsx",
      jsx: { runtime: "automatic" },
    });
  },
};

export default defineConfig({
  plugins: [jsxInJsFiles, react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.js"],
    globals: true,
    include: ["src/**/*.test.{js,jsx}"],
  },
});

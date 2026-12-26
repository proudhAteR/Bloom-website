// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { docsHastPlugin } from "./src/lib/docs-markdown-plugin.mjs";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: satteri({
      hastPlugins: [docsHastPlugin],
    }),
    shikiConfig: {
      theme: "catppuccin-mocha",
      wrap: true,
    },
  },
});

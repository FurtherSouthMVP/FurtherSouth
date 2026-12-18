// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://furthersouth.uk",
  build: { inlineStylesheets: "always" },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "frame-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
  integrations: [mdx(), sitemap()],
  fonts: [
    {
      provider: fontProviders.npm({ remote: false }),
      name: "Pacifico",
      cssVariable: "--font-pacifico",
      weights: [400],
      styles: ["normal"],
      fallbacks: ["cursive"],
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: "Quicksand Variable",
      cssVariable: "--font-quicksand",
      weights: ["300 700"],
      styles: ["normal"],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});

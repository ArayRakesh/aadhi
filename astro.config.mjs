// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://dazmo.space",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "file" }, // /cleancult -> cleancult.html (clean URLs on Cloudflare)
  vite: { plugins: [tailwindcss()] },
});

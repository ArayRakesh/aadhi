// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  trailingSlash: "ignore",
  build: { format: "file" }, // /cleancult -> cleancult.html (clean URLs on Cloudflare)
  vite: { plugins: [tailwindcss()] },
});

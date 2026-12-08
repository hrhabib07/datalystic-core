import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://datalysticcore.org",
  output: "static",
  trailingSlash: "never",
  integrations: [sitemap()],
});

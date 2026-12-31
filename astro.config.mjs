// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Used for full addresses in share pictures. A preview build can set SITE_URL.
  site: process.env.SITE_URL || "https://purpletrope.vercel.app",
  integrations: [react()],
  image: {
    service: { entrypoint: "./src/lib/image-service.mjs" },
  },
  redirects: {
    // The blog was replaced by Gather.
    "/blog": "/gather",
  },
});

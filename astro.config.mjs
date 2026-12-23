// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  image: {
    service: { entrypoint: "./src/lib/image-service.mjs" },
  },
  redirects: {
    // The blog was replaced by Gather.
    "/blog": "/gather",
  },
});

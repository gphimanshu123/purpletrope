// Astro's own image service, plus tuned AVIF output.
// AVIF with 4:2:0 colour at quality 60 matches the look of WebP at 80 in a
// file about a fifth smaller. Everything else goes through Astro unchanged.
import sharpService from "astro/assets/services/sharp";
import sharp from "sharp";

export default {
  ...sharpService,
  async transform(inputBuffer, options, config) {
    if (options.format !== "avif") return sharpService.transform(inputBuffer, options, config);

    const { quality, ...rest } = options;
    const resized = await sharpService.transform(inputBuffer, { ...rest, format: "png" }, config);
    const data = await sharp(resized.data)
      .avif({ quality: Number(quality) || 60, chromaSubsampling: "4:2:0" })
      .toBuffer();
    return { data, format: "avif" };
  },
};

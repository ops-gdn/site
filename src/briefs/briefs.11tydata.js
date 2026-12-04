import path from "node:path";
import Image from "@11ty/eleventy-img";

export default {
  layout: "layouts/brief.njk",
  tags: ["brief"],
  quickSections: ["bottom-line-up-front", "key-findings"],
  eleventyComputed: {
    // Social cards use the brief's cartoon as a 1200px JPEG: several link unfurlers
    // still drop WebP/AVIF without saying so. A brief without a cartoon gets a text card.
    ogImage: async (data) => {
      if (!data.cartoon?.src) return null;
      const input = path.join(path.dirname(data.page.inputPath), data.cartoon.src);
      const meta = await Image(input, { widths: [1200], formats: ["jpeg"], outputDir: "_site/assets/img/", urlPath: "/assets/img/" });
      return "https://dev.ops.gdn" + meta.jpeg[0].url;
    },
    ogImageAlt: (data) => data.cartoon?.alt ?? null,
    ogTitle: (data) => `Brief ${String(data.number).padStart(3, "0")} — ${data.headline} ${data.headline_em}`,
  },
};

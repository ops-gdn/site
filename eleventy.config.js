import fs from "node:fs";
import path from "node:path";
import { load as loadYaml } from "js-yaml";
import markdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import markdownItContainer from "markdown-it-container";
import Image from "@11ty/eleventy-img";
import { headings, memoSections, sectionize } from "./lib/memo.js";

const SITE_URL = "https://dev.ops.gdn";

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yml,yaml", (contents) => loadYaml(contents));

  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  // Raw data behind "Our own numbers" (e.g. Brief 005's per-site TLS survey), linked from
  // the brief so a reader can check any row. Without this the link builds and 404s.
  eleventyConfig.addPassthroughCopy({ "src/data": "data" });

  // One markdown-it instance for both the memo bodies and the `md` filters, so a
  // finding renders the same in the folder, the front-page card and the feed.
  const md = markdownIt({ html: true, typographer: true });
  md.use(markdownItAnchor, {
    // Ids must stay stable: the old single-page site linked to #b-findings etc.,
    // and those links are remapped onto these.
    slugify: (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    permalink: markdownItAnchor.permalink.linkInsideHeader({
      symbol: "§", placement: "after", class: "h-anchor",
      ariaHidden: false, renderAttrs: () => ({ "aria-label": "Link to this section" }),
    }),
  });
  // ::: vs wraps ::: established / ::: open (the two-column "shows vs doesn't"
  // block); ::: pull is a pull quote; ::: text-table left-aligns a table of words
  // (figures align right by default). Authors stay in Markdown, not hand-written HTML.
  for (const name of ["established", "open", "pull", "vs", "text-table"]) {
    md.use(markdownItContainer, name, {
      render: (tokens, idx) => (tokens[idx].nesting === 1 ? `<div class="md-${name}">\n` : "</div>\n"),
    });
  }
  // Each table cell carries its column's heading as data-label, so a ::: text-table can
  // stack into labelled rows on a phone. Four columns of words did not fit 360px and the
  // table scrolled sideways (Brief 003, "What governments have done").
  md.core.ruler.push("cell_labels", (state) => {
    let heads = [], col = 0, inHead = false;
    for (let i = 0; i < state.tokens.length; i++) {
      const t = state.tokens[i];
      if (t.type === "thead_open") { inHead = true; heads = []; }
      else if (t.type === "thead_close") inHead = false;
      else if (t.type === "tr_open") col = 0;
      else if (t.type === "th_open" && inHead) heads.push(state.tokens[i + 1].content);
      else if (t.type === "td_open") { if (heads[col]) t.attrSet("data-label", heads[col]); col++; }
    }
  });
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addFilter("md", (s) => md.renderInline(String(s ?? "")));
  eleventyConfig.addFilter("mdBlock", (s) => md.render(String(s ?? "")));

  // Images go under whatever the output folder is for this run. They were hardcoded to
  // _site, so the Tilt preview (--output .tilt/serve) wrote its images into the folder
  // the checks build and served pages with no images of their own.
  const imgOut = () => path.join(eleventyConfig.directories.output, "assets/img/");

  // Responsive images. Width list tops out at the source width; eleventy-img never upscales.
  eleventyConfig.addAsyncShortcode("image", async function (src, alt, sizes, cls = "", eager = false) {
    if (!alt) throw new Error(`image ${src}: alt text is required`);
    const input = src.startsWith("/") ? path.join("src", src) : path.join(path.dirname(this.page.inputPath), src);
    const meta = await Image(input, {
      widths: [480, 960, 1600, 2640],
      formats: ["avif", "webp"],
      outputDir: imgOut(),
      urlPath: "/assets/img/",
    });
    // Optional attributes are added only when set: generateHTML writes an undefined
    // value out literally (fetchpriority="undefined"), which html-validate caught.
    const attrs = { alt, sizes, loading: eager ? "eager" : "lazy", decoding: "async" };
    if (cls) attrs.class = cls;
    if (eager) attrs.fetchpriority = "high";
    return Image.generateHTML(meta, attrs);
  });

  // Social cards need a JPEG: several link unfurlers still drop WebP/AVIF silently.
  eleventyConfig.addAsyncShortcode("ogImage", async function (src) {
    const input = path.join(path.dirname(this.page.inputPath), src);
    const meta = await Image(input, { widths: [1200], formats: ["jpeg"], outputDir: imgOut(), urlPath: "/assets/img/" });
    return SITE_URL + meta.jpeg[0].url;
  });

  // The memo body as authored, minus front matter, for the downloadable .md. Read from
  // disk rather than re-typed, so the download can't drift from the page (the old
  // single-file site kept three copies of the brief and they had already diverged).
  eleventyConfig.addFilter("rawBody", (inputPath) =>
    fs.readFileSync(inputPath, "utf8").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim());

  // The garden photo behind the reading areas. Decorative, so alt is empty on purpose:
  // a screen reader announcing "photo of a garden" before every brief is noise.
  eleventyConfig.addAsyncShortcode("gardenBg", async function (eager = false) {
    // The source is 1344px wide (local FLUX render); eleventy-img never upscales, so
    // these are the only widths it can make.
    const meta = await Image("src/assets/img/garden.jpg", {
      widths: [800, 1344],
      formats: ["avif", "webp", "jpeg"],
      outputDir: imgOut(),
      urlPath: "/assets/img/",
    });
    const attrs = { alt: "", sizes: "100vw", class: "garden-photo", loading: eager ? "eager" : "lazy", decoding: "async" };
    if (eager) attrs.fetchpriority = "high";
    return Image.generateHTML(meta, attrs);
  });

  eleventyConfig.addFilter("absUrl", (url) => new URL(url, SITE_URL).href);
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("longDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("shortDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("pad3", (n) => String(n).padStart(3, "0"));
  eleventyConfig.addFilter("pad2", (n) => String(n).padStart(2, "0"));

  eleventyConfig.addFilter("headings", headings);
  eleventyConfig.addFilter("sectionize", sectionize);
  eleventyConfig.addFilter("memoSections", memoSections);
  eleventyConfig.addFilter("readingMinutes", (text) => Math.max(1, Math.round(String(text).split(/\s+/).length / 230)));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("stripTags", (s) => String(s ?? "").replace(/<[^>]+>/g, ""));

  eleventyConfig.addCollection("briefs", (api) =>
    api.getFilteredByTag("brief").sort((a, b) => a.data.number - b.data.number));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}

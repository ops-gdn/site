// Post-build checks on _site. Each one guards a way this site has failed, or could
// fail, while still building cleanly and serving 200s.
import fs from "node:fs";
import path from "node:path";

const SITE = "_site";
const errors = [];
const warnings = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
}
const files = walk(SITE);
const htmlFiles = files.filter((f) => f.endsWith(".html"));
if (!htmlFiles.length) {
  console.error(`check-site: no HTML in ${SITE}/ — run the build first`);
  process.exit(1);
}

const idsByFile = new Map();
const idsOf = (file) => {
  if (!idsByFile.has(file)) {
    const html = fs.readFileSync(file, "utf8");
    idsByFile.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsByFile.get(file);
};

// Maps a site URL path to the file that would serve it, or null.
function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const candidates = clean.endsWith("/") ? [clean + "index.html"] : [clean, clean + "/index.html", clean + ".html"];
  for (const c of candidates) {
    const f = path.join(SITE, c);
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const rel = "/" + path.relative(SITE, file).split(path.sep).join("/");
  const pageUrl = rel.replace(/index\.html$/, "");

  // 1. Page weight. The single-file site inlined 2 MB of base64 images, so every
  //    visitor paid for both pictures before seeing any text.
  const kb = Buffer.byteLength(html) / 1024;
  if (kb > 120) errors.push(`${rel}: ${kb.toFixed(0)} KB of HTML (budget 120 KB)`);
  for (const m of html.matchAll(/data:image\/[a-z]+;base64,([A-Za-z0-9+/=]+)/g)) {
    if (m[1].length > 8 * 1024) errors.push(`${rel}: ${(m[1].length / 1024).toFixed(0)} KB inline base64 image; ship it as a file`);
  }

  // 2. Every internal link, image and anchor points at something that exists.
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    const [p, hash] = ref.split("#");
    const target = p === "" ? file : resolve(new URL(p, "https://x" + pageUrl).pathname);
    if (!target) { errors.push(`${rel}: broken link ${ref}`); continue; }
    if (hash && target.endsWith(".html") && !idsOf(target).has(hash)) errors.push(`${rel}: ${ref} — no element with id "${hash}"`);
  }
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const part of m[1].split(",")) {
      const u = part.trim().split(/\s+/)[0];
      if (u && !resolve(u)) errors.push(`${rel}: srcset entry missing: ${u}`);
    }
  }

  // 3. Third-party requests. The footer says fonts are served from this site and
  //    nothing tracks readers; a stray Google Fonts link would make that false.
  for (const m of html.matchAll(/<(?:link|script|img|iframe)[^>]+(?:href|src)="(https?:\/\/[^"]+)"/g)) {
    const host = new URL(m[1]).host;
    if (host !== "dev.ops.gdn") errors.push(`${rel}: loads a third-party resource on page load: ${m[1]}`);
  }
}

// 4. Each brief: the download matches the page, and sources are honest about links.
const briefDirs = fs.readdirSync(path.join(SITE, "briefs"), { withFileTypes: true }).filter((d) => d.isDirectory());
if (!briefDirs.length) errors.push("no briefs were built");
for (const d of briefDirs) {
  const dir = path.join(SITE, "briefs", d.name);
  const page = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const mdFile = path.join(dir, "brief.md");
  if (!fs.existsSync(mdFile)) { errors.push(`briefs/${d.name}: brief.md download missing`); continue; }
  const md = fs.readFileSync(mdFile, "utf8");
  // The first finding must appear in both: catches the download and the page drifting
  // apart, which the old site's three hand-kept copies had already done.
  const firstFinding = page.match(/<h2 id="key-findings"[\s\S]*?<li>([\s\S]*?)<\/li>/)?.[1]
    ?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (!firstFinding) errors.push(`briefs/${d.name}: no Key findings list on the page`);
  else if (!md.replace(/\*\*/g, "").replace(/\s+/g, " ").includes(firstFinding.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").slice(0, 25)))
    errors.push(`briefs/${d.name}: brief.md does not contain the page's first finding ("${firstFinding}…")`);
  // A brief with a cartoon must ship it as its social card. The first rebuild defined the
  // card helper and never called it, so shared links showed no picture and nothing failed.
  if (page.includes('<figure class="cartoon">')) {
    const og = page.match(/<meta property="og:image" content="https:\/\/dev\.ops\.gdn([^"]+)"/)?.[1];
    if (!og) errors.push(`briefs/${d.name}: has a cartoon but no og:image`);
    else if (!resolve(og)) errors.push(`briefs/${d.name}: og:image ${og} is not in the build`);
  }
  const pending = (page.match(/class="pending"/g) || []).length;
  if (pending) warnings.push(`briefs/${d.name}: ${pending} source(s) shown as "link pending"`);
}

// 5. The feed carries every brief.
const feed = fs.readFileSync(path.join(SITE, "feed.xml"), "utf8");
const entries = (feed.match(/<entry>/g) || []).length;
if (entries !== briefDirs.length) errors.push(`feed.xml has ${entries} entries for ${briefDirs.length} briefs`);

for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`FAIL  ${e}`);
console.log(`check-site: ${htmlFiles.length} pages, ${briefDirs.length} brief(s), ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);

// Filters that read the rendered memo HTML. Kept out of eleventy.config.js so the
// unit tests can exercise them without running a build.

// The memo's h2 headings, for the table of contents. Reads the rendered HTML so the
// TOC can never list a section the memo doesn't have.
export function headings(html) {
  return [...String(html).matchAll(/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/gs)].map((m) => ({
    id: m[1],
    text: m[2].replace(/<a class="h-anchor".*?<\/a>/s, "").replace(/<[^>]+>/g, "").trim(),
  }));
}

// Wraps each h2 section of the memo so "90 seconds" mode can hide whole sections.
// Without the wrapper, hiding by sibling selectors silently breaks the first time a
// brief puts a pull quote or second list under Key findings.
export function sectionize(html, quick = []) {
  return String(html)
    .split(/(?=<h2 id=")/)
    .map((chunk) => {
      const id = chunk.match(/^<h2 id="([^"]+)"/)?.[1];
      // Text before the first heading has no section to belong to; treat it as full-only
      // rather than letting it leak into the 90-second view.
      if (!id) return chunk.trim() ? `<div class="memo-sec" data-quick="no">${chunk}</div>` : chunk;
      return `<section class="memo-sec" data-quick="${quick.includes(id) ? "yes" : "no"}" aria-labelledby="${id}">${chunk}</section>`;
    })
    .join("");
}

// The memo split into sheets, one per h2 section, for the folder's loose pages.
// Same split as sectionize(), returned as data so the template can number the
// sheets and slot extra ones (the numbers sheet) between sections.
export function memoSections(html, quick = []) {
  return String(html)
    .split(/(?=<h2 id=")/)
    .filter((chunk) => chunk.trim())
    .map((chunk) => {
      const id = chunk.match(/^<h2 id="([^"]+)"/)?.[1] ?? null;
      return { id, quick: id !== null && quick.includes(id), html: chunk };
    });
}

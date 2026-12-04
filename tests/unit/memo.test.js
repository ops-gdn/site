import { test } from "node:test";
import assert from "node:assert/strict";
import { headings, sectionize } from "../../lib/memo.js";

const memo = [
  '<h2 id="bottom-line-up-front" tabindex="-1">Bottom line up front <a class="h-anchor" href="#bottom-line-up-front">§</a></h2><p>BLUF</p>',
  '<h2 id="key-findings" tabindex="-1">Key findings <a class="h-anchor" href="#key-findings">§</a></h2><ul><li>one</li></ul>',
  '<div class="md-pull"><p>quote</p></div>',
  '<h2 id="background" tabindex="-1">Background <a class="h-anchor" href="#background">§</a></h2><p>long</p>',
].join("\n");

test("headings lists every h2 with its anchor symbol stripped", () => {
  assert.deepEqual(headings(memo), [
    { id: "bottom-line-up-front", text: "Bottom line up front" },
    { id: "key-findings", text: "Key findings" },
    { id: "background", text: "Background" },
  ]);
});

test("sectionize marks only the quick sections as visible in 90-second mode", () => {
  const out = sectionize(memo, ["bottom-line-up-front", "key-findings"]);
  assert.match(out, /data-quick="yes" aria-labelledby="bottom-line-up-front"/);
  assert.match(out, /data-quick="yes" aria-labelledby="key-findings"/);
  assert.match(out, /data-quick="no" aria-labelledby="background"/);
});

// The failure this replaces: CSS sibling selectors (#key-findings ~ ul ~ *) hid
// everything after the first list, so a pull quote under Key findings vanished in quick
// mode, and a second list would have leaked the rest of the memo. Sections travel whole.
test("content under a quick section stays with that section", () => {
  const out = sectionize(memo, ["key-findings"]);
  const kf = out.slice(out.indexOf('aria-labelledby="key-findings"'), out.indexOf('aria-labelledby="background"'));
  assert.match(kf, /md-pull/);
});

test("text before the first heading is never shown in quick mode", () => {
  const out = sectionize("<p>preamble</p>" + memo, ["bottom-line-up-front"]);
  assert.match(out, /^<div class="memo-sec" data-quick="no"><p>preamble<\/p>/);
});

test("memoSections returns one sheet per section, flagged for 90-second mode", async () => {
  const { memoSections } = await import("../../lib/memo.js");
  const sheets = memoSections(memo, ["key-findings"]);
  assert.deepEqual(sheets.map((s) => [s.id, s.quick]), [
    ["bottom-line-up-front", false], ["key-findings", true], ["background", false]]);
  // The pull quote travels with Key findings, as in sectionize().
  assert.match(sheets[1].html, /md-pull/);
});

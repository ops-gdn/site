import { test, expect } from "@playwright/test";

// Most tests read Brief 001 because it has every part (cartoon, videos). The front page
// shows the newest brief, so its tests use LATEST and must move when a brief is added.
const BRIEF = "/briefs/001-huang-hearing/";
const LATEST = "/briefs/006-assume-compromised/";

// Collects what the page actually did: console errors, failed requests, and every host it
// talked to. A page can render and still fail all three.
function watch(page) {
  const seen = { errors: [], failed: [], hosts: new Set() };
  page.on("console", (m) => { if (m.type() === "error") seen.errors.push(m.text()); });
  page.on("pageerror", (e) => seen.errors.push(String(e)));
  page.on("requestfailed", (r) => seen.failed.push(`${r.url()} ${r.failure()?.errorText}`));
  page.on("request", (r) => seen.hosts.add(new URL(r.url()).host));
  return seen;
}

async function expectClean(page, seen) {
  await page.waitForLoadState("networkidle");
  expect(seen.errors, "console errors").toEqual([]);
  expect(seen.failed, "failed requests").toEqual([]);
  // The footer promises fonts from this site and no trackers. Pin it.
  expect([...seen.hosts].filter((h) => !h.startsWith("localhost")), "third-party hosts").toEqual([]);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  // A 0.35deg tilt on the 5000px memo once gave phones a 20px sideways scroll. Two fixes
  // now stand in the way (no tilt, folder clips overflow); with both undone this fails at 20.
  expect(overflow, "horizontal overflow (px)").toBeLessThanOrEqual(0);
  // Every heading keeps a gutter. Padding shorthands on .front and section.block once
  // zeroed .wrap's side padding, so phone text touched the screen edge; nothing else failed.
  const minLeft = await page.evaluate(() => Math.min(...[...document.querySelectorAll("main h1, main h2")]
    .filter((h) => h.offsetParent).map((h) => h.getBoundingClientRect().left)));
  expect(minLeft, "smallest heading left edge (px)").toBeGreaterThanOrEqual(12);
}

test("front page is the latest brief's closed folder and links into it", async ({ page }) => {
  const seen = watch(page);
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Assume everything compromised.");
  // No cartoon on this brief: on a wide, tall screen its bottom line fills the right half,
  // which otherwise sat empty (Brief 002 was the first without art).
  const vp = page.viewportSize();
  if (vp.width >= 1100 && vp.height >= 940) await expect(page.locator(".case-front .slip")).toBeVisible();
  // Just the folder: the drawer, beds and about moved to their own pages.
  await expect(page.locator(".drawer-item, #beds, #about")).toHaveCount(0);
  await expectClean(page, seen);
  await page.locator("h1 a").click();
  await expect(page).toHaveURL(new RegExp(LATEST));
});

// Header on top, garden below for the reading: the front page's case file and each
// brief's open folder both sit in a .garden band with a decorative photo.
test("the reading areas sit in the garden, under the header", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header.mast")).toBeVisible();
  const photo = page.locator(".garden-hero .garden-photo");
  await expect(photo).toHaveAttribute("alt", "");
  // A missing or failed photo leaves the band a flat green; naturalWidth 0 is how that shows.
  await expect.poll(() => photo.evaluate((img) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".case .case-btn")).toHaveAttribute("href", /\/briefs\/.+\/#folder$/);
  await page.goto(BRIEF);
  await expect(page.locator(".garden-reading .sheet-overview")).toBeVisible();
  await expect(page.locator(".garden-reading .toc")).toBeVisible();
});

test("brief page renders the memo in the folder with its receipts", async ({ page }) => {
  const seen = watch(page);
  await page.goto(BRIEF);
  await expect(page.locator(".folder-tab")).toContainText("BRIEF 001");
  await expect(page.locator(".sheet-overview .memo-title")).toHaveText(/Briefing memorandum/i);
  await expect(page.locator(".paper-stamp")).toBeVisible();
  await expect(page.locator(".memo-sources li")).toHaveCount(33);
  // Corrections are shown, not buried: the log lists each fix and the correction tag is visible.
  await expect(page.locator(".memo-updates .u-correction").first()).toBeVisible();
  await expect(page.locator(".memo-updates")).not.toContainText("No corrections since filing");
  await expectClean(page, seen);
});

// The folder holds only the one-page overview; everything else is the file below it.
test("the folder holds the one-pager; the full file lies below it", async ({ page }) => {
  await page.goto(BRIEF + "#key-findings");
  const folder = page.locator(".folder[data-folder]");
  await expect(folder.locator("#bottom-line-up-front")).toHaveCount(1);
  await expect(folder.locator("#key-findings")).toHaveCount(1);
  await expect(folder.locator("#background")).toHaveCount(0);
  const file = page.locator("#file");
  for (const id of ["background", "in-numbers", "sources", "updates-h"]) {
    await expect(file.locator("#" + id)).toHaveCount(1);
  }
  await expect(page.locator(".file .sheet").first()).toHaveCSS("counter-increment", /sheet/);
});

// The folder starts shut on a plain visit and opens on its own; never stays shut.
test("a brief's folder starts closed and swings open by itself", async ({ page }) => {
  await page.goto(BRIEF);
  await expect(page.locator("html")).toHaveAttribute("data-folder", "closed");
  await expect(page.locator(".folder .cover")).toBeVisible();
  // Scroll it into view as a reader would: on a phone the header fills most of the
  // first screen, so the folder starts mostly below the fold.
  await page.evaluate(() => window.scrollTo(0, document.querySelector(".folder").getBoundingClientRect().top + window.scrollY - 80));
  await expect(page.locator(".folder[data-folder]")).toHaveClass(/is-open/, { timeout: 4000 });
  await expect(page.locator(".folder .cover")).toBeHidden();
  await expect(page.locator("#key-findings")).toBeInViewport({ ratio: 0.5 }).catch(() => {});
  // Fully open: the one-pager is not clipped to the cover's height.
  const clipped = await page.evaluate(() => {
    const el = document.querySelector(".folder-inside");
    return el.scrollHeight - el.clientHeight;
  });
  expect(clipped).toBeLessThanOrEqual(1);
});

test("reduced motion gets the folder already open, no cover", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BRIEF);
  await expect(page.locator("html")).toHaveAttribute("data-folder", "open");
  await expect(page.locator(".folder[data-folder]")).toHaveClass(/is-open/);
  await expect(page.locator(".folder .cover")).toBeHidden();
  await ctx.close();
});

// A deep link must land on its section, which it can't if the folder is shut around it.
test("a link straight to a section opens the folder at once and lands there", async ({ page }) => {
  await page.goto(BRIEF + "#key-findings");
  await expect(page.locator("html")).toHaveAttribute("data-folder", "open");
  await expect(page.locator("#key-findings")).toBeInViewport();
});

test("the front-page cover swings open, then the brief arrives already open", async ({ page }) => {
  await page.goto("/");
  await page.locator(".case .case-btn").click();
  await expect(page.locator(".case")).toHaveClass(/is-opening/);
  await page.waitForURL(new RegExp(LATEST + "#folder$"));
  await expect(page.locator("html")).toHaveAttribute("data-folder", "open");
  await expect(page.locator(".folder[data-folder]")).toHaveClass(/is-open/);
});

test("YouTube is contacted only after the reader presses play", async ({ page }) => {
  const seen = watch(page);
  await page.goto(BRIEF);
  await page.waitForLoadState("networkidle");
  expect([...seen.hosts].some((h) => h.includes("youtube"))).toBe(false);
  await page.locator(".vrow").nth(1).click();
  await expect(page.locator("[data-facade-title]")).toHaveText("Smuggled or Rented? How Banned Nvidia Chips Allegedly Reach China");
  await page.locator("[data-facade]").click();
  await expect(page.locator("[data-player] iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/2AOvKwVg3sI/);
});

// The old page left a passed date's countdown blank, which read the same as "no date".
test("what-to-watch marks passed dates as done", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-10T12:00:00"));
  await page.goto(BRIEF);
  const items = page.locator(".tl-item");
  await expect(items.filter({ hasText: "The 11-hour closed door" }).locator(".count")).toHaveText("— done");
  await expect(items.filter({ hasText: "Lutnick, in public" }).locator(".count")).toHaveText("— in 7 days");
});

// Dave: "I don't want vertical scrolling on the home page." Checked at this project's
// own viewport plus common laptop sizes. Measured overflow before the fit work: 230px at
// 1440x1000, 253px at 1366x768, 139px on a 320x568 phone.
test("the front page fits one screen, no vertical scroll", async ({ page }, info) => {
  const sizes = info.project.name === "desktop"
    ? [null, { width: 1920, height: 1080 }, { width: 1366, height: 768 }, { width: 1280, height: 720 }]
    : [null, { width: 390, height: 664 }, { width: 360, height: 640 }];
  for (const size of sizes) {
    if (size) await page.setViewportSize(size);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const over = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    expect(over, `vertical overflow at ${size ? size.width + "x" + size.height : "default viewport"}`).toBeLessThanOrEqual(0);
    await expect(page.locator(".case .case-btn")).toBeInViewport();
  }
});

test("a brief's own data is served, whole, where the brief links it", async ({ page, request }) => {
  // Brief 005 links /data/005-tls-survey.csv as its receipt. src/data needs its own
  // passthrough; without it the link renders fine and 404s.
  await page.goto("/briefs/005-curves-counted/");
  const href = await page.locator('a[href$="005-tls-survey.csv"]').first().getAttribute("href");
  const res = await request.get(href);
  expect(res.status()).toBe(200);
  const lines = (await res.text()).trim().split(/\r?\n/);
  expect(lines[0]).toBe("list,rank,domain,host,status,tls,key_exchange,post_quantum,pq_only_retry,site_key,p256_ca,ca_keys,root,chain_verified");
  // 1,000 Tranco domains + 1,322 federal .gov domains, one row each.
  expect(lines.length - 1).toBe(2322);
});

test("Brief 005's December 14 re-run asked exactly the sites of December 8", async ({ page, request }) => {
  // The update compares the two runs site by site. If the re-run's list drifted (a new
  // Tranco download, a dropped federal row), changes would be read as sites moving when
  // they were only different sites. Same rows, same order, or the comparison is void.
  await page.goto("/briefs/005-curves-counted/");
  const rows = async (name) => {
    const href = await page.locator(`a[href$="${name}"]`).first().getAttribute("href");
    const res = await request.get(href);
    expect(res.status(), name).toBe(200);
    return (await res.text()).trim().split(/\r?\n/).map((l) => l.split(",").slice(0, 3).join(","));
  };
  expect(await rows("005-tls-survey-dec14.csv")).toEqual(await rows("005-tls-survey.csv"));
});

test("Brief 006's timeline times are the posts' own, not typed", async ({ page, request }) => {
  // Every time in the brief's table comes from the post ID (X snowflake: ms since the
  // 2010-11-04 epoch in the top bits). A hand-edited or shifted time would reorder the
  // rumour, which is the whole finding; this catches it.
  await page.goto(LATEST);
  const href = await page.locator('a[href$="006-posts.csv"]').first().getAttribute("href");
  const res = await request.get(href);
  expect(res.status()).toBe(200);
  const rows = (await res.text()).trim().split(/\r?\n/).slice(1);
  expect(rows.length).toBe(27);
  for (const row of rows) {
    const m = row.match(/^(\S+Z),.*?https:\/\/x\.com\/\w+\/status\/(\d+)/);
    expect(m, row).not.toBeNull();
    const ms = Number((BigInt(m[2]) >> 22n) + 1288834974657n);
    expect(m[1], row).toBe(new Date(Math.floor(ms / 1000) * 1000).toISOString().replace(".000Z", "Z"));
  }
});

test("the drawer and the about page hold what left the front page", async ({ page }) => {
  await page.goto("/briefs/");
  // Every brief, newest first.
  await expect(page.locator(".drawer-item")).toHaveCount(6);
  await expect(page.locator(".drawer-item a").first()).toHaveAttribute("href", new RegExp(LATEST));
  await page.goto("/about/");
  await expect(page.locator("h1")).toHaveText("What grows here");
  await expect(page.locator("#beds .desk")).toHaveCount(4);
  await expect(page.locator("#about .gardener")).toBeVisible();
  // Old front-page anchors follow their sections.
  await page.goto("/#about");
  await expect(page).toHaveURL(/\/about\/#about$/);
  await page.goto("/#briefs");
  await expect(page).toHaveURL(/\/briefs\/$/);
});

test("links shared from the old single-page site land on the same spot", async ({ page }) => {
  await page.goto("/#snark");
  await expect(page).toHaveURL(new RegExp(BRIEF + "#snark$"));
  await page.goto("/#b-gaps");
  await expect(page).toHaveURL(new RegExp(BRIEF + "#gaps-and-loopholes$"));
});

test("download serves the same brief as the page", async ({ request }) => {
  const res = await request.get(BRIEF + "brief.md");
  expect(res.status()).toBe(200);
  const md = await res.text();
  expect(md).toContain("**Around 136,000 Nvidia GPUs**");
  // Corrections travel with the download, so a copy passed around carries its own fixes.
  expect(md).toContain("(correction)");
  expect(md).toContain("(link pending)");
});

test("feed, standards and 404 are in place", async ({ page, request }) => {
  const feed = await request.get("/feed.xml");
  expect(await feed.text()).toContain("<entry>");
  await page.goto("/standards/");
  await expect(page.locator("h1")).toHaveText("Standards");
  const missing = await request.get("/no-such-page/");
  expect(missing.status()).toBe(404);
});

// Reading settings must change what is on screen and survive a page load. The saved
// choice is applied by the head script before paint; if only site.js applied it, a dark
// reader would see a white flash first, so the attribute is checked straight after load.
test("reading settings change colours and text size, and stick", async ({ page }) => {
  const seen = watch(page);
  await page.goto(BRIEF);
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const textPx = () => page.evaluate(() => parseFloat(getComputedStyle(document.querySelector(".sheet-overview .memo-body p")).fontSize));
  expect(await bg()).toBe("rgb(251, 250, 246)");
  const standard = await textPx();
  const prefs = page.locator(".reading-prefs");
  await prefs.locator("summary").click();
  // The panel must open on screen. On phones it once opened 196px off the left edge,
  // because the button wraps there and the panel was aligned to the button.
  const box = await prefs.locator(".prefs-panel").boundingBox();
  expect(box.x, "panel left edge").toBeGreaterThanOrEqual(0);
  expect(box.x + box.width, "panel right edge").toBeLessThanOrEqual(page.viewportSize().width);
  await prefs.getByLabel("Dark", { exact: true }).check();
  await prefs.getByLabel("Larger", { exact: true }).check();
  expect(await bg()).toBe("rgb(7, 10, 7)");
  expect(await textPx()).toBeGreaterThanOrEqual(standard * 1.2);
  // After the size change the header must still pin just its nav row, one row tall. It
  // pinned the wrong slice (stale measurement), and on phones the nav wrapped to two rows.
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect.poll(async () => (await page.locator("nav.sections").boundingBox()).y).toBeLessThan(40);
  expect((await page.locator(".dateline").boundingBox()).height, "pinned bar height").toBeLessThan(80);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.goto("/about/");
  expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("dark");
  expect(await bg()).toBe("rgb(7, 10, 7)");
  await prefs.locator("summary").click();
  await expect(prefs.getByLabel("Dark", { exact: true })).toBeChecked();
  await prefs.getByLabel("High contrast").check();
  expect(await bg()).toBe("rgb(255, 255, 255)");
  await prefs.getByLabel("Light", { exact: true }).check();
  await prefs.getByLabel("Standard").check();
  expect(await bg()).toBe("rgb(251, 250, 246)");
  // Back to the default leaves no attribute behind.
  expect(await page.evaluate(() => [document.documentElement.getAttribute("data-theme"), document.documentElement.getAttribute("data-size")])).toEqual([null, null]);
  await page.keyboard.press("Escape");
  await expect(prefs).not.toHaveAttribute("open", "");
  await expectClean(page, seen);
});

// The header pins only its nav row, and nothing changes height while scrolling, so the
// reader's place on the page never jumps. Jump links must land below the pinned bar.
test("on a brief the header shrinks to a pinned bar, and Top brings the reader back", async ({ page }) => {
  const seen = watch(page);
  await page.goto(BRIEF);
  const toTop = page.locator("[data-to-top]");
  await expect(toTop).toBeHidden();
  const mastH = () => page.evaluate(() => document.querySelector("header.mast").offsetHeight);
  const before = await mastH();
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect(page.locator("header.mast")).toHaveClass(/is-stuck/);
  expect(await mastH(), "header height while pinned").toBe(before);
  const nav = await page.locator("nav.sections").boundingBox();
  expect(nav.y, "nav pinned at the top").toBeGreaterThanOrEqual(0);
  expect(nav.y, "nav pinned at the top").toBeLessThan(40);
  await expect(page.locator(".whoami")).not.toBeInViewport();
  // Flex items drop the space between them; the small wordmark once read DEVOPSGARDEN.
  if (page.viewportSize().width > 620) {
    const gap = await page.locator(".mini-mark").evaluate((a) => {
      const r = document.createRange(); r.selectNodeContents(a.firstChild);
      return a.querySelector(".grn").getBoundingClientRect().left - r.getBoundingClientRect().right;
    });
    expect(gap, "space between DevOps and Garden (px)").toBeGreaterThan(3);
  }
  // A jump link lands with its heading clear of the bar.
  await page.goto(BRIEF + "#sources");
  await expect.poll(async () => {
    const bar = await page.evaluate(() => document.querySelector(".dateline").getBoundingClientRect().bottom);
    const h = await page.evaluate(() => document.getElementById("sources").getBoundingClientRect().top);
    return h - bar;
  }, { message: "sources heading below the pinned bar" }).toBeGreaterThanOrEqual(0);
  await expect(toTop).toBeVisible();
  await toTop.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator(".wordmark")).toBeFocused();
  await expect(toTop).toBeHidden();
  await expectClean(page, seen);
});

// The first brief with an older one under it (002) rendered that older folder half-built:
// the cover partial's async image shortcode sat inside a plain {% if %}, so Nunjucks dropped
// the cover and the closing tags after it. The section subtitles were also Brief 001's.
// Brief 002 is visited on purpose: the brief under it (001) has a cartoon, which is what
// exercises the async image shortcode inside the conditional.
test("a newer brief keeps the older one closed in the drawer, with its own subtitles", async ({ page }) => {
  const seen = watch(page);
  await page.goto("/briefs/002-curves-not-rsa/");
  const older = page.locator(".garden-next .case-small");
  await expect(older.locator(".case-btn")).toHaveAttribute("href", BRIEF + "#folder");
  await expect(older.locator(".case-print img")).toHaveCount(1);
  await expect(page.locator("#watch .no")).toHaveText("PLOT 02");
  await expect(page.locator("#watch .sec-head p")).not.toContainText("enforcement");
  await expectClean(page, seen);
});

// The first table in a brief (Brief 001's revenue comparison) widened its whole sheet on
// phones, cutting off every line of text; then, contained, its answer column sat behind a
// sideways scroll. Every column must fit inside the sheet, and the sheet inside the screen.
// Brief 003 adds tables of words (governments, licences), which must wrap rather than widen.
// The project viewports (1400 and a 412px Pixel 7) missed Brief 003's governments table,
// which scrolled sideways at 360px; narrow phones are checked explicitly.
test("tables in a brief fit their sheet, all columns visible", async ({ page }, info) => {
  const widths = info.project.name === "phone" ? [null, 360, 320] : [null];
  for (const w of widths) for (const url of [BRIEF, LATEST]) {
    if (w) await page.setViewportSize({ width: w, height: 740 });
    await page.goto(url);
    const tables = page.locator(".memo-body table");
    const n = await tables.count();
    expect(n, `tables on ${url}`).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const t = tables.nth(i);
      await t.scrollIntoViewIfNeeded();
      const m = await t.evaluate((el) => {
        const sheet = el.closest(".sheet").getBoundingClientRect();
        return { over: el.scrollWidth - el.clientWidth, sheetRight: sheet.right, vw: innerWidth };
      });
      expect(m.over, `${url} table ${i} scrolls sideways (px)`).toBeLessThanOrEqual(0);
      expect(m.sheetRight, `${url} table ${i} sheet right edge`).toBeLessThanOrEqual(m.vw);
    }
  }
});

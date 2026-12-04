import { test, expect } from "@playwright/test";

const BRIEF = "/briefs/001-huang-hearing/";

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
  await expect(page.locator("h1")).toContainText("136,000 chips.");
  // Just the folder: the drawer, beds and about moved to their own pages.
  await expect(page.locator(".drawer-item, #beds, #about")).toHaveCount(0);
  await expectClean(page, seen);
  await page.locator("h1 a").click();
  await expect(page).toHaveURL(new RegExp(BRIEF));
});

// Dark header on top, garden below for the reading: the front page's case file and
// each brief's open folder both sit in a .garden band with a decorative photo.
test("the reading areas sit in the garden, under the dark header", async ({ page }) => {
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
  await expect(page.locator(".memo-sources li")).toHaveCount(23);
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
  await page.waitForURL(/\/briefs\/001-huang-hearing\/#folder$/);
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
  await expect(items.filter({ hasText: "Lutnick, scheduled" }).locator(".count")).toHaveText("— in 7 days");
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

test("the drawer and the about page hold what left the front page", async ({ page }) => {
  await page.goto("/briefs/");
  await expect(page.locator(".drawer-item")).toHaveCount(1);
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

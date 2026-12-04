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

test("front page leads with the newest brief and lists every brief", async ({ page }) => {
  const seen = watch(page);
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("23 senators.");
  await expect(page.locator(".drawer-item")).toHaveCount(2);
  await expect(page.locator(".drawer-item").first()).toContainText("BRIEF 002");
  await expectClean(page, seen);
  await page.locator("h1 a").click();
  await expect(page).toHaveURL(/\/briefs\/002-questions-they-should-have-asked\/$/);
});

test("a brief without a cartoon renders its hero and a text-only social card", async ({ page }) => {
  const seen = watch(page);
  await page.goto("/briefs/002-questions-they-should-have-asked/");
  await expect(page.locator("figure.cartoon")).toHaveCount(0);
  await expect(page.locator(".bluf")).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
  // Every source in this brief is linked; none may fall back to "link pending".
  await expect(page.locator(".memo-sources .pending")).toHaveCount(0);
  await expect(page.locator("#snark p").first()).toContainText("automatically generated transcript");
  await expectClean(page, seen);
});

test("Brief 001's social card points at its cartoon", async ({ page, request }) => {
  await page.goto(BRIEF);
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toMatch(/^https:\/\/dev\.ops\.gdn\/assets\/img\/.+\.jpeg$/);
  const res = await request.get(new URL(og).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/jpeg");
});

test("brief page renders the memo in the folder with its receipts", async ({ page }) => {
  const seen = watch(page);
  await page.goto(BRIEF);
  await expect(page.locator(".folder-tab")).toContainText("BRIEF 001");
  await expect(page.locator(".memo-title")).toHaveText(/Briefing memorandum/i);
  await expect(page.locator(".paper-stamp")).toBeVisible();
  await expect(page.locator(".memo-sources li")).toHaveCount(9);
  await expect(page.locator(".memo-updates")).toContainText("No corrections since filing");
  await expectClean(page, seen);
});

test("90 seconds mode hides the long sections and survives a reload", async ({ page }) => {
  await page.goto(BRIEF);
  const background = page.locator("#background");
  await expect(background).toBeVisible();
  await page.getByRole("button", { name: "90 seconds" }).click();
  await expect(background).toBeHidden();
  await expect(page.locator("#key-findings")).toBeVisible();
  await expect(page.locator("#videos")).toBeHidden();
  await expect(page.locator("#sources")).toBeVisible();
  await page.reload();
  await expect(background).toBeHidden();
  await page.getByRole("button", { name: "Full brief" }).click();
  await expect(background).toBeVisible();
});

test("YouTube is contacted only after the reader presses play", async ({ page }) => {
  const seen = watch(page);
  await page.goto(BRIEF);
  await page.waitForLoadState("networkidle");
  expect([...seen.hosts].some((h) => h.includes("youtube"))).toBe(false);
  await page.locator(".vrow").nth(1).click();
  await expect(page.locator("[data-facade-title]")).toHaveText("How Banned Nvidia Chips Allegedly Reach China");
  await page.locator("[data-facade]").click();
  await expect(page.locator("[data-player] iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/2AOvKwVg3sI/);
});

// The old page left a passed date's countdown blank, which read the same as "no date".
test("what-to-watch marks passed dates as done", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-10T12:00:00"));
  await page.goto(BRIEF);
  const items = page.locator(".tl-item");
  await expect(items.filter({ hasText: "The 12-hour closed door" }).locator(".count")).toHaveText("— done");
  await expect(items.filter({ hasText: "Lutnick testifies" }).locator(".count")).toHaveText("— in 7 days");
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
  expect(md).toContain("**136,000+ advanced Nvidia GPUs**");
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

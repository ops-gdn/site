# DevOps Garden

Real reporting, not slop. Sourced briefs on the tech and power issues that land on ordinary people, written the way staffers get them: bottom line up front, key findings, background, what is established and what is not, gaps, what to watch, receipts.

Live at **https://dev.ops.gdn**.

## How it's built

A static site built with [Eleventy](https://www.11ty.dev/) and published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. No application server, no cookies, no trackers, no third-party requests until a reader presses play on a video.

```
src/
  briefs/NNN-slug/index.md   one brief: structured front matter + the memo in Markdown
  briefs/NNN-slug/*.webp     that brief's cartoon
  _data/site.yml             site-wide copy: beds, cuttings, greenhouse
  _includes/layouts/         base page, brief page (the manila folder), plain page
  standards.md               how we check and how we correct
  assets/                    css, js, self-hosted fonts (OFL), images
lib/memo.js                  filters that shape the memo (TOC, 90-second sections)
scripts/check-site.mjs       post-build checks (links, anchors, weight, third parties, drift)
tests/unit, tests/smoke      node:test units; Playwright on desktop + phone
```

Each brief's Markdown is the single source for the page, the `brief.md` download, and the Atom feed. The old site kept three hand-copied versions and they had already drifted apart.

## Working on it

```sh
npm ci
npm start            # http://localhost:8080, rebuilds on save
npm test             # build + checks + unit + smoke (desktop and phone)
```

Smoke tests save a screenshot of every test in `test-results/`. Look at them; a green run doesn't prove the folder is drawn right.

All changes go through a pull request. CI must pass before merge, and merging to `main` publishes.

## Writing a brief

See [CONTRIBUTING.md](CONTRIBUTING.md).

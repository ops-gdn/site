# Writing and checking a brief

## The rule

If a number or a quote can't be traced to a named public source, it doesn't go in. If the evidence doesn't establish something, the brief says "not established", in those words. The full standard readers see is [`src/standards.md`](src/standards.md); hold every brief to it.

## Filing a new brief

1. Branch off `main`: `git switch -c brief/002-short-name`.
2. Copy `src/briefs/001-huang-hearing/` to `src/briefs/002-short-name/`. The folder name is the URL: `/briefs/002-short-name/`.
3. Edit `index.md`:
   - **Front matter**: `number`, `date`, the headline and dek, `bluf` (2–3 short paragraphs), `bluf_copy` (one paragraph, plain text, for the Copy button), `numbers`, `videos`, `watch`, `quotes`, `weeding`, `sources`, `updates: []`, `last_checked`. Delete any section you don't need. An empty or missing list hides its section.
   - **Body**: the memo, in Markdown. Use `##` for its sections. `Bottom line up front` and `Key findings` are what "90 seconds" mode shows, so they must stand on their own.
   - `::: pull` gives a pull quote. `:::: vs` wrapping `::: established` and `::: open` gives the two-column "established / not established" block. See Brief 001.
4. Put the cartoon next to `index.md` and point `cartoon.src` at it. Write real `alt` text: describe what's in the picture, not what it means.
5. `npm start`, read it at desktop and phone width, then `npm test`.
6. Open a pull request. Someone other than the writer fact-checks it before merge (below).

## Fact-checking a brief (before merge)

For every source in `sources:`:

- Find the primary or named source, and confirm it says what the brief says it says (numbers, dates, who said what).
- Add its `url`. A source without one shows on the page as **link pending**, and `npm run check` lists them. Pending links are allowed, but each one is a visible gap.

For every quote: check it is verbatim and attributed to the right person and occasion.

For every "established" claim: name the source that establishes it. If you can't, move it to "not established" or cut it.

Set `last_checked` to the date you finished checking.

## Corrections after publishing

Never quietly edit a published claim. Fix the text and add an entry to `updates:`, newest first:

```yaml
updates:
  - { date: 2026-12-10, kind: correction, text: "The loan was ¥90M, not ¥96M (Bloomberg, Dec 9). Corrected in Key findings." }
  - { date: 2026-12-09, kind: update, text: "Added the House Intelligence readout." }
```

`kind` is `correction` (we were wrong) or `update` (the story moved on). The page shows "No corrections since filing" only while the list is empty, so an empty list is a claim too.

## Site-wide copy

The beds, cuttings and "in the greenhouse" list live in `src/_data/site.yml`.

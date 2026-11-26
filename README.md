# Vote Informed Australia

A single-page, non-partisan guide for Australian voters. It explains the political system, summarises what the main parties said they stand for, shows how to vote (with a practice ballot that checks formality as you type), and lists upcoming election dates. It informs and never recommends a party. It is not affiliated with the AEC.

## Run it

Requires Node 24 and npm 11.

```sh
npm install
npm run dev          # local dev server
npm test             # unit tests: formality rules, content integrity, date logic
npm run typecheck    # tsc --noEmit
npm run build        # typecheck, then production build into dist/
npm run preview      # serve dist/ at http://localhost:4173
```

Browser checks (first run `npx playwright install chromium`):

```sh
npm run build && npm run verify
```

`verify` serves the build with `vite preview`, drives it in Chromium, and checks the practice ballot, date ordering, keyboard focus, horizontal scroll at 1280, 375 and 360px, and WCAG A/AA rules with axe-core in light and dark mode. It saves screenshots and `results.json` to `verification/`, which git ignores.

`npm run check-links` fetches every cited URL and flags broken links and soft 404s, meaning pages that return 200 with a "not found" title. Some sites block automated requests. Those are reported as `BLOCKED` and need a check in a browser.

## Updating content

Components only render data. Every fact lives under `src/content/`.

| What | Where |
| --- | --- |
| Review date shown in the footer | `CONTENT_AS_OF` in `src/content/dates.ts` |
| Election dates per jurisdiction | `JURISDICTIONS` in `src/content/dates.ts` |
| Party colours, founding years, website and policy links | `src/content/parties.ts` |
| Every cited URL, grouped for the Sources section | `SOURCES` in `src/content/sources.ts` |
| Parliament numbers (seats, terms, ages) | `src/content/parliament.ts` |
| Fictional practice ballot candidates | `src/content/practiceBallot.ts` |
| English text: party summaries, stances, system explainer, voting guidance, date rules, UI labels, ballot messages | `src/content/en/` |

When you change a fact:

1. Edit the data or text, and cite a source by its `SourceId`. To add a source, add its URL to `SOURCES` and its label to `src/content/en/sources.ts`.
2. Update `CONTENT_AS_OF`.
3. Run `npm test`. The content tests fail if a URL is not https, a registered source is never cited, a party is missing a stance on an issue, or a stance is unattributed, uses evaluative words, or drifts far from the others in length.
4. Run `npm run check-links`.

Party stances describe what each party said at the May 2025 federal election. They are written in the same attributed form ("The party said it would...") and kept to similar length. Parties appear in a fixed alphabetical order. The site does not list party leaders, because they change. It links to the Parliament of Australia's Senators and Members page instead.

## Adding a language

All user-facing text, including nav labels, aria-labels, date wording and ballot feedback, sits in one `Content` object per locale (`src/content/en/index.ts`, typed by `Content` in `src/content/types.ts`). URLs, dates, colours and ids are shared and never duplicated per locale.

To add a locale:

1. Create `src/content/<code>/` mirroring `src/content/en/`, and export a value typed `Content`. The compiler reports any missing string, issue, party stance, source label or ballot message.
2. Register it in `locales` in `src/content/index.ts`. The content tests run against every registered locale.
3. Provide that locale's value through `ContentContext` in `src/App.tsx`. `<html lang>` and date formatting follow `content.locale`.

The formality checks in `src/ballot/formality.ts` return a finding code, not text. Each locale words every code in its `formality` messages.

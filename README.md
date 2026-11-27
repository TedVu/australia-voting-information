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

`verify` serves the build with `vite preview`, drives it in Chromium, and checks the practice ballot, date ordering, keyboard focus, horizontal scroll at 1280, 375 and 360px, and WCAG A/AA rules with axe-core in light and dark mode. It repeats the key checks in Vietnamese, checks the language switcher, `?lang=vi` and that the choice survives a reload, and confirms each heading and paragraph draws every Vietnamese glyph from one font. It also checks that the hero ballot's numbers animate, and that they do not under reduced motion. It saves screenshots and `results.json` to `verification/`, which git ignores. Vietnamese screenshots start with `vi-`.

`npm run screenshots -- <dir>` saves a top-of-page and a full-page screenshot of the build for each language (English, Vietnamese), width (1280, 375) and colour scheme (light, dark) into `<dir>`, `verification/screens` by default. Run it on two builds to compare a design change.

`npm run contrast` reads the colour tokens from `src/styles.css`, light and dark, and prints the WCAG contrast ratio of every text and UI pair the stylesheet uses. It fails if text is under 4.5:1 or a focus ring or underline is under 3:1. Run it after changing a colour. Add a pair to its list when a new combination appears.

The palette is navy, teal, deep blue and burnt orange on white. Orange is only for buttons. Red only means a vote would not count, and it always comes with text and an icon. The practice ballot papers keep their real colours, green for the House and white for the Senate. The site uses these colours without any government branding, and says in the hero and footer that it is not affiliated with the AEC.

The page loads Be Vietnam Pro, and Kalam for digits only, from Google Fonts. Be Vietnam Pro draws every Vietnamese glyph, which the verify font check confirms. Without a network connection the browser falls back to system fonts.

`npm run check-links` fetches every cited URL, translated pages included, and flags broken links and soft 404s, meaning pages that return 200 with a "not found" title. Some sites block automated requests. Those are reported as `BLOCKED` and need a check in a browser.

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
| The same text in Vietnamese | `src/content/vi/` |

When you change a fact:

1. Edit the data or text in every locale, and cite a source by its `SourceId`. To add a source, add its URL to `SOURCES` and its label to `src/content/en/sources.ts` and `src/content/vi/sources.ts`.
2. Update `CONTENT_AS_OF`.
3. Run `npm test`. The content tests fail if a URL is not https, a registered source is never cited, a party is missing a stance on an issue, or a stance is unattributed, uses evaluative words, or drifts far from the others in length.
4. Run `npm run check-links`.

Party stances describe what each party said at the May 2025 federal election. They are written in the same attributed form ("The party said it would...") and kept to similar length. Parties appear in a fixed alphabetical order. The site does not list party leaders, because they change. It links to the Parliament of Australia's Senators and Members page instead.

## Languages

The site is in English and Vietnamese (tiếng Việt). The header switcher, "English | Tiếng Việt", changes every string, `<html lang>`, the page title and date formatting. The locale comes from, in order:

1. a `?lang=en` or `?lang=vi` URL parameter, so a shared link opens in its language;
2. the visitor's last choice, saved in localStorage;
3. a browser language starting with `vi`;
4. English.

All user-facing text, including nav labels, aria-labels, date wording and ballot feedback, sits in one `Content` object per locale (`src/content/en/index.ts`, typed by `Content` in `src/content/types.ts`). URLs, dates, colours and ids are shared and never duplicated per locale.

Where a publisher offers the same page in another language, its `SOURCES` entry lists it under `translations`, keyed by locale tag, and that locale links there. Vietnamese links to the AEC's Vietnamese page and Vietnamese practice ballots, and to the Vietnamese pages of the VEC, NSW Electoral Commission and ECSA, and the translated-information pages of Elections ACT, the ECQ and the WAEC. Each such link's label says it is in Vietnamese. All other links go to English pages.

The Vietnamese text keeps official terms in English in brackets on first use, such as "Thượng viện (Senate)", because voters see them on ballots and signage. Party names and the fictional practice-ballot names stay in English.

To add a locale:

1. Create `src/content/<code>/` mirroring `src/content/en/`, and export a value typed `Content`. The compiler reports any missing string, issue, party stance, source label or ballot message. Add its tag to `LocaleTag` in `src/content/types.ts`.
2. Register it in `locales` in `src/content/index.ts`. The switcher lists it, and the content tests run against it. They fail if a string is identical to the English one, other than party names, place names and numbers, or if a stance does not open with that locale's attribution, set in `ATTRIBUTION` in `src/content/content.test.ts`.
3. Check its headings render without font fallback. `npm run verify` reports the fonts Chromium used for Vietnamese.

The formality checks in `src/ballot/formality.ts` return a finding code, not text. Each locale words every code in its `formality` messages.

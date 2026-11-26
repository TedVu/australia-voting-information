// Builds nothing: run `npm run build` first. Serves dist/ with `vite preview`,
// drives it in Chromium, saves screenshots to verification/, and exits non-zero
// if any check fails.
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { preview } from 'vite';

const require = createRequire(import.meta.url);
const OUT = 'verification';
const results = [];
// Element screenshots: keep the sticky header from overlapping the captured element.
const shotStyle = '.site-header { position: static !important; }';

function check(name, pass, detail) {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail === undefined ? '' : `  ->  ${JSON.stringify(detail)}`}`);
}

async function pageWidths(page) {
  return page.evaluate(() => ({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
  }));
}

async function fillHouse(page, numbers) {
  const boxes = page.locator('.ballot--house .pref-box');
  for (const [i, n] of numbers.entries()) await boxes.nth(i).fill(n === null ? '' : String(n));
  return (await page.locator('.ballot-layout [role="status"]').innerText()).replace(/\s+/g, ' ').trim();
}

await mkdir(OUT, { recursive: true });
const server = await preview({ preview: { port: 4173, strictPort: true }, logLevel: 'warn' });
const url = server.resolvedUrls.local[0];
console.log(`Serving ${url}`);

const browser = await chromium.launch();
try {
  // Desktop, 1280px.
  const desktop = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const consoleErrors = [];
  desktop.on('console', (msg) => msg.type() === 'error' && consoleErrors.push(msg.text()));
  desktop.on('pageerror', (err) => consoleErrors.push(String(err)));
  await desktop.goto(url, { waitUntil: 'networkidle' });

  const nextUp = await desktop.locator('.hero__next').innerText();
  check('hero shows the next election with a countdown', /in \d+ days?|today/.test(nextUp), nextUp);

  const landmarks = await desktop.evaluate(() => ({
    header: document.querySelectorAll('header.site-header').length,
    nav: document.querySelectorAll('nav').length,
    main: document.querySelectorAll('main').length,
    footer: document.querySelectorAll('footer').length,
    h1: document.querySelectorAll('h1').length,
    lang: document.documentElement.lang,
  }));
  check('semantic landmarks, one h1, lang set', landmarks.main === 1 && landmarks.nav >= 1 && landmarks.footer === 1 && landmarks.h1 === 1 && landmarks.lang === 'en-AU', landmarks);

  await desktop.keyboard.press('Tab');
  const firstFocus = await desktop.evaluate(() => document.activeElement?.textContent?.trim());
  check('first Tab focuses the skip link', firstFocus === 'Skip to main content', firstFocus);
  const focusStyle = await desktop.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  check('focused element has a visible outline', focusStyle !== 'none', focusStyle);

  const dateOrder = await desktop.locator('.date-card__place').allInnerTexts();
  check('key dates list upcoming before held', dateOrder.at(-1) === 'TASMANIA' || dateOrder.at(-1) === 'Tasmania', dateOrder);
  const vicBadge = await desktop.locator('.date-card').first().locator('.badge').innerText();
  check('first date card shows a countdown', /in \d+ days?|today/.test(vicBadge), vicBadge);

  // Practice ballot: House.
  await desktop.locator('#how-to-vote').scrollIntoViewIfNeeded();
  const duplicate = await fillHouse(desktop, [1, 2, 2, 4, 5]);
  check('House ballot with a duplicate number shows informal', /informal/i.test(duplicate), duplicate);
  await desktop.locator('.ballot--house').screenshot({ path: `${OUT}/ballot-house-duplicate.png`, style: shotStyle });
  const full = await fillHouse(desktop, [3, 1, 5, 2, 4]);
  check('House ballot with a full sequence shows meets instructions', /meets instructions/i.test(full), full);
  const oneBlank = await fillHouse(desktop, [3, 1, null, 2, 4]);
  check('House ballot with one blank box shows the savings rule', /still counts/i.test(oneBlank), oneBlank);
  await desktop.locator('#how-to-vote .ballot-layout').screenshot({ path: `${OUT}/ballot-house-savings.png`, style: shotStyle });

  // Practice ballot: Senate, by keyboard to the tab.
  await desktop.getByRole('tab', { name: 'Senate' }).click();
  const above = desktop.locator('.ballot--senate .senate-group--above .pref-box');
  await above.nth(2).fill('1');
  const lone = (await desktop.locator('.ballot-layout [role="status"]').innerText()).replace(/\s+/g, ' ');
  check('Senate ballot with a lone 1 above the line is formal by savings', /still counts/i.test(lone), lone);
  await desktop.getByRole('button', { name: 'Fill in an example' }).click();
  const senateFull = (await desktop.locator('.ballot-layout [role="status"]').innerText()).replace(/\s+/g, ' ');
  check('Senate example ballot meets instructions', /meets instructions/i.test(senateFull), senateFull);
  await desktop.locator('#how-to-vote .ballot-layout').screenshot({ path: `${OUT}/ballot-senate.png`, style: shotStyle });

  // Compare view.
  await desktop.getByRole('radio', { name: 'Housing' }).check();
  const stanceCount = await desktop.locator('.stance-grid .stance').count();
  check('issue compare shows one stance per party', stanceCount === 5, stanceCount);
  await desktop.getByRole('tab', { name: 'Two parties, every issue' }).click();
  const pairIssues = await desktop.locator('.pair-issue').count();
  check('two-party compare lists every issue', pairIssues === 8, pairIssues);
  await desktop.locator('.compare').screenshot({ path: `${OUT}/compare-two-parties.png`, style: shotStyle });
  await desktop.getByRole('tab', { name: 'One issue, every party' }).click();

  const desktopWidths = await pageWidths(desktop);
  check('no horizontal scroll at 1280px', desktopWidths.scrollWidth <= desktopWidths.innerWidth, desktopWidths);
  await desktop.evaluate(() => window.scrollTo(0, 0));
  await desktop.screenshot({ path: `${OUT}/desktop-1280.png`, fullPage: true });
  await desktop.screenshot({ path: `${OUT}/desktop-1280-top.png` });
  for (const id of ['system', 'parties', 'how-to-vote', 'dates', 'sources']) {
    await desktop.evaluate((sectionId) => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' }), id);
    await desktop.screenshot({ path: `${OUT}/desktop-1280-${id}.png` });
  }
  await desktop.evaluate(() => window.scrollTo(0, 0));

  // Accessibility audit with axe-core (WCAG 2.x A and AA rules).
  await desktop.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const axe = await desktop.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target }));
  });
  check('axe-core finds no WCAG A/AA violations (light)', axe.length === 0, axe);
  check('no console errors', consoleErrors.length === 0, consoleErrors);

  // Dark mode.
  const dark = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: 'dark' });
  await dark.goto(url, { waitUntil: 'networkidle' });
  await dark.screenshot({ path: `${OUT}/desktop-1280-dark.png`, fullPage: true });
  await dark.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const axeDark = await dark.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2aa', 'wcag21aa'] } });
    return r.violations.map((v) => ({ id: v.id, nodes: v.nodes.length, sample: v.nodes[0]?.target }));
  });
  check('axe-core finds no WCAG AA violations (dark)', axeDark.length === 0, axeDark);

  // Mobile, 375px and 360px.
  for (const width of [375, 360]) {
    const mobile = await browser.newPage({ viewport: { width, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await mobile.goto(url, { waitUntil: 'networkidle' });
    const widths = await pageWidths(mobile);
    check(`no page-level horizontal scroll at ${width}px`, widths.scrollWidth <= widths.innerWidth, widths);
    await mobile.getByRole('tab', { name: 'Senate' }).click();
    const afterSenate = await pageWidths(mobile);
    check(`no page-level horizontal scroll at ${width}px with the Senate ballot open`, afterSenate.scrollWidth <= afterSenate.innerWidth, afterSenate);
    await mobile.getByRole('tab', { name: 'House of Representatives' }).click();
    if (width === 375) {
      const ballot = await fillHouse(mobile, [1, 2, 2, 4, 5]);
      check('House ballot duplicate shows informal at 375px', /informal/i.test(ballot), ballot);
      await fillHouse(mobile, [null, null, null, null, null]);
      await mobile.evaluate(() => window.scrollTo(0, 0));
      await mobile.screenshot({ path: `${OUT}/mobile-375.png`, fullPage: true });
      await mobile.screenshot({ path: `${OUT}/mobile-375-top.png` });
    }
    await mobile.close();
  }
} finally {
  await browser.close();
  await server.close();
}

await writeFile(`${OUT}/results.json`, JSON.stringify(results, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed. Screenshots in ${OUT}/`);
process.exit(failed.length ? 1 : 0);

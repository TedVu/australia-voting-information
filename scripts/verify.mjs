// Builds nothing: run `npm run build` first. Serves dist/ with `vite preview`,
// drives it in Chromium in English and Vietnamese, saves screenshots to verification/, and exits non-zero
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

const WCAG_A_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const statusText = async (page) => (await page.locator('.ballot-layout [role="status"]').innerText()).replace(/\s+/g, ' ').trim();

async function fillHouse(page, numbers) {
  const boxes = page.locator('.ballot--house .pref-box');
  for (const [i, n] of numbers.entries()) await boxes.nth(i).fill(n === null ? '' : String(n));
  return statusText(page);
}

async function axeViolations(page, tags) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  return page.evaluate(async (values) => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values } });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target }));
  }, tags);
}

/** The fonts Chromium drew each element's text with. A second family means some glyphs fell back to another font. */
async function renderedFonts(page, selectors) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  const out = {};
  for (const selector of selectors) {
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    out[selector] = fonts.map((f) => `${f.familyName} (${f.glyphCount})`);
  }
  await cdp.detach();
  return out;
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

  const dateOrder = await desktop.locator('.timeline__place').allInnerTexts();
  check('key dates list upcoming before held', dateOrder.at(-1) === 'TASMANIA' || dateOrder.at(-1) === 'Tasmania', dateOrder);
  const vicBadge = await desktop.locator('.timeline__relative').first().innerText();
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
  const lone = await statusText(desktop);
  check('Senate ballot with a lone 1 above the line is formal by savings', /still counts/i.test(lone), lone);
  await desktop.getByRole('button', { name: 'Fill in an example' }).click();
  const senateFull = await statusText(desktop);
  check('Senate example ballot meets instructions', /meets instructions/i.test(senateFull), senateFull);
  await desktop.locator('#how-to-vote .ballot-layout').screenshot({ path: `${OUT}/ballot-senate.png`, style: shotStyle });

  // Compare view.
  await desktop.getByRole('radio', { name: 'Housing' }).check();
  const stanceCount = await desktop.locator('.compare-table--issue tbody tr').count();
  check('issue compare shows one stance per party', stanceCount === 5, stanceCount);
  await desktop.getByRole('tab', { name: 'Two parties, every issue' }).click();
  const pairIssues = await desktop.locator('.compare-table--pair tbody tr').count();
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
  const axe = await axeViolations(desktop, WCAG_A_AA);
  check('axe-core finds no WCAG A/AA violations (light)', axe.length === 0, axe);
  check('no console errors', consoleErrors.length === 0, consoleErrors);

  // The hero ballot's numbers are written in once on load, and simply shown under reduced motion.
  const pencilAnimation = (page) => page.evaluate(() => [...document.querySelectorAll('.hero-ballot .pencil')].map((el) => getComputedStyle(el).animationName));
  const animated = await pencilAnimation(desktop);
  check('hero ballot numbers animate by default', animated.length === 5 && animated.every((name) => name === 'pencil-write'), animated);
  const still = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await still.goto(url, { waitUntil: 'networkidle' });
  const stillNames = await pencilAnimation(still);
  check('hero ballot numbers do not animate under reduced motion', stillNames.length === 5 && stillNames.every((name) => name === 'none'), stillNames);
  await still.close();

  // Dark mode.
  const dark = await browser.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: 'dark' });
  await dark.goto(url, { waitUntil: 'networkidle' });
  await dark.screenshot({ path: `${OUT}/desktop-1280-dark.png`, fullPage: true });
  const axeDark = await axeViolations(dark, ['wcag2aa', 'wcag21aa']);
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
  // Vietnamese, switched from the header at 1280px.
  const vi = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const viErrors = [];
  vi.on('console', (msg) => msg.type() === 'error' && viErrors.push(msg.text()));
  vi.on('pageerror', (err) => viErrors.push(String(err)));
  await vi.goto(url, { waitUntil: 'networkidle' });
  const switcher = await vi.evaluate(() =>
    [...document.querySelectorAll('.lang-switch button')].map((b) => ({ text: b.textContent, lang: b.lang, pressed: b.getAttribute('aria-pressed') })),
  );
  const expectedSwitcher = [
    { text: 'English', lang: 'en-AU', pressed: 'true' },
    { text: 'Tiếng Việt', lang: 'vi', pressed: 'false' },
  ];
  check('language switcher offers English and Tiếng Việt, each with its lang, English pressed', JSON.stringify(switcher) === JSON.stringify(expectedSwitcher), switcher);
  await vi.locator('.lang-switch button[lang="vi"]').focus();
  await vi.keyboard.press('Enter');
  const viState = await vi.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    hero: document.querySelector('.hero__title')?.textContent,
    pressed: document.querySelector('.lang-switch button[lang="vi"]')?.getAttribute('aria-pressed'),
    focused: document.activeElement?.getAttribute('lang'),
  }));
  check(
    'Enter on Tiếng Việt sets html[lang=vi], the title and the Vietnamese hero',
    viState.lang === 'vi' && viState.title === 'Cẩm nang Bầu cử Úc' && viState.hero === 'Bầu cử ở Úc diễn ra như thế nào' && viState.pressed === 'true' && viState.focused === 'vi',
    viState,
  );
  const viNext = await vi.locator('.hero__next').innerText();
  check('Vietnamese hero countdown reads naturally', /^Cuộc bầu cử tiếp theo: .+, (còn \d+ ngày nữa|hôm nay)\.$/.test(viNext), viNext);
  const viDate = await vi.locator('.timeline__date').first().innerText();
  check('dates use vi formatting', /tháng \d+/.test(viDate), viDate);
  const footerLink = await vi.locator('.site-footer a').getAttribute('href');
  check('Vietnamese footer links to the AEC Vietnamese page', footerLink === 'https://www.aec.gov.au/about_aec/translated_information/vietnamese.htm', footerLink);

  await vi.locator('#how-to-vote').scrollIntoViewIfNeeded();
  const viDuplicate = await fillHouse(vi, [1, 2, 2, 4, 5]);
  check('Vietnamese ballot feedback for a duplicate number', /Không hợp lệ/.test(viDuplicate) && /Số 2 được dùng nhiều hơn một lần/.test(viDuplicate), viDuplicate);
  await vi.locator('.ballot--house').screenshot({ path: `${OUT}/vi-ballot-house-duplicate.png`, style: shotStyle });
  await vi.getByRole('tab', { name: 'Thượng viện (Senate)' }).click();
  await vi.getByRole('button', { name: 'Điền thử một ví dụ' }).click();
  const viSenate = await statusText(vi);
  check('Vietnamese Senate example meets instructions', /Đúng theo hướng dẫn/.test(viSenate), viSenate);
  await vi.locator('#how-to-vote .ballot-layout').screenshot({ path: `${OUT}/vi-ballot-senate.png`, style: shotStyle });

  const fonts = await renderedFonts(vi, ['.site-header__name', '.hero__title', '.hero__lede', '#system h2', '.topic h3', '.compare-table td p', '.feedback__message']);
  check('Vietnamese text renders in one font per element (no glyph fallback)', Object.values(fonts).every((f) => f.length === 1), fonts);

  const viWidths = await pageWidths(vi);
  check('no horizontal scroll at 1280px in Vietnamese', viWidths.scrollWidth <= viWidths.innerWidth, viWidths);
  const viAxe = await axeViolations(vi, WCAG_A_AA);
  check('axe-core finds no WCAG A/AA violations in Vietnamese', viAxe.length === 0, viAxe);
  await vi.evaluate(() => window.scrollTo(0, 0));
  await vi.screenshot({ path: `${OUT}/vi-desktop-1280.png`, fullPage: true });
  await vi.screenshot({ path: `${OUT}/vi-desktop-1280-top.png` });

  await vi.reload({ waitUntil: 'networkidle' });
  const afterReload = await vi.evaluate(() => ({ lang: document.documentElement.lang, hero: document.querySelector('.hero__title')?.textContent }));
  check('Vietnamese persists after a reload', afterReload.lang === 'vi' && afterReload.hero === 'Bầu cử ở Úc diễn ra như thế nào', afterReload);
  await vi.locator('.lang-switch button[lang="en-AU"]').focus();
  await vi.keyboard.press('Space');
  const backToEnglish = await vi.evaluate(() => ({ lang: document.documentElement.lang, title: document.title }));
  check('Space on English switches back', backToEnglish.lang === 'en-AU' && backToEnglish.title === 'Vote Informed Australia', backToEnglish);
  check('no console errors in Vietnamese', viErrors.length === 0, viErrors);
  await vi.close();

  // A shared ?lang=vi link, in fresh browser contexts with nothing saved.
  for (const width of [375, 360]) {
    const mobile = await browser.newPage({ viewport: { width, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await mobile.goto(`${url}?lang=vi`, { waitUntil: 'networkidle' });
    const lang = await mobile.evaluate(() => document.documentElement.lang);
    check(`?lang=vi opens in Vietnamese at ${width}px`, lang === 'vi', lang);
    const widths = await pageWidths(mobile);
    check(`no page-level horizontal scroll at ${width}px in Vietnamese`, widths.scrollWidth <= widths.innerWidth, widths);
    const box = await mobile.locator('.lang-switch').boundingBox();
    check(`language switcher fits on screen at ${width}px`, box !== null && box.x >= 0 && box.x + box.width <= width, box);
    await mobile.getByRole('tab', { name: 'Thượng viện (Senate)' }).click();
    const afterSenate = await pageWidths(mobile);
    check(`no page-level horizontal scroll at ${width}px in Vietnamese with the Senate ballot open`, afterSenate.scrollWidth <= afterSenate.innerWidth, afterSenate);
    await mobile.getByRole('tab', { name: 'Hạ viện (House of Representatives)' }).click();
    if (width === 375) {
      await mobile.evaluate(() => window.scrollTo(0, 0));
      await mobile.screenshot({ path: `${OUT}/vi-mobile-375.png`, fullPage: true });
      await mobile.screenshot({ path: `${OUT}/vi-mobile-375-top.png` });
      await mobile.locator('.lang-switch button[lang="en-AU"]').tap();
      const search = await mobile.evaluate(() => window.location.search);
      check('switching language keeps a shared ?lang= link in step', search === '?lang=en', search);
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

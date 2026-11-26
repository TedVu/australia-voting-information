// Builds nothing: run `npm run build` first. Serves dist/ and saves a top-of-page and a full-page
// screenshot for every language, width and colour scheme, so two builds can be compared side by side.
// Usage: node scripts/screenshots.mjs [out-dir]   (default verification/screens)
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import { preview } from 'vite';

const OUT = process.argv[2] ?? 'verification/screens';
const LANGS = ['en', 'vi'];
const WIDTHS = [1280, 375];
const SCHEMES = ['light', 'dark'];

await mkdir(OUT, { recursive: true });
const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: 'warn' });
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch();
try {
  for (const lang of LANGS) {
    for (const width of WIDTHS) {
      for (const colorScheme of SCHEMES) {
        const mobile = width < 600;
        const page = await browser.newPage({
          viewport: { width, height: mobile ? 812 : 900 },
          deviceScaleFactor: mobile ? 2 : 1,
          isMobile: mobile,
          hasTouch: mobile,
          colorScheme,
        });
        await page.goto(`${url}?lang=${lang}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        // Let the load animation finish so the shot shows the settled page.
        await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
        const name = `${OUT}/${lang}-${width}-${colorScheme}`;
        await page.screenshot({ path: `${name}-top.png` });
        await page.screenshot({ path: `${name}.png`, fullPage: true });
        console.log(`saved ${name}.png`);
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
  await server.close();
}

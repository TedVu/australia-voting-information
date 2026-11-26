// Fetches every URL in the source registry, translated pages included, and flags failures and soft 404s
// (pages that return 200 with a "not found" title). Run: npm run check-links
import { SOURCES } from '../src/content/sources.ts';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
let problems = 0;

const links = Object.entries(SOURCES).flatMap(([id, { url, translations = {} }]) => [
  [id, url],
  ...Object.entries(translations).map(([locale, translated]) => [`${id}[${locale}]`, translated]),
]);

for (const [id, url] of links) {
  try {
    const res = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
    const html = await res.text();
    const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? '').replace(/\s+/g, ' ').trim();
    const soft404 = /not found|404/i.test(title);
    const blocked = res.status === 403 || /just a moment/i.test(title);
    const status = blocked ? 'BLOCKED' : res.ok && !soft404 ? 'OK' : 'BROKEN';
    if (status === 'BROKEN') problems += 1;
    console.log(`${status.padEnd(8)} ${res.status} ${id}  ${url}  "${title.slice(0, 70)}"`);
  } catch (error) {
    problems += 1;
    console.log(`ERROR    --- ${id}  ${url}  ${error.message}`);
  }
}

console.log(`\n${problems} broken link(s). BLOCKED means the site refuses automated requests; check it in a browser.`);
process.exit(problems ? 1 : 0);

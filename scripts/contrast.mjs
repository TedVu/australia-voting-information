// Reads the colour tokens from src/styles.css, light and dark, and prints the WCAG contrast ratio of every
// foreground/background pair the stylesheet uses. Exits non-zero if a pair is under its minimum:
// 4.5 for text, 3 for large text and for UI parts such as focus rings and tab underlines.
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

function tokens(block) {
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map(([, name, hex]) => [name, hex.toLowerCase()]));
}

const light = tokens(css.match(/^:root\s*\{([\s\S]*?)^\}/m)[1]);
const dark = { ...light, ...tokens(css.match(/@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([\s\S]*?)\}/)[1]) };

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT = 4.5;
const UI = 3;
const surfaces = ['paper', 'panel', 'ballot', 'senate'];

// [foreground, background, minimum, where it is used]
const PAIRS = [
  ...surfaces.map((bg) => ['graphite', bg, TEXT, 'body text']),
  ...surfaces.map((bg) => ['graphite-soft', bg, TEXT, 'secondary text']),
  ...surfaces.map((bg) => ['link', bg, TEXT, 'links']),
  ['pencil', 'paper', TEXT, 'pencil numbers in ballot boxes'],
  ['accent', 'paper', TEXT, 'headings, selected tab, timeline, formal feedback'],
  ['accent', 'panel', TEXT, 'formal feedback status'],
  ['on-accent', 'accent', TEXT, 'checked choice, skip link'],
  ['paper', 'accent', TEXT, 'formal feedback icon'],
  ['on-band', 'band', TEXT, 'header nav, footer text'],
  ['on-band-soft', 'band', TEXT, 'language switch, footer meta'],
  ['on-action', 'action', TEXT, 'primary button'],
  ['action', 'paper', TEXT, 'quiet button text, on its own paper fill'],
  ['informal', 'paper', TEXT, 'informal feedback status'],
  ['informal', 'panel', TEXT, 'informal feedback status'],
  ['paper', 'informal', TEXT, 'informal feedback icon'],
  ['teal', 'paper', UI, 'tab underline, timeline rule'],
  ...surfaces.map((bg) => ['focus', bg, UI, 'focus ring']),
  ['on-band', 'band', UI, 'focus ring in header and footer'],
];

let failed = 0;
let lowest = { value: Infinity };
for (const [scheme, t] of [['light', light], ['dark', dark]]) {
  console.log(`\n${scheme}`);
  for (const [fg, bg, min, where] of PAIRS) {
    const value = ratio(t[fg], t[bg]);
    const pass = value >= min;
    if (!pass) failed++;
    if (value < lowest.value) lowest = { value, label: `${scheme} ${fg} on ${bg} (${where})` };
    console.log(`${pass ? 'PASS' : 'FAIL'}  ${value.toFixed(2).padStart(5)} >= ${min}  ${fg} ${t[fg]} on ${bg} ${t[bg]}  ${where}`);
  }
}
// Informal red must not read as the action orange. CIE76 distance in Lab; above about 20 is clearly different.
function lab(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const xyz = [(0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, 0.2126 * r + 0.7152 * g + 0.0722 * b, (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883];
  const [fx, fy, fz] = xyz.map((v) => (v > 216 / 24389 ? Math.cbrt(v) : ((24389 / 27) * v + 16) / 116));
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
for (const [scheme, t] of [['light', light], ['dark', dark]]) {
  const [a, b] = [lab(t.informal), lab(t.action)];
  console.log(`${scheme}: informal ${t.informal} vs action ${t.action}, delta E ${Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(1)}`);
}
console.log(`\nLowest: ${lowest.value.toFixed(2)}  ${lowest.label}`);
process.exit(failed ? 1 : 0);

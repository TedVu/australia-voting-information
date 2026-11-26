import { describe, expect, it } from 'vitest';
import { JURISDICTIONS } from './dates';
import { BALLOT_SOURCES, OFFICIAL_INFO } from './links';
import { locales } from './index';
import { ISSUE_ORDER } from './issues';
import { PARTIES, PARTY_ORDER } from './parties';
import { SOURCES, type SourceId } from './sources';

const sourceIds = Object.keys(SOURCES) as SourceId[];

/** Collects every string that names a SourceId anywhere inside a value. */
function referencedSourceIds(value: unknown, found = new Set<string>()): Set<string> {
  if (typeof value === 'string') {
    if (value in SOURCES) found.add(value);
  } else if (Array.isArray(value)) {
    for (const item of value) referencedSourceIds(item, found);
  } else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) referencedSourceIds(item, found);
  }
  return found;
}

describe('source registry', () => {
  it.each(sourceIds)('%s has a non-empty https URL', (id) => {
    const url = new URL(SOURCES[id].url);
    expect(url.protocol).toBe('https:');
    expect(url.hostname.length).toBeGreaterThan(0);
  });

  it('cites every registered source somewhere, so the registry holds no dead entries', () => {
    const used = referencedSourceIds([locales.en, PARTIES, JURISDICTIONS, BALLOT_SOURCES, OFFICIAL_INFO]);
    expect(sourceIds.filter((id) => !used.has(id))).toEqual([]);
  });
});

describe.each(Object.entries(locales))('%s locale', (_name, content) => {
  it('labels every source', () => {
    for (const id of sourceIds) expect(content.sourceLabels[id].trim()).not.toBe('');
  });

  it('gives every party a stance on every issue', () => {
    for (const party of PARTY_ORDER) {
      for (const issue of ISSUE_ORDER) {
        const stance = content.stances[party][issue];
        expect(stance.summary.trim(), `${party} / ${issue}`).not.toBe('');
        expect(SOURCES[stance.source].url).toMatch(/^https:\/\//);
      }
    }
  });

  it('cites a party’s own policy page for each of its stances', () => {
    for (const party of PARTY_ORDER) {
      for (const issue of ISSUE_ORDER) {
        expect(content.stances[party][issue].source).toBe(PARTIES[party].policyPage);
      }
    }
  });
});

describe('English stances', () => {
  const { stances } = locales.en;
  const all = PARTY_ORDER.flatMap((party) =>
    ISSUE_ORDER.map((issue) => ({ party, issue, summary: stances[party][issue].summary })),
  );
  const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

  it.each(all)('$party / $issue is attributed to the party', ({ summary }) => {
    expect(summary).toMatch(/^The party /);
  });

  it.each(all)('$party / $issue is of comparable length (20 to 50 words)', ({ summary }) => {
    expect(words(summary)).toBeGreaterThanOrEqual(20);
    expect(words(summary)).toBeLessThanOrEqual(50);
  });

  it.each(all)('$party / $issue avoids evaluative language', ({ summary }) => {
    expect(summary).not.toMatch(
      /\b(best|worst|extreme|radical|failed|disastrous|reckless|sensible|common[- ]sense|dangerous|great)\b/i,
    );
  });

  it('keeps average stance length within 25% across parties', () => {
    const averages = PARTY_ORDER.map(
      (party) => ISSUE_ORDER.reduce((sum, issue) => sum + words(stances[party][issue].summary), 0) / ISSUE_ORDER.length,
    );
    expect(Math.max(...averages) / Math.min(...averages)).toBeLessThanOrEqual(1.25);
  });
});

describe('fixed orders', () => {
  it('lists each party exactly once, alphabetically by short name', () => {
    expect(new Set(PARTY_ORDER).size).toBe(Object.keys(PARTIES).length);
    const names = PARTY_ORDER.map((id) => locales.en.parties[id].shortName);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it('lists each issue exactly once', () => {
    expect(new Set(ISSUE_ORDER).size).toBe(Object.keys(locales.en.issues).length);
  });
});

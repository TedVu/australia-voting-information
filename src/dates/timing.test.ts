import { describe, expect, it } from 'vitest';
import { JURISDICTIONS } from '../content/dates';
import { daysBetween, localToday, orderByTiming, viewTiming } from './timing';

describe('daysBetween', () => {
  it('counts calendar days, including across a month end', () => {
    expect(daysBetween('2026-11-26', '2026-11-28')).toBe(2);
    expect(daysBetween('2026-11-30', '2026-12-01')).toBe(1);
    expect(daysBetween('2026-11-28', '2026-11-26')).toBe(-2);
  });

  it('is unaffected by daylight saving changes', () => {
    // Most of south-east Australia moves clocks forward on 4 October 2026.
    expect(daysBetween('2026-10-03', '2026-10-05')).toBe(2);
  });
});

describe('localToday', () => {
  it('uses the local calendar date', () => {
    expect(localToday(new Date(2026, 10, 26, 23, 59))).toBe('2026-11-26');
  });
});

describe('viewTiming', () => {
  it('counts down to a fixed date', () => {
    expect(viewTiming({ kind: 'fixed', date: '2026-11-28' }, '2026-11-26')).toEqual({
      kind: 'upcoming',
      date: '2026-11-28',
      days: 2,
    });
  });

  it('reports a fixed date that is today', () => {
    expect(viewTiming({ kind: 'fixed', date: '2026-11-28' }, '2026-11-28').kind).toBe('today');
  });

  it('treats a fixed date that has passed as held', () => {
    expect(viewTiming({ kind: 'fixed', date: '2026-11-28' }, '2026-12-01')).toEqual({
      kind: 'past',
      date: '2026-11-28',
      daysAgo: 3,
    });
  });

  it('counts down to the start of a window', () => {
    expect(viewTiming({ kind: 'window', earliest: '2027-08-07', latest: '2028-05-20' }, '2027-08-01')).toMatchObject({
      kind: 'window-ahead',
      days: 6,
    });
  });

  it('reports an open window once the earliest date passes', () => {
    expect(viewTiming({ kind: 'window', earliest: '2027-08-07', latest: '2028-05-20' }, '2027-09-01')).toMatchObject({
      kind: 'window-open',
      latest: '2028-05-20',
    });
  });

  it('keeps the next date of a held election', () => {
    expect(viewTiming({ kind: 'held', date: '2026-03-21', next: '2030-03-16' }, '2026-11-26')).toMatchObject({
      kind: 'past',
      next: '2030-03-16',
    });
  });
});

describe('orderByTiming', () => {
  const today = '2026-11-26';
  const ordered = orderByTiming(Object.values(JURISDICTIONS), today).map((j) => j.id);

  it('lists upcoming elections soonest first, then held elections most recent first', () => {
    expect(ordered).toEqual(['vic', 'nsw', 'federal', 'nt', 'act', 'qld', 'wa', 'sa', 'tas']);
  });

  it('moves an election into the held group once its date passes', () => {
    const afterVic = orderByTiming(Object.values(JURISDICTIONS), '2026-12-01').map((j) => j.id);
    expect(afterVic[0]).toBe('nsw');
    expect(afterVic.indexOf('vic')).toBe(afterVic.indexOf('sa') - 1);
  });
});

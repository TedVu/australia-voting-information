import type { ElectionTiming, IsoDate } from '../content/dates';

/** How an election's timing looks from a given day. */
export type TimingView =
  | { kind: 'today'; date: IsoDate }
  | { kind: 'upcoming'; date: IsoDate; days: number }
  | { kind: 'window-ahead'; earliest: IsoDate; latest: IsoDate; days: number }
  | { kind: 'window-open'; latest: IsoDate; days: number }
  | { kind: 'past'; date: IsoDate; daysAgo: number; next?: IsoDate };

const DAY_MS = 86_400_000;

function toUtcMidnight(date: IsoDate): number {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return Date.UTC(y, m - 1, d);
}

/** Whole calendar days from `from` to `to`; negative when `to` is earlier. */
export function daysBetween(from: IsoDate, to: IsoDate): number {
  return Math.round((toUtcMidnight(to) - toUtcMidnight(from)) / DAY_MS);
}

/** The viewer's local calendar date. */
export function localToday(now: Date = new Date()): IsoDate {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` as IsoDate;
}

export function viewTiming(timing: ElectionTiming, today: IsoDate): TimingView {
  switch (timing.kind) {
    case 'fixed': {
      const days = daysBetween(today, timing.date);
      if (days === 0) return { kind: 'today', date: timing.date };
      return days > 0
        ? { kind: 'upcoming', date: timing.date, days }
        : { kind: 'past', date: timing.date, daysAgo: -days };
    }
    case 'window': {
      const toEarliest = daysBetween(today, timing.earliest);
      if (toEarliest > 0) {
        return { kind: 'window-ahead', earliest: timing.earliest, latest: timing.latest, days: toEarliest };
      }
      const toLatest = daysBetween(today, timing.latest);
      return toLatest >= 0
        ? { kind: 'window-open', latest: timing.latest, days: toLatest }
        : { kind: 'past', date: timing.latest, daysAgo: -toLatest };
    }
    case 'held': {
      const daysAgo = -daysBetween(today, timing.date);
      return timing.next ? { kind: 'past', date: timing.date, daysAgo, next: timing.next } : { kind: 'past', date: timing.date, daysAgo };
    }
  }
}

export const isUpcoming = (view: TimingView) => view.kind !== 'past';

/** Days until the election (or its earliest possible date); 0 for today. */
function daysAhead(view: Exclude<TimingView, { kind: 'past' }>): number {
  return view.kind === 'today' ? 0 : view.kind === 'window-open' ? 0 : view.days;
}

/** Upcoming elections first, soonest first; then past elections, most recent first. */
export function orderByTiming<T extends { timing: ElectionTiming }>(items: readonly T[], today: IsoDate): T[] {
  const keyed = items.map((item) => ({ item, view: viewTiming(item.timing, today) }));
  return keyed
    .sort((a, b) => {
      const av = a.view;
      const bv = b.view;
      if (av.kind === 'past' && bv.kind === 'past') return av.daysAgo - bv.daysAgo;
      if (av.kind === 'past') return 1;
      if (bv.kind === 'past') return -1;
      return daysAhead(av) - daysAhead(bv);
    })
    .map(({ item }) => item);
}

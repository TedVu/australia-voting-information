import type { IsoDate } from '../content/dates';
import type { Content } from '../content/types';
import type { TimingView } from './timing';

export function formatDate(content: Content, date: IsoDate): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return new Intl.DateTimeFormat(content.locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** The headline date for a timing view, such as "Sat 28 November 2026". */
export function headlineDate(content: Content, view: TimingView): string {
  const f = (date: IsoDate) => formatDate(content, date);
  const t = content.ui.dates;
  switch (view.kind) {
    case 'today':
    case 'upcoming':
      return f(view.date);
    case 'window-ahead':
      return t.between(f(view.earliest), f(view.latest));
    case 'window-open':
      return t.windowOpen(f(view.latest));
    case 'past':
      return t.heldOn(f(view.date));
  }
}

/** A short relative phrase, such as "in 2 days". */
export function relativeWhen(content: Content, view: TimingView): string {
  const t = content.ui.dates;
  switch (view.kind) {
    case 'today':
      return t.today;
    case 'upcoming':
      return t.inDays(view.days);
    case 'window-ahead':
      return t.windowOpens(formatDate(content, view.earliest), view.days);
    case 'window-open':
      return t.windowOpen(formatDate(content, view.latest));
    case 'past':
      return view.next ? t.nextDue(formatDate(content, view.next)) : t.nextNotFixed;
  }
}

import { locales, type LocaleId } from './content';

const STORAGE_KEY = 'locale';
const PARAM = 'lang';

const isLocaleId = (value: string | null): value is LocaleId => value !== null && Object.hasOwn(locales, value);

/**
 * The locale to show: a `?lang=` parameter first, so shared links open in their language,
 * then the visitor's saved choice, then a browser language that matches a locale, then English.
 */
export function pickLocale({ param, saved, browser }: { param: string | null; saved: string | null; browser: string }): LocaleId {
  if (isLocaleId(param)) return param;
  if (isLocaleId(saved)) return saved;
  const lower = browser.toLowerCase();
  return (Object.keys(locales) as LocaleId[]).find((id) => lower.startsWith(id)) ?? 'en';
}

function readSaved(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function initialLocale(): LocaleId {
  return pickLocale({
    param: new URLSearchParams(window.location.search).get(PARAM),
    saved: readSaved(),
    browser: navigator.language,
  });
}

/** Remembers an explicit choice, and keeps a shared `?lang=` link in step with it. */
export function saveLocale(id: LocaleId): void {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage can be unavailable, for example in private browsing. The choice then lasts for this visit.
  }
  const url = new URL(window.location.href);
  if (url.searchParams.has(PARAM)) {
    url.searchParams.set(PARAM, id);
    history.replaceState(history.state, '', url);
  }
}

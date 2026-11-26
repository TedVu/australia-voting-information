import type { FormalityFinding } from '../ballot/formality';
import { en } from './en';
import { SOURCES, type SourceEntry, type SourceId } from './sources';
import type { Content, Source } from './types';
import { vi } from './vi';

/** Locales available to the site, keyed by the id used in `?lang=`. A new locale is one more `Content` value here. */
export const locales = { en, vi } satisfies Record<string, Content>;

export type LocaleId = keyof typeof locales;

export const defaultContent: Content = en;

export function resolveSource(content: Content, id: SourceId): Source {
  const entry: SourceEntry = SOURCES[id];
  return { label: content.sourceLabels[id], url: entry.translations?.[content.locale] ?? entry.url };
}

export function describeFinding(content: Content, finding: FormalityFinding): string {
  // TypeScript cannot pair a union member's code with its message function, so widen once here.
  const message = content.formality[finding.code] as (f: FormalityFinding) => string;
  return message(finding);
}

export type { Content, Source };

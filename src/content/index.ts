import type { FormalityFinding } from '../ballot/formality';
import { en } from './en';
import { SOURCES, type SourceId } from './sources';
import type { Content, Source } from './types';

/** Locales available to the site. A new locale is one more `Content` value here. */
export const locales = { en } satisfies Record<string, Content>;

export const defaultContent: Content = en;

export function resolveSource(content: Content, id: SourceId): Source {
  return { label: content.sourceLabels[id], url: SOURCES[id].url };
}

export function describeFinding(content: Content, finding: FormalityFinding): string {
  // TypeScript cannot pair a union member's code with its message function, so widen once here.
  const message = content.formality[finding.code] as (f: FormalityFinding) => string;
  return message(finding);
}

export type { Content, Source };

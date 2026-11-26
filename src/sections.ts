import type { SectionId } from './content/types';

export const SECTION_ORDER = [
  'system',
  'parties',
  'how-to-vote',
  'dates',
  'sources',
] as const satisfies readonly SectionId[];

import type { SourceId } from './sources';

/** Shared link targets used by page chrome rather than by a specific claim. */
export const OFFICIAL_INFO: SourceId = 'aecHome';

/** References for the practice ballot and its formality rules. */
export const BALLOT_SOURCES = [
  'aecHouseBallot',
  'aecSenateBallot',
  'aecFormality',
  'aecPractice',
] as const satisfies readonly SourceId[];

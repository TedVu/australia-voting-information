import type { SourceId } from './sources';

/** A calendar date written as YYYY-MM-DD. */
export type IsoDate = `${number}-${number}-${number}`;

/** The date this content was last reviewed. Update it whenever you edit facts. */
export const CONTENT_AS_OF: IsoDate = '2026-11-26';

export type ElectionTiming =
  | { kind: 'fixed'; date: IsoDate }
  | { kind: 'window'; earliest: IsoDate; latest: IsoDate }
  | { kind: 'held'; date: IsoDate; next?: IsoDate };

export type JurisdictionId = 'federal' | 'nsw' | 'vic' | 'qld' | 'wa' | 'sa' | 'tas' | 'act' | 'nt';

export type JurisdictionData = {
  id: JurisdictionId;
  timing: ElectionTiming;
  source: SourceId;
};

/**
 * State and territory dates follow each jurisdiction's fixed-term law, for example
 * Queensland's "last Saturday in October". The rule for each is in the locale text.
 */
export const JURISDICTIONS: Record<JurisdictionId, JurisdictionData> = {
  federal: {
    id: 'federal',
    timing: { kind: 'window', earliest: '2027-08-07', latest: '2028-05-20' },
    source: 'aphNextElection',
  },
  vic: { id: 'vic', timing: { kind: 'fixed', date: '2026-11-28' }, source: 'vec' },
  nsw: { id: 'nsw', timing: { kind: 'fixed', date: '2027-03-13' }, source: 'nswec' },
  sa: { id: 'sa', timing: { kind: 'held', date: '2026-03-21', next: '2030-03-16' }, source: 'ecsa' },
  nt: { id: 'nt', timing: { kind: 'fixed', date: '2028-08-26' }, source: 'ntec' },
  act: { id: 'act', timing: { kind: 'fixed', date: '2028-10-21' }, source: 'electionsAct' },
  qld: { id: 'qld', timing: { kind: 'fixed', date: '2028-10-28' }, source: 'ecq' },
  wa: { id: 'wa', timing: { kind: 'fixed', date: '2029-03-10' }, source: 'waec' },
  tas: { id: 'tas', timing: { kind: 'held', date: '2025-07-19' }, source: 'tec' },
};

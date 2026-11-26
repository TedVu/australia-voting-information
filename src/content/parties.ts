import type { SourceId } from './sources';

export type PartyId = 'greens' | 'labor' | 'liberal' | 'nationals' | 'one-nation';

/** Locale-independent facts about a party. Text lives in each locale. */
export type PartyData = {
  id: PartyId;
  /** Accent colour only. Never the sole way to tell parties apart. */
  colour: string;
  founded: number;
  website: SourceId;
  policyPage: SourceId;
  /** Where the party's stated values come from. */
  valuesSource: SourceId;
};

/**
 * Parties appear in alphabetical order by English short name everywhere on the site.
 * A fixed order is predictable, stays put between visits and implies no ranking.
 */
export const PARTY_ORDER = [
  'greens',
  'labor',
  'liberal',
  'nationals',
  'one-nation',
] as const satisfies readonly PartyId[];

export const PARTIES: Record<PartyId, PartyData> = {
  greens: {
    id: 'greens',
    colour: '#2e8540',
    founded: 1992,
    website: 'greensSite',
    policyPage: 'greensPolicies',
    valuesSource: 'greensPillars',
  },
  labor: {
    id: 'labor',
    colour: '#c8102e',
    founded: 1891,
    website: 'laborSite',
    policyPage: 'laborPolicies',
    valuesSource: 'laborPlatform',
  },
  liberal: {
    id: 'liberal',
    colour: '#1c4f9c',
    founded: 1944,
    website: 'liberalSite',
    policyPage: 'liberalPlan',
    valuesSource: 'liberalBeliefs',
  },
  nationals: {
    id: 'nationals',
    colour: '#1d5c3a',
    founded: 1920,
    website: 'nationalsSite',
    policyPage: 'nationalsPlan',
    valuesSource: 'nationalsValues',
  },
  'one-nation': {
    id: 'one-nation',
    colour: '#d4691c',
    founded: 1997,
    website: 'oneNationSite',
    policyPage: 'oneNationPolicies',
    valuesSource: 'oneNationSite',
  },
};

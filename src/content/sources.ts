import type { LocaleTag } from './types';

/**
 * Every URL the site cites lives here once. Locales supply only the labels,
 * keyed by SourceId, so a new locale cannot change or drop a link. Where the
 * publisher offers the same page in another language, `translations` holds it,
 * keyed by the locale's tag, and that locale links there instead.
 */
export type SourceGroup = 'electoral' | 'parliament' | 'state' | 'party';

export const SOURCE_GROUP_ORDER = [
  'electoral',
  'parliament',
  'state',
  'party',
] as const satisfies readonly SourceGroup[];

export type SourceEntry = {
  url: string;
  group: SourceGroup;
  translations?: Partial<Record<LocaleTag, string>>;
};

export const SOURCES = {
  aecHome: {
    url: 'https://www.aec.gov.au/',
    group: 'electoral',
    translations: { vi: 'https://www.aec.gov.au/about_aec/translated_information/vietnamese.htm' },
  },
  aecCheckEnrolment: { url: 'https://check.aec.gov.au/', group: 'electoral' },
  aecEnrol: { url: 'https://www.aec.gov.au/enrol/', group: 'electoral' },
  aecWaysToVote: { url: 'https://www.aec.gov.au/Voting/ways_to_vote/', group: 'electoral' },
  aecPostalVoting: { url: 'https://www.aec.gov.au/pva', group: 'electoral' },
  aecPollingPlaceFaq: { url: 'https://www.aec.gov.au/faqs/polling-place.htm', group: 'electoral' },
  aecHouseBallot: { url: 'https://www.aec.gov.au/Voting/How_to_vote/Voting_HOR.htm', group: 'electoral' },
  aecSenateBallot: { url: 'https://www.aec.gov.au/Voting/How_to_vote/Voting_Senate.htm', group: 'electoral' },
  aecPractice: {
    url: 'https://www.aec.gov.au/Voting/How_to_vote/practice/',
    group: 'electoral',
    translations: {
      vi: 'https://www.aec.gov.au/About_AEC/Translated_information/practise-voting/practice-house-of-reps-vietnamese.htm',
    },
  },
  aecFormality: { url: 'https://www.aec.gov.au/Elections/candidates/formality.htm', group: 'electoral' },
  aecCompulsoryVoting: {
    url: 'https://www.aec.gov.au/About_AEC/Publications/Backgrounders/compulsory-voting.htm',
    group: 'electoral',
  },
  aecPreferentialVoting: { url: 'https://www.aec.gov.au/learn/preferential-voting.htm', group: 'electoral' },
  aecHouseCount: { url: 'https://www.aec.gov.au/Voting/counting/hor_count.htm', group: 'electoral' },
  aecSenateCount: { url: 'https://www.aec.gov.au/Voting/counting/senate_count.htm', group: 'electoral' },
  aecThreeLevels: { url: 'https://www.aec.gov.au/learn/three-levels.htm', group: 'electoral' },
  aecFormingGovernment: { url: 'https://www.aec.gov.au/learn/formation-of-government.htm', group: 'electoral' },
  aecTimetable: { url: 'https://www.aec.gov.au/learn/election-timetable.htm', group: 'electoral' },
  aecPartyRegister: {
    url: 'https://www.aec.gov.au/Parties_and_Representatives/party_registration/Registered_parties/',
    group: 'electoral',
  },

  aphMembers: { url: 'https://www.aph.gov.au/Senators_and_Members', group: 'parliament' },
  aphHouse: { url: 'https://www.aph.gov.au/About_Parliament/House_of_Representatives', group: 'parliament' },
  aphSenate: { url: 'https://www.aph.gov.au/About_Parliament/Senate', group: 'parliament' },
  aphSystemOfGovernment: {
    url: 'https://www.aph.gov.au/About_Parliament/House_of_Representatives/Powers_practice_and_procedure/00_-_Infosheets/Infosheet_20_-_The_Australian_system_of_government',
    group: 'parliament',
  },
  aphNextElection: {
    url: 'https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/Research/FlagPost/2025/August/When_is_the_next_federal_election',
    group: 'parliament',
  },
  peoThreeLevels: {
    url: 'https://peo.gov.au/understand-our-parliament/how-parliament-works/three-levels-of-government/three-levels-of-government-governing-australia',
    group: 'parliament',
  },
  governorGeneral: { url: 'https://www.gg.gov.au/', group: 'parliament' },

  vec: {
    url: 'https://www.vec.vic.gov.au/',
    group: 'state',
    translations: { vi: 'https://www.vec.vic.gov.au/information-in-your-language/vietnamese' },
  },
  nswec: {
    url: 'https://elections.nsw.gov.au/',
    group: 'state',
    translations: { vi: 'https://elections.nsw.gov.au/assistance-in-your-language/vietnamese' },
  },
  ecsa: {
    url: 'https://www.ecsa.sa.gov.au/',
    group: 'state',
    translations: { vi: 'https://www.ecsa.sa.gov.au/languages/vietnamese' },
  },
  ntec: { url: 'https://ntec.nt.gov.au/', group: 'state' },
  electionsAct: {
    url: 'https://www.elections.act.gov.au/',
    group: 'state',
    translations: { vi: 'https://www.elections.act.gov.au/for-voters/translated-and-accessible-information' },
  },
  ecq: {
    url: 'https://www.ecq.qld.gov.au/',
    group: 'state',
    translations: { vi: 'https://www.ecq.qld.gov.au/other-languages' },
  },
  waec: {
    url: 'https://www.elections.wa.gov.au/',
    group: 'state',
    translations: { vi: 'https://www.elections.wa.gov.au/information-other-languages' },
  },
  tec: { url: 'https://www.tec.tas.gov.au/', group: 'state' },

  greensSite: { url: 'https://greens.org.au/', group: 'party' },
  greensPolicies: { url: 'https://greens.org.au/policies', group: 'party' },
  greensPillars: { url: 'https://greens.org.au/about/four-pillars', group: 'party' },
  laborSite: { url: 'https://www.alp.org.au/', group: 'party' },
  laborPolicies: { url: 'https://www.alp.org.au/policies', group: 'party' },
  laborPlatform: { url: 'https://www.alp.org.au/about/national-platform', group: 'party' },
  liberalSite: { url: 'https://www.liberal.org.au/', group: 'party' },
  liberalPlan: { url: 'https://www.liberal.org.au/our-plan', group: 'party' },
  liberalBeliefs: { url: 'https://www.liberal.org.au/about/our-beliefs', group: 'party' },
  nationalsSite: { url: 'https://www.nationals.org.au/', group: 'party' },
  nationalsPlan: { url: 'https://www.nationals.org.au/plan', group: 'party' },
  nationalsValues: { url: 'https://www.nationals.org.au/about/what-we-stand-for', group: 'party' },
  oneNationSite: { url: 'https://www.onenation.org.au/', group: 'party' },
  oneNationPolicies: { url: 'https://www.onenation.org.au/policies', group: 'party' },
} as const satisfies Record<string, SourceEntry>;

export type SourceId = keyof typeof SOURCES;

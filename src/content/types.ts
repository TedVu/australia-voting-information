import type { FormalityFinding, FormalityStatus } from '../ballot/formality';
import type { IsoDate, JurisdictionId } from './dates';
import type { IssueId } from './issues';
import type { PartyId } from './parties';
import type { SourceGroup, SourceId } from './sources';

/** A reference that backs a factual claim, resolved for display. */
export type Source = { label: string; url: string };

/** One message function per finding code, each receiving that finding's fields. */
export type FormalityMessages = {
  [F in FormalityFinding as F['code']]: (finding: F) => string;
};

export type PartyText = {
  name: string;
  shortName: string;
  summary: string;
  coreValues: readonly string[];
};

export type IssueText = { label: string; description: string };

export type Stance = { summary: string; source: SourceId };

export type Explainer = {
  title: string;
  paragraphs: readonly string[];
  examples: readonly string[];
  sources: readonly SourceId[];
};

export type SystemTopic = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  facts?: readonly { label: string; value: string }[];
  sources: readonly SourceId[];
};

export type JurisdictionText = {
  name: string;
  election: string;
  /** How the date is set, such as the fixed-term rule. */
  rule: string;
};

export type ProcessStep = { title: string; detail: string };

export type WayToVote = { title: string; detail: string; source: SourceId };

export type UiStrings = {
  siteName: string;
  skipToContent: string;
  /** Accessible name of the language switcher. */
  languageLabel: string;
  navLabel: string;
  nav: Record<SectionId, string>;
  hero: {
    title: string;
    lede: string;
    nonPartisan: string;
    notAffiliated: string;
    nextElection: (name: string, when: string) => string;
    /** Accessible description of the numbered ballot paper in the hero. */
    ballotLabel: (boxes: number) => string;
  };
  sections: Record<SectionId, { title: string; intro: string }>;
  /** Caption for the figure of House seats with the smallest majority filled in. */
  majorityFigure: (majority: number, seats: number) => string;
  parties: {
    founded: (year: number) => string;
    values: string;
    website: string;
    policies: string;
    orderNote: string;
    currentMembers: string;
    compareTitle: string;
    compareIntro: string;
    stancesFraming: string;
    stancesNote: string;
    modeLabel: string;
    modeByIssue: string;
    modeTwoParties: string;
    issuePicker: string;
    partyColumn: string;
    stanceColumn: string;
    partyPicker: (slot: 1 | 2) => string;
    source: string;
  };
  voting: {
    enrolTitle: string;
    checkEnrolment: string;
    enrol: string;
    waysTitle: string;
    bringTitle: string;
    practiceTitle: string;
    practiceIntro: string;
    fictionalNote: string;
    houseTab: string;
    senateTab: string;
    houseBallotTitle: string;
    houseInstruction: (boxes: number) => string;
    senateBallotTitle: string;
    aboveTheLine: string;
    aboveInstruction: string;
    belowTheLine: string;
    belowInstruction: string;
    group: (letter: string) => string;
    preferenceFor: (name: string) => string;
    clear: string;
    fillExample: string;
    feedbackLabel: string;
    status: Record<FormalityStatus, string>;
    officialPractice: string;
  };
  dates: {
    today: string;
    inDays: (days: number) => string;
    daysAgo: (days: number) => string;
    windowOpens: (date: string, days: number) => string;
    windowOpen: (latest: string) => string;
    between: (earliest: string, latest: string) => string;
    heldOn: (date: string) => string;
    nextDue: (date: string) => string;
    nextNotFixed: string;
    upcoming: string;
    /** Marks today's date at the top of the election timeline. */
    todayMarker: string;
    past: string;
    processTitle: string;
    processIntro: string;
    officialSite: string;
  };
  sourcesSection: { groups: Record<SourceGroup, string> };
  footer: {
    asOf: (date: string) => string;
    checkAec: string;
    nonPartisan: string;
  };
  sourcesLabel: string;
  sourceLink: (label: string) => string;
  opensInNewTab: string;
};

/** BCP 47 tag of each locale, used for the html lang attribute, date formatting and translated links. */
export type LocaleTag = 'en-AU' | 'vi';

export type SectionId = 'system' | 'parties' | 'how-to-vote' | 'dates' | 'sources';

/**
 * Everything a locale must provide. A second locale is another value of this type,
 * so the compiler reports any missing string. Ids, URLs, dates and colours are shared.
 */
export type Content = {
  locale: LocaleTag;
  /** The language's own name, shown in the language switcher. */
  languageName: string;
  ui: UiStrings;
  formality: FormalityMessages;
  sourceLabels: Record<SourceId, string>;
  system: { topics: readonly SystemTopic[] };
  parties: Record<PartyId, PartyText>;
  independents: Explainer;
  issues: Record<IssueId, IssueText>;
  stances: Record<PartyId, Record<IssueId, Stance>>;
  jurisdictions: Record<JurisdictionId, JurisdictionText>;
  federalProcess: { steps: readonly ProcessStep[]; sources: readonly SourceId[] };
  voting: {
    enrolment: { paragraphs: readonly string[]; sources: readonly SourceId[] };
    waysToVote: readonly WayToVote[];
    whatToBring: { items: readonly string[]; sources: readonly SourceId[] };
  };
};

export type { IsoDate };

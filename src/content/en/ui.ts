import type { UiStrings } from '../types';

const days = (n: number) => (n === 1 ? '1 day' : `${n} days`);

export const ui: UiStrings = {
  siteName: 'Vote Informed Australia',
  skipToContent: 'Skip to main content',
  languageLabel: 'Language',
  navLabel: 'Sections',
  nav: {
    system: 'The system',
    parties: 'Parties',
    'how-to-vote': 'How to vote',
    dates: 'Key dates',
    sources: 'Sources',
  },
  hero: {
    title: 'How voting works in Australia',
    lede: 'This guide explains how parliament is elected, what five parties said at the May 2025 federal election, how to fill in your ballot papers so your vote counts, and when the next elections are.',
    nonPartisan:
      'This site is non-partisan. It explains and compares, and never tells you who to vote for. Every claim links to its source.',
    notAffiliated:
      'This is an independent guide and is not affiliated with the Australian Electoral Commission (AEC) or any party.',
    nextElection: (name, when) => `Next election: ${name}, ${when}.`,
    ballotLabel: (boxes) => `A House of Representatives ballot paper with all ${boxes} boxes numbered in pencil, from 1 to ${boxes}.`,
  },
  sections: {
    system: {
      title: 'How the system works',
      intro: 'Who makes laws in Australia, how parliament is elected and how votes are counted.',
    },
    parties: {
      title: 'The parties',
      intro:
        'The five parties most often in the news, described in their own terms, and where independents and minor parties fit in.',
    },
    'how-to-vote': {
      title: 'How to vote',
      intro: 'What to do before and on election day, in order.',
    },
    dates: {
      title: 'Key dates',
      intro: 'Upcoming federal, state and territory elections, soonest first.',
    },
    sources: {
      title: 'Sources and further reading',
      intro: 'Every source cited on this site, grouped by who publishes it.',
    },
  },
  majorityFigure: (majority, seats) =>
    `Each square is one seat in the House of Representatives. The ${majority} filled squares are the fewest seats that make a majority of ${seats}.`,
  parties: {
    founded: (year) => `Founded ${year}`,
    values: 'What the party says it stands for',
    website: 'Website',
    policies: 'Policies',
    orderNote: 'Parties are listed alphabetically. The order says nothing about size, standing or merit.',
    currentMembers:
      'This site does not list party leaders or members, because they change. See the current list on the Parliament of Australia website.',
    compareTitle: 'Compare what the parties said',
    compareIntro: 'See every party on one issue, or two parties across every issue.',
    stancesFraming: 'As stated at the May 2025 federal election',
    stancesNote:
      'Each summary describes what the party said at the May 2025 federal election, in plain language. Parties can change their policies, so check the linked party page for its current position.',
    modeLabel: 'Compare by',
    modeByIssue: 'One issue, every party',
    modeTwoParties: 'Two parties, every issue',
    issuePicker: 'Issue',
    partyColumn: 'Party',
    stanceColumn: 'What the party said',
    partyPicker: (slot) => (slot === 1 ? 'First party' : 'Second party'),
    source: 'Source',
  },
  voting: {
    enrolTitle: 'Check your enrolment',
    checkEnrolment: 'Check my enrolment',
    enrol: 'Enrol or update details',
    waysTitle: 'Choose how to vote',
    bringTitle: 'At the polling place',
    practiceTitle: 'Practise filling in your ballot',
    practiceIntro:
      'Type numbers into the boxes to see whether your vote would count under federal rules. Nothing you enter leaves this page.',
    fictionalNote: 'All candidates and parties on these practice ballots are fictional.',
    houseTab: 'House of Representatives',
    senateTab: 'Senate',
    houseBallotTitle: 'House of Representatives ballot paper',
    houseInstruction: (boxes) => `Number every box from 1 to ${boxes} in the order of your choice.`,
    senateBallotTitle: 'Senate ballot paper',
    aboveTheLine: 'Above the line',
    aboveInstruction: 'Number at least 6 of these boxes in the order of your choice, with 1 for your first choice.',
    belowTheLine: 'Below the line',
    belowInstruction:
      'Or number at least 12 of these boxes in the order of your choice, with 1 for your first choice.',
    group: (letter) => `Group ${letter}`,
    preferenceFor: (name) => `Preference for ${name}`,
    clear: 'Clear ballot',
    fillExample: 'Fill in an example',
    feedbackLabel: 'Would this vote count?',
    status: {
      'meets-instructions': 'Meets instructions',
      'formal-by-savings': 'Still counts (savings rule)',
      informal: 'Informal: would not count',
    },
    officialPractice: 'Try the AEC’s official practice ballots',
  },
  dates: {
    today: 'today',
    inDays: (n) => `in ${days(n)}`,
    daysAgo: (n) => `${days(n)} ago`,
    windowOpens: (_date, n) => `earliest in ${days(n)}`,
    windowOpen: (latest) => `can be called any time, latest ${latest}`,
    between: (earliest, latest) => `Between ${earliest} and ${latest}`,
    heldOn: (date) => `Held ${date}`,
    nextDue: (date) => `Next due ${date}`,
    nextNotFixed: 'Next date not fixed',
    upcoming: 'Upcoming',
    todayMarker: 'Today',
    past: 'Recently held',
    processTitle: 'How a federal election runs',
    processIntro:
      'The federal election date is not fixed. Once it is called, these steps follow a timetable set by the Constitution and the Commonwealth Electoral Act.',
    officialSite: 'Official site',
  },
  sourcesSection: {
    groups: {
      electoral: 'Australian Electoral Commission',
      parliament: 'Parliament and civics',
      state: 'State and territory electoral commissions',
      party: 'Party websites',
    },
  },
  footer: {
    asOf: (date) => `Content checked as of ${date}.`,
    checkAec:
      'For official information about enrolling and voting, check the Australian Electoral Commission at aec.gov.au or your state or territory electoral commission.',
    nonPartisan: 'Non-partisan and independent. Not affiliated with the AEC or any political party.',
  },
  sourcesLabel: 'Sources',
  sourceLink: (label) => `Source: ${label}`,
  opensInNewTab: '(opens in a new tab)',
};

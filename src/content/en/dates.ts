import type { JurisdictionId } from '../dates';
import type { Content, JurisdictionText } from '../types';

export const jurisdictions: Record<JurisdictionId, JurisdictionText> = {
  federal: {
    name: 'Federal',
    election: 'House of Representatives and half-Senate election',
    rule: 'No fixed date. The Parliamentary Library calculates the earliest and latest possible dates for a normal election of both houses.',
  },
  vic: {
    name: 'Victoria',
    election: 'Victorian state election',
    rule: 'Fixed by law as the last Saturday in November every four years.',
  },
  nsw: {
    name: 'New South Wales',
    election: 'NSW state election',
    rule: 'Normally the fourth Saturday in March every four years. Moved two weeks earlier in 2027 to avoid Easter.',
  },
  sa: {
    name: 'South Australia',
    election: 'SA state election',
    rule: 'Fixed by law as the third Saturday in March every four years.',
  },
  nt: {
    name: 'Northern Territory',
    election: 'NT Legislative Assembly election',
    rule: 'Fixed by law as the fourth Saturday in August every four years.',
  },
  act: {
    name: 'Australian Capital Territory',
    election: 'ACT Legislative Assembly election',
    rule: 'Fixed by law as the third Saturday in October every four years.',
  },
  qld: {
    name: 'Queensland',
    election: 'Queensland state election',
    rule: 'Fixed by law as the last Saturday in October every four years.',
  },
  wa: {
    name: 'Western Australia',
    election: 'WA state election',
    rule: 'Fixed by law as the second Saturday in March every four years.',
  },
  tas: {
    name: 'Tasmania',
    election: 'Tasmanian House of Assembly election',
    rule: 'Tasmania has no fixed election date. Terms last up to four years, and an election can be called earlier.',
  },
};

export const federalProcess: Content['federalProcess'] = {
  steps: [
    {
      title: 'Writs are issued',
      detail:
        'The Governor-General, on the Prime Minister’s advice, dissolves the House and issues writs: formal orders to hold the election. Writs must be issued within 10 days of the dissolution.',
    },
    {
      title: 'The roll closes',
      detail:
        'The electoral roll closes at 8pm on the seventh day after the writs are issued. Enrol or update your details before then to vote.',
    },
    {
      title: 'Nominations close',
      detail: 'Candidates must nominate between 10 and 27 days after the writs are issued.',
    },
    {
      title: 'Early voting opens',
      detail: 'Early voting centres usually open 12 days before election day.',
    },
    {
      title: 'Election day',
      detail:
        'Election day is always a Saturday, at least 33 days after the writs are issued.',
    },
  ],
  sources: ['aecTimetable'],
};

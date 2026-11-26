import { PARLIAMENT as P } from '../parliament';
import type { SystemTopic } from '../types';

export const systemTopics: readonly SystemTopic[] = [
  {
    id: 'levels',
    title: 'Three levels of government',
    paragraphs: [
      'Australia has three levels of government. The federal (Commonwealth) government handles national matters such as defence, immigration, the currency and Medicare.',
      'Each of the six states and two self-governing territories has its own parliament, responsible for matters such as schools, hospitals, police and public transport.',
      'Local councils look after community matters such as local roads, rubbish collection, parks and libraries. You vote separately at each level.',
    ],
    facts: [
      { label: 'Federal', value: 'Parliament in Canberra' },
      { label: 'State and territory', value: '6 states, 2 territories' },
      { label: 'Local', value: 'Councils and shires' },
    ],
    sources: ['aecThreeLevels', 'peoThreeLevels'],
  },
  {
    id: 'parliament',
    title: 'The Commonwealth Parliament',
    paragraphs: [
      `The federal parliament has two houses. The House of Representatives has ${P.houseSeats} members, each elected by the voters of one area called an electorate or division. Members serve terms of up to ${P.houseTermYears} years.`,
      `The Senate has ${P.senateSeats} senators: ${P.senatorsPerState} from each state and ${P.senatorsPerTerritory} from each territory. State senators usually serve ${P.stateSenatorTermYears}-year terms, with half elected at each regular election. Most laws must pass both houses.`,
    ],
    facts: [
      { label: 'House of Representatives', value: `${P.houseSeats} seats` },
      { label: 'Senate', value: `${P.senateSeats} seats` },
      {
        label: 'Senators per state / territory',
        value: `${P.senatorsPerState} / ${P.senatorsPerTerritory}`,
      },
    ],
    sources: ['aphHouse', 'aphSenate', 'aecTimetable'],
  },
  {
    id: 'government',
    title: 'How government is formed',
    paragraphs: [
      `The party or coalition of parties that holds a majority of seats in the House of Representatives, at least ${P.houseMajority} of ${P.houseSeats}, forms government. If no party has a majority, a party can still govern with the support of independents or minor parties.`,
      'The Prime Minister is not directly elected. They are the leader of the governing party, chosen by that party’s members of parliament.',
      'The Governor-General represents the King in Australia. By convention the Governor-General appoints the Prime Minister and ministers and acts on the government’s advice, for example when calling an election.',
    ],
    sources: ['aecFormingGovernment', 'aphSystemOfGovernment', 'governorGeneral'],
  },
  {
    id: 'compulsory',
    title: 'Compulsory enrolment and voting',
    paragraphs: [
      `Australian citizens aged ${P.enrolAge} and over must enrol and vote in federal elections. You can enrol from age ${P.provisionalEnrolAge} so that you are ready to vote when you turn ${P.enrolAge}.`,
      'If you do not vote and have no valid reason, the AEC can issue a fine. States and territories have similar rules for their own elections.',
    ],
    sources: ['aecCompulsoryVoting', 'aecEnrol'],
  },
  {
    id: 'counting',
    title: 'How votes are counted',
    paragraphs: [
      'The House of Representatives uses preferential voting. You number every candidate in order of preference. If no candidate has more than half of the first preferences, the candidate with the fewest votes is excluded and those votes move to the next preference. This repeats until one candidate has a majority.',
      'The Senate uses proportional representation. Candidates are elected when they reach a quota, a set share of the votes in their state or territory. Votes beyond a quota and votes for excluded candidates move on by preference, so the Senate roughly reflects each party’s share of the vote.',
    ],
    sources: ['aecPreferentialVoting', 'aecHouseCount', 'aecSenateCount'],
  },
];

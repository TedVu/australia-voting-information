import type { Content } from '../types';

export const voting: Content['voting'] = {
  enrolment: {
    paragraphs: [
      'You can only vote if you are on the electoral roll. Check your enrolment with the AEC, and update it whenever you move house or change your name.',
      'The roll for a federal election closes seven days after the election is called, so enrol early.',
    ],
    sources: ['aecCheckEnrolment', 'aecEnrol', 'aecTimetable'],
  },
  waysToVote: [
    {
      title: 'On election day',
      detail:
        'Vote in person at any polling place in your state or territory. Polling places are often schools, churches and community halls.',
      source: 'aecWaysToVote',
    },
    {
      title: 'Early, in person',
      detail:
        'If you cannot get to a polling place on election day, you can vote at an early voting centre in the days before.',
      source: 'aecWaysToVote',
    },
    {
      title: 'By post',
      detail:
        'If you cannot get to a polling place, apply for a postal vote. Your ballot papers are mailed to you, and you post them back.',
      source: 'aecPostalVoting',
    },
  ],
  whatToBring: {
    items: [
      'You do not need to show identification to vote at a federal election. An official will ask your full name, your address and whether you have voted before in this election.',
      'Pencils are supplied, but you may bring your own pen.',
      'How-to-vote cards handed out near polling places come from parties and candidates. They are optional. You decide your own preferences.',
      'State and territory elections have their own rules, so check your electoral commission before you go.',
    ],
    sources: ['aecPollingPlaceFaq', 'aecWaysToVote'],
  },
};

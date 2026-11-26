/**
 * Fictional candidates and parties for the practice ballot. They are invented and
 * are not meant to resemble any real person or party.
 */
export type PracticeCandidate = { name: string; party: string };
export type PracticeGroup = { letter: string; party: string; candidates: readonly string[] };

export const HOUSE_CANDIDATES: readonly PracticeCandidate[] = [
  { name: 'ASHWORTH, Mel', party: 'Lamington Party' },
  { name: 'BRENNAN, Kofi', party: 'Independent' },
  { name: 'CHO, Priya', party: 'Pavlova Alliance' },
  { name: 'DELANEY, Tom', party: 'Bush Tucker Coalition' },
  { name: 'NGUYEN, Linh', party: 'Wattle Movement' },
];

export const SENATE_GROUPS: readonly PracticeGroup[] = [
  { letter: 'A', party: 'Lamington Party', candidates: ['HARPER, Jo', 'KAUR, Simran'] },
  { letter: 'B', party: 'Pavlova Alliance', candidates: ['OKAFOR, Ben', 'WALSH, Erin'] },
  { letter: 'C', party: 'Wattle Movement', candidates: ['TRAN, Minh', 'PRICE, Alana'] },
  { letter: 'D', party: 'Bush Tucker Coalition', candidates: ['MORGAN, Lee', 'SINGH, Ravi'] },
  { letter: 'E', party: 'Billabong Voters', candidates: ['COSTA, Mia', 'FRASER, Sam'] },
  { letter: 'F', party: 'Lyrebird League', candidates: ['ELLIS, Kim', 'ROSSI, Dan'] },
  { letter: 'G', party: 'Damper Democrats', candidates: ['YOUNG, Ada', 'BAKER, Theo'] },
];

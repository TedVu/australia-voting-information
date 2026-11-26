import type { PartyId } from '../parties';
import type { Explainer, PartyText } from '../types';

export const parties: Record<PartyId, PartyText> = {
  greens: {
    name: 'The Australian Greens',
    shortName: 'Greens',
    summary:
      'The Australian Greens formed as a national party in 1992 from state and local green groups. The party contests House and Senate seats in every state and territory and has held Senate seats continuously since the 1990s. It describes itself as a party built on environmental and social justice principles.',
    coreValues: [
      'Ecological sustainability',
      'Social justice',
      'Grassroots participatory democracy',
      'Peace and non-violence',
    ],
  },
  labor: {
    name: 'Australian Labor Party',
    shortName: 'Labor',
    summary:
      "The Australian Labor Party traces its origins to the labour movement of the 1890s and is Australia's oldest political party. It has historic links with the trade union movement. Labor has formed federal government many times, including after the May 2025 federal election. Its policies are set out in a National Platform adopted by its members.",
    coreValues: [
      'Fairness and a "fair go" for all Australians',
      'Secure jobs and fair wages',
      'Universal public services such as Medicare',
      'Equality of opportunity',
    ],
  },
  liberal: {
    name: 'Liberal Party of Australia',
    shortName: 'Liberal',
    summary:
      'The Liberal Party of Australia was founded in 1944. At federal level it usually works with the Nationals in a partnership known as the Coalition, which has formed government many times. It describes itself as a party of individual freedom and free enterprise. It contests seats in every state and territory.',
    coreValues: [
      'Individual freedom and free enterprise',
      'Lean government that minimises interference in daily life',
      'Freedom of thought, worship, speech and association',
      'The importance of the family and the rule of law',
    ],
  },
  nationals: {
    name: 'National Party of Australia',
    shortName: 'Nationals',
    summary:
      'The National Party of Australia began in 1920 as the Country Party and focuses on regional, rural and remote Australia. At federal level it usually works with the Liberal Party in the Coalition. In Queensland the two parties have merged into the Liberal National Party, whose federal members sit with either party.',
    coreValues: [
      'Strong representation of local and regional communities',
      'Security for communities and families',
      'Individual achievement, free choice and a fair go',
      'Reward for private enterprise',
    ],
  },
  'one-nation': {
    name: "Pauline Hanson's One Nation",
    shortName: 'One Nation',
    summary:
      "Pauline Hanson's One Nation was founded in 1997. It has held seats in the Senate and in several state parliaments, most often in Queensland. It describes itself as a party that puts Australia and Australians first, with a focus on national sovereignty, lower immigration and opposition to net zero emissions policies.",
    coreValues: [
      'Putting Australia and Australians first',
      'National sovereignty',
      'Lower immigration',
      'Less government and lower taxes',
    ],
  },
};

export const independents: Explainer = {
  title: 'Independents and minor parties',
  paragraphs: [
    'Not every member of parliament belongs to a major party. Independents are not members of any registered party. Some are backed by local community groups and are often called community independents.',
    'Many smaller parties are registered with the AEC, and some hold seats in the House or the Senate. Members outside the government and the main opposition are often called the crossbench. In a close parliament their votes can decide which party forms government or whether a bill passes.',
    'Which independents and minor parties appear on your ballot depends on where you live and who nominates at each election.',
  ],
  examples: [
    'Community independents, who run in individual electorates',
    "Katter's Australian Party, based in Queensland",
    'Jacqui Lambie Network, based in Tasmania',
    'Many other parties on the AEC register of political parties',
  ],
  sources: ['aecPartyRegister', 'aphMembers'],
};

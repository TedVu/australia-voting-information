import type { IssueId } from '../issues';
import type { PartyId } from '../parties';
import { PARTIES } from '../parties';
import type { IssueText, Stance } from '../types';

export const issues: Record<IssueId, IssueText> = {
  'cost-of-living': {
    label: 'Cost of living',
    description: 'Everyday costs such as groceries, power bills, fuel and medicines.',
  },
  housing: { label: 'Housing', description: 'Buying a home, renting, and how many homes are built.' },
  'climate-energy': {
    label: 'Climate and energy',
    description: 'Emissions targets and where electricity comes from.',
  },
  health: { label: 'Health', description: 'Medicare, GP visits, hospitals and medicines.' },
  'economy-tax': {
    label: 'Economy and tax',
    description: 'Income tax, government spending and the budget.',
  },
  immigration: {
    label: 'Immigration',
    description: 'Migration numbers, visas and people seeking asylum.',
  },
  education: { label: 'Education', description: 'Schools, TAFE, universities and childcare.' },
  'defence-foreign': {
    label: 'Defence and foreign affairs',
    description: 'The defence force, alliances and relations with other countries.',
  },
};

/** Every stance cites the party's own policy page. */
const stated = (party: PartyId, summary: string): Stance => ({
  summary,
  source: PARTIES[party].policyPage,
});

/**
 * Each stance is the party's own stated position at the May 2025 federal election,
 * in plain language and attributed to the party. Where a detail was uncertain,
 * the party's broad stated direction is given instead.
 */
export const stances: Record<PartyId, Record<IssueId, Stance>> = {
  greens: {
    'cost-of-living': stated(
      'greens',
      'The party said it would freeze rents for two years, make dental care free under Medicare, and break up the dominant supermarket chains to lower grocery prices. It said these measures would be paid for mainly by higher taxes on large corporations and billionaires.',
    ),
    housing: stated(
      'greens',
      'The party said it would freeze rents and then cap increases, set up a public developer to build homes for rent and sale, and phase out negative gearing and the capital gains tax discount for property investors.',
    ),
    'climate-energy': stated(
      'greens',
      "The party said it would stop new coal and gas projects, end public subsidies for fossil fuels and speed up the move to renewable energy. It opposes nuclear power and wants stronger emissions targets than the government's.",
    ),
    health: stated(
      'greens',
      'The party said it would bring dental and mental health care into Medicare and increase funding so that every GP visit can be bulk billed, meaning patients pay nothing out of pocket.',
    ),
    'economy-tax': stated(
      'greens',
      "The party said it would introduce new taxes on billionaires and on large corporations' excess profits, and end fossil fuel subsidies. It said the revenue would pay for expanded public services such as dental care, housing and education.",
    ),
    immigration: stated(
      'greens',
      "The party said it would end offshore processing and detention of people seeking asylum and increase Australia's humanitarian intake. It argues that housing pressures should be addressed through housing policy rather than by cutting migration.",
    ),
    education: stated(
      'greens',
      'The party said it would make public university and TAFE free, wipe existing student debt, and fully fund public schools to the agreed national funding standard, known as the Schooling Resource Standard.',
    ),
    'defence-foreign': stated(
      'greens',
      'The party opposes the AUKUS submarine agreement and says Australia should pursue a more independent foreign policy, with a greater focus on diplomacy, overseas aid and peacekeeping.',
    ),
  },
  labor: {
    'cost-of-living': stated(
      'labor',
      'The party said it would extend energy bill rebates to the end of 2025, cut the lowest income tax rate in two steps, and lower the maximum price of medicines on the Pharmaceutical Benefits Scheme to $25 a script.',
    ),
    housing: stated(
      'labor',
      'The party said it would let all first home buyers purchase with a 5% deposit through an expanded government guarantee and build 100,000 homes for first home buyers. It also announced a two-year ban on foreign investors buying established homes.',
    ),
    'climate-energy': stated(
      'labor',
      'The party said it would keep its targets of a 43% emissions cut by 2030 and net zero by 2050, aim for 82% renewable electricity by 2030, and subsidise home batteries. It opposes building nuclear power plants.',
    ),
    health: stated(
      'labor',
      'The party said it would spend $8.5 billion to expand bulk billing incentives so that most GP visits have no out-of-pocket cost, open more Medicare Urgent Care Clinics, and cap the price of PBS medicines at $25.',
    ),
    'economy-tax': stated(
      'labor',
      'The party said it would cut the lowest income tax rate from 16% to 14% by July 2027 and introduce a $1,000 instant tax deduction for work-related expenses.',
    ),
    immigration: stated(
      'labor',
      'The party said it would continue reducing net overseas migration from its post-pandemic peak, including by limiting new international student enrolments, while keeping a skilled migration program focused on areas with worker shortages.',
    ),
    education: stated(
      'labor',
      'The party said it would make Free TAFE permanent, cut student debts by 20%, and increase funding for public schools through agreements with the states. It also guaranteed families at least three days a week of subsidised childcare.',
    ),
    'defence-foreign': stated(
      'labor',
      'The party supports the AUKUS submarine agreement and said it would lift defence spending to about 2.3% of GDP by the mid-2030s. It says it seeks a stable relationship with China and closer ties with Pacific neighbours.',
    ),
  },
  liberal: {
    'cost-of-living': stated(
      'liberal',
      'The party said, with the Nationals, that it would halve fuel excise for 12 months, give low and middle income earners a one-off tax offset of up to $1,200, and reserve more gas for the domestic market to lower energy prices.',
    ),
    housing: stated(
      'liberal',
      'The party said it would let first home buyers of new homes deduct mortgage interest for five years, let people use up to $50,000 of their superannuation for a deposit, and ban foreign investors from buying existing homes for two years.',
    ),
    'climate-energy': stated(
      'liberal',
      'The party said it would lift the federal ban on nuclear energy and build government-owned nuclear power plants at seven sites from the mid-2030s, with more gas in the meantime. It said it remained committed to net zero by 2050 but did not commit to a 2030 target.',
    ),
    health: stated(
      'liberal',
      "The party said it would match the government's $8.5 billion commitment to expand Medicare bulk billing and its $25 cap on PBS medicine prices, and announced additional funding for mental health services, including for young people.",
    ),
    'economy-tax': stated(
      'liberal',
      "The party said it would reduce government spending, including by reducing the size of the Commonwealth public service over time. It said it would not proceed with the government's further income tax cuts and offered its temporary tax offset instead.",
    ),
    immigration: stated(
      'liberal',
      'The party said it would cut the permanent migration program from 185,000 to 140,000 places for two years, reduce net overseas migration, and tighten caps on international student numbers.',
    ),
    education: stated(
      'liberal',
      'The party said it would put a stronger focus on literacy, numeracy and teacher quality in schools, and limit international student numbers at universities, which it linked to easing pressure on housing.',
    ),
    'defence-foreign': stated(
      'liberal',
      'The party supports the AUKUS submarine agreement and said it would raise defence spending to 2.5% of GDP within five years and to 3% within a decade.',
    ),
  },
  nationals: {
    'cost-of-living': stated(
      'nationals',
      "The party backed the Coalition's plan to halve fuel excise for 12 months and its one-off tax offset. It says high fuel, power and transport costs fall hardest on people in regional and rural areas.",
    ),
    housing: stated(
      'nationals',
      "The party backed the Coalition's housing plan, including mortgage interest deductions for first home buyers of new homes. It says regional areas need more investment in water, roads and other infrastructure so that new homes can be built.",
    ),
    'climate-energy': stated(
      'nationals',
      "The party backed the Coalition's plan to build nuclear power plants and increase gas supply. It has raised concerns about the effect of large wind, solar and transmission projects on farmland and regional communities.",
    ),
    health: stated(
      'nationals',
      "The party backed the Coalition's Medicare commitments and says it prioritises access to doctors, hospitals and specialist care in rural and regional areas, where it says services are harder to reach.",
    ),
    'economy-tax': stated(
      'nationals',
      "The party says its economic focus is on agriculture, resources, small business and regional infrastructure. It backed the Coalition's plans to reduce government spending and to cut fuel excise for 12 months.",
    ),
    immigration: stated(
      'nationals',
      "The party backed the Coalition's plan to reduce migration, while supporting dedicated visa pathways for workers in agriculture and other regional industries that face labour shortages.",
    ),
    education: stated(
      'nationals',
      'The party says it prioritises access to schools, TAFE and university for students in regional and remote areas, including support for students who must move away from home to study.',
    ),
    'defence-foreign': stated(
      'nationals',
      "The party backed the Coalition's defence policy, including support for the AUKUS submarine agreement and higher defence spending. It says export markets and trade relationships are important to regional economies.",
    ),
  },
  'one-nation': {
    'cost-of-living': stated(
      'one-nation',
      'The party says lower energy prices, lower immigration and less government spending would ease cost-of-living pressures. It called for cuts to fuel excise and for Australia to leave the Paris climate agreement to reduce power prices.',
    ),
    housing: stated(
      'one-nation',
      'The party says high immigration is the main cause of rising housing costs. It said it would sharply reduce migration and ban foreign ownership of residential property to make homes more affordable.',
    ),
    'climate-energy': stated(
      'one-nation',
      'The party opposes net zero emissions targets and said it would withdraw Australia from the Paris Agreement. It supports continued use of coal and gas and lifting the federal ban on nuclear power.',
    ),
    health: stated(
      'one-nation',
      "The party called for a royal commission into the government's response to COVID-19 and says it would improve access to hospitals and doctors in regional areas.",
    ),
    'economy-tax': stated(
      'one-nation',
      'The party says it favours lower taxes and smaller government, and opposes foreign ownership of Australian farmland, water and other strategic assets. It wants government spending reduced.',
    ),
    immigration: stated(
      'one-nation',
      "The party said it would sharply cut immigration under a policy it calls 'net zero migration', where the number of people arriving would roughly match the number leaving, and tighten rules on international students.",
    ),
    education: stated(
      'one-nation',
      'The party says schools should focus on core subjects such as literacy and numeracy, and it opposes what it describes as ideological content in the curriculum.',
    ),
    'defence-foreign': stated(
      'one-nation',
      'The party says Australia should strengthen its own defence capability and put national sovereignty first, including limits on foreign ownership of strategic assets and caution about international agreements.',
    ),
  },
};

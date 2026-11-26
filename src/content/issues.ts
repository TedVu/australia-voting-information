export type IssueId =
  | 'cost-of-living'
  | 'housing'
  | 'climate-energy'
  | 'health'
  | 'economy-tax'
  | 'immigration'
  | 'education'
  | 'defence-foreign';

export const ISSUE_ORDER = [
  'cost-of-living',
  'housing',
  'climate-energy',
  'health',
  'economy-tax',
  'immigration',
  'education',
  'defence-foreign',
] as const satisfies readonly IssueId[];

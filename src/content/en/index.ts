import type { Content } from '../types';
import { federalProcess, jurisdictions } from './dates';
import { formality } from './formality';
import { issues, stances } from './issues';
import { independents, parties } from './parties';
import { sourceLabels } from './sources';
import { systemTopics } from './system';
import { ui } from './ui';
import { voting } from './voting';

export const en: Content = {
  locale: 'en-AU',
  languageName: 'English',
  ui,
  formality,
  sourceLabels,
  system: { topics: systemTopics },
  parties,
  independents,
  issues,
  stances,
  jurisdictions,
  federalProcess,
  voting,
};

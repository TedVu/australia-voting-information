import { ABOVE_REQUIRED, BELOW_MINIMUM, BELOW_REQUIRED } from '../../ballot/formality';
import type { FormalityMessages } from '../types';

const aboveIgnored = ' Your numbers above the line are not counted, because a formal vote below the line takes precedence.';
const belowIgnored = ' Your numbers below the line are not counted, because they are not a formal vote, so your vote above the line is used.';

export const formality: FormalityMessages = {
  'house-empty': () => 'The ballot is blank. Write 1 next to your first choice, then keep numbering.',
  'house-complete': ({ boxes }) =>
    `Every box is numbered from 1 to ${boxes} with no repeats or gaps. This vote counts.`,
  'house-one-blank': ({ boxes }) =>
    `One box is blank, but the others run from 1 to ${boxes - 1}. This vote still counts, and the blank box is treated as your last preference. The instructions ask you to number every box.`,
  'house-out-of-range': ({ boxes }) => `Use only whole numbers from 1 to ${boxes}.`,
  'house-duplicate': ({ number }) =>
    `The number ${number} is used more than once. Each number can be used only once, so this vote would not count.`,
  'house-too-many-blanks': ({ blanks }) =>
    `${blanks} boxes are blank. Number every box, or this vote would not count.`,
  'house-missing': ({ number }) =>
    `The number ${number} is missing. Numbers must run in order without gaps, so this vote would not count.`,

  'senate-empty': () =>
    `The ballot is blank. Number at least ${ABOVE_REQUIRED} boxes above the line, or at least ${BELOW_REQUIRED} below it.`,
  'senate-above-complete': ({ counted, otherLineIgnored }) =>
    `You numbered ${counted} boxes above the line in order. This vote counts.` +
    (otherLineIgnored ? belowIgnored : ''),
  'senate-above-partial': ({ counted, otherLineIgnored }) =>
    (counted === 1
      ? 'Only your first preference above the line is clear.'
      : `Your preferences above the line count from 1 to ${counted}.`) +
    ` This vote still counts, but the instructions ask for at least 1 to ${ABOVE_REQUIRED}, and any numbers after a gap or repeat are not counted.` +
    (otherLineIgnored ? belowIgnored : ''),
  'senate-above-no-first': () =>
    'There is no single, clear 1 above the line. Start with 1 for your first choice, then keep numbering.',
  'senate-below-complete': ({ counted, otherLineIgnored }) =>
    `You numbered ${counted} candidates below the line in order. This vote counts.` +
    (otherLineIgnored ? aboveIgnored : ''),
  'senate-below-partial': ({ counted, otherLineIgnored }) =>
    `Your preferences below the line count from 1 to ${counted}.` +
    (counted < BELOW_REQUIRED
      ? ` This vote still counts because it has at least 1 to ${BELOW_MINIMUM}, but the instructions ask for at least 1 to ${BELOW_REQUIRED}.`
      : ' This vote counts, but numbers after a gap or repeat are not counted.') +
    (otherLineIgnored ? aboveIgnored : ''),
  'senate-below-too-few': ({ counted, otherLineIgnored }) =>
    (counted === 0
      ? 'Below the line there is no single, clear 1.'
      : `Below the line only 1 to ${counted} are in an unbroken sequence.`) +
    ` A vote below the line needs at least 1 to ${BELOW_MINIMUM} to count.` +
    (otherLineIgnored ? ' Your numbers above the line do not form a formal vote either.' : ''),
};

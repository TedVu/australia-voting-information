/**
 * Formality rules for federal ballot papers, following the AEC's
 * Ballot paper formality guidelines. Each box holds a number or null (blank).
 * Results carry a finding code, not prose, so every locale can word it.
 */

export type FormalityStatus = 'meets-instructions' | 'formal-by-savings' | 'informal';

export type Marks = readonly (number | null)[];

export type HouseFinding =
  | { code: 'house-empty' }
  | { code: 'house-complete'; boxes: number }
  | { code: 'house-one-blank'; boxes: number }
  | { code: 'house-out-of-range'; boxes: number }
  | { code: 'house-duplicate'; number: number }
  | { code: 'house-too-many-blanks'; blanks: number }
  | { code: 'house-missing'; number: number };

/** `otherLineIgnored` is true when the other side of the line also has marks that do not count. */
export type SenateFinding =
  | { code: 'senate-empty' }
  | { code: 'senate-above-complete'; counted: number; otherLineIgnored: boolean }
  | { code: 'senate-above-partial'; counted: number; otherLineIgnored: boolean }
  | { code: 'senate-above-no-first'; otherLineIgnored: boolean }
  | { code: 'senate-below-complete'; counted: number; otherLineIgnored: boolean }
  | { code: 'senate-below-partial'; counted: number; otherLineIgnored: boolean }
  | { code: 'senate-below-too-few'; counted: number; otherLineIgnored: boolean };

export type FormalityFinding = HouseFinding | SenateFinding;

export type FormalityResult<F extends FormalityFinding> = { status: FormalityStatus; finding: F };

/** Above the line, the instructions ask for at least 1 to 6. */
export const ABOVE_REQUIRED = 6;
/** Below the line, the instructions ask for at least 1 to 12. */
export const BELOW_REQUIRED = 12;
/** Below the line, at least 1 to 6 in sequence still counts. */
export const BELOW_MINIMUM = 6;

const isFilled = (mark: number | null): mark is number => mark !== null;

/** The largest k such that each of 1..k appears exactly once. */
function unbrokenSequence(marks: Marks): number {
  const counts = new Map<number, number>();
  for (const mark of marks.filter(isFilled)) counts.set(mark, (counts.get(mark) ?? 0) + 1);
  let k = 0;
  while (counts.get(k + 1) === 1) k += 1;
  return k;
}

/** True when the filled marks are exactly 1..k with nothing else. */
function isCleanSequence(marks: Marks, k: number): boolean {
  return marks.filter(isFilled).length === k;
}

export function checkHouse(marks: Marks): FormalityResult<HouseFinding> {
  const boxes = marks.length;
  const filled = marks.filter(isFilled);
  const informal = (finding: HouseFinding) => ({ status: 'informal' as const, finding });

  if (filled.length === 0) return informal({ code: 'house-empty' });
  if (filled.some((m) => !Number.isInteger(m) || m < 1 || m > boxes)) {
    return informal({ code: 'house-out-of-range', boxes });
  }

  const seen = new Set<number>();
  for (const mark of filled) {
    if (seen.has(mark)) return informal({ code: 'house-duplicate', number: mark });
    seen.add(mark);
  }

  const blanks = boxes - filled.length;
  if (blanks > 1) return informal({ code: 'house-too-many-blanks', blanks });

  const highestExpected = boxes - blanks;
  for (let n = 1; n <= highestExpected; n += 1) {
    if (!seen.has(n)) return informal({ code: 'house-missing', number: n });
  }

  return blanks === 0
    ? { status: 'meets-instructions', finding: { code: 'house-complete', boxes } }
    : { status: 'formal-by-savings', finding: { code: 'house-one-blank', boxes } };
}

export function checkSenate(above: Marks, below: Marks): FormalityResult<SenateFinding> {
  const aboveMarked = above.some(isFilled);
  const belowMarked = below.some(isFilled);
  if (!aboveMarked && !belowMarked) return { status: 'informal', finding: { code: 'senate-empty' } };

  const belowK = unbrokenSequence(below);
  const belowRequired = Math.min(BELOW_REQUIRED, below.length);
  const belowMinimum = Math.min(BELOW_MINIMUM, below.length);
  const aboveK = unbrokenSequence(above);
  const aboveRequired = Math.min(ABOVE_REQUIRED, above.length);

  // A formal vote below the line takes precedence over anything above it.
  if (belowMarked && belowK >= belowMinimum) {
    const otherLineIgnored = aboveMarked;
    return belowK >= belowRequired && isCleanSequence(below, belowK)
      ? { status: 'meets-instructions', finding: { code: 'senate-below-complete', counted: belowK, otherLineIgnored } }
      : { status: 'formal-by-savings', finding: { code: 'senate-below-partial', counted: belowK, otherLineIgnored } };
  }

  if (aboveMarked && aboveK >= 1) {
    const otherLineIgnored = belowMarked;
    return aboveK >= aboveRequired && isCleanSequence(above, aboveK)
      ? { status: 'meets-instructions', finding: { code: 'senate-above-complete', counted: aboveK, otherLineIgnored } }
      : { status: 'formal-by-savings', finding: { code: 'senate-above-partial', counted: aboveK, otherLineIgnored } };
  }

  return belowMarked
    ? { status: 'informal', finding: { code: 'senate-below-too-few', counted: belowK, otherLineIgnored: aboveMarked } }
    : { status: 'informal', finding: { code: 'senate-above-no-first', otherLineIgnored: false } };
}

import { describe, expect, it } from 'vitest';
import { checkHouse, checkSenate } from './formality';

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const blanks = (n: number) => Array<null>(n).fill(null);

describe('checkHouse', () => {
  it('meets instructions when every box is numbered 1 to n in any order', () => {
    expect(checkHouse([3, 1, 5, 2, 4])).toEqual({
      status: 'meets-instructions',
      finding: { code: 'house-complete', boxes: 5 },
    });
  });

  it('is formal by savings when exactly one box is blank and the rest run 1 to n-1', () => {
    expect(checkHouse([2, null, 1, 4, 3])).toEqual({
      status: 'formal-by-savings',
      finding: { code: 'house-one-blank', boxes: 5 },
    });
  });

  it('is formal by savings for a two-candidate ballot with only a 1', () => {
    expect(checkHouse([null, 1]).status).toBe('formal-by-savings');
  });

  it('is informal when blank', () => {
    expect(checkHouse(blanks(5))).toEqual({ status: 'informal', finding: { code: 'house-empty' } });
  });

  it('is informal when a number is repeated', () => {
    expect(checkHouse([1, 2, 2, 4, 5])).toEqual({
      status: 'informal',
      finding: { code: 'house-duplicate', number: 2 },
    });
  });

  it('is informal when the first preference is repeated', () => {
    expect(checkHouse([1, 1, 2, 3, 4]).finding).toEqual({ code: 'house-duplicate', number: 1 });
  });

  it('is informal when a number in the sequence is skipped', () => {
    expect(checkHouse([1, 2, 4, 5, null])).toEqual({
      status: 'informal',
      finding: { code: 'house-missing', number: 3 },
    });
  });

  it('is informal when there is no first preference', () => {
    expect(checkHouse([2, 3, 4, 5, null]).finding).toEqual({ code: 'house-missing', number: 1 });
  });

  it('is informal when one box is blank but the numbers use the last preference', () => {
    // The blank box must be the last preference, so 1, 2, 3, 5 with a blank is a gap at 4.
    expect(checkHouse([1, 2, 3, 5, null]).finding).toEqual({ code: 'house-missing', number: 4 });
  });

  it('is informal when two or more boxes are blank', () => {
    expect(checkHouse([1, 2, 3, null, null])).toEqual({
      status: 'informal',
      finding: { code: 'house-too-many-blanks', blanks: 2 },
    });
  });

  it.each([[[0, 1, 2, 3, 4]], [[1, 2, 3, 4, 6]], [[1, 2, 3, 4, 2.5]], [[-1, 1, 2, 3, 4]]])(
    'is informal for numbers outside 1 to n: %j',
    (marks) => {
      expect(checkHouse(marks)).toEqual({ status: 'informal', finding: { code: 'house-out-of-range', boxes: 5 } });
    },
  );
});

describe('checkSenate above the line', () => {
  const below = blanks(14);

  it('meets instructions when at least 1 to 6 are numbered in order', () => {
    expect(checkSenate([1, 2, 3, 4, 5, 6, null], below)).toEqual({
      status: 'meets-instructions',
      finding: { code: 'senate-above-complete', counted: 6, otherLineIgnored: false },
    });
  });

  it('meets instructions when every group is numbered', () => {
    expect(checkSenate([7, 6, 5, 4, 3, 2, 1], below).finding).toMatchObject({
      code: 'senate-above-complete',
      counted: 7,
    });
  });

  it('is formal by savings with a lone 1', () => {
    expect(checkSenate([null, null, 1, null, null, null, null], below)).toEqual({
      status: 'formal-by-savings',
      finding: { code: 'senate-above-partial', counted: 1, otherLineIgnored: false },
    });
  });

  it('is formal by savings with fewer than six in sequence', () => {
    expect(checkSenate([1, 2, 3, null, null, null, null], below)).toMatchObject({
      status: 'formal-by-savings',
      finding: { code: 'senate-above-partial', counted: 3 },
    });
  });

  it('counts only up to a repeated number', () => {
    expect(checkSenate([1, 2, 3, 3, 4, 5, 6], below)).toMatchObject({
      status: 'formal-by-savings',
      finding: { code: 'senate-above-partial', counted: 2 },
    });
  });

  it('counts only up to a gap', () => {
    expect(checkSenate([1, 2, 3, 4, 5, 7, 8], below)).toMatchObject({
      status: 'formal-by-savings',
      finding: { code: 'senate-above-partial', counted: 5 },
    });
  });

  it('is informal without a single first preference', () => {
    expect(checkSenate([2, 3, 4, 5, 6, 7, null], below)).toEqual({
      status: 'informal',
      finding: { code: 'senate-above-no-first', otherLineIgnored: false },
    });
    expect(checkSenate([1, 1, 2, 3, 4, 5, 6], below).status).toBe('informal');
  });
});

describe('checkSenate below the line', () => {
  const above = blanks(7);

  it('meets instructions with at least 1 to 12 in order', () => {
    expect(checkSenate(above, [...range(1, 12), null, null])).toEqual({
      status: 'meets-instructions',
      finding: { code: 'senate-below-complete', counted: 12, otherLineIgnored: false },
    });
  });

  it('meets instructions when every candidate is numbered', () => {
    expect(checkSenate(above, range(1, 14).reverse()).finding).toMatchObject({ counted: 14 });
  });

  it('is formal by savings with 1 to 6 in sequence', () => {
    expect(checkSenate(above, [...range(1, 6), ...blanks(8)])).toEqual({
      status: 'formal-by-savings',
      finding: { code: 'senate-below-partial', counted: 6, otherLineIgnored: false },
    });
  });

  it('is formal by savings when the seventh preference is repeated', () => {
    expect(checkSenate(above, [...range(1, 7), 7, ...range(9, 14)])).toMatchObject({
      status: 'formal-by-savings',
      finding: { code: 'senate-below-partial', counted: 6 },
    });
  });

  it('is formal by savings, not meeting instructions, when 1 to 12 is followed by a gap', () => {
    expect(checkSenate(above, [...range(1, 12), 14, null]).status).toBe('formal-by-savings');
  });

  it('is informal with fewer than six in sequence', () => {
    expect(checkSenate(above, [...range(1, 5), ...blanks(9)])).toEqual({
      status: 'informal',
      finding: { code: 'senate-below-too-few', counted: 5, otherLineIgnored: false },
    });
  });

  it('is informal when a repeat falls within the first six', () => {
    expect(checkSenate(above, [1, 2, 3, 3, 4, 5, 6, 7, ...blanks(6)])).toMatchObject({
      status: 'informal',
      finding: { code: 'senate-below-too-few', counted: 2 },
    });
  });
});

describe('checkSenate marked on both sides', () => {
  it('uses a formal vote below the line and ignores the numbers above it', () => {
    expect(checkSenate(range(1, 7), [...range(1, 12), null, null])).toEqual({
      status: 'meets-instructions',
      finding: { code: 'senate-below-complete', counted: 12, otherLineIgnored: true },
    });
  });

  it('uses a formal vote above the line when the numbers below it are informal', () => {
    expect(checkSenate([...range(1, 6), null], [1, 2, 3, ...blanks(11)])).toEqual({
      status: 'meets-instructions',
      finding: { code: 'senate-above-complete', counted: 6, otherLineIgnored: true },
    });
  });

  it('is informal when neither side is formal', () => {
    expect(checkSenate([2, ...blanks(6)], [1, 2, ...blanks(12)])).toEqual({
      status: 'informal',
      finding: { code: 'senate-below-too-few', counted: 2, otherLineIgnored: true },
    });
  });

  it('is informal when completely blank', () => {
    expect(checkSenate(blanks(7), blanks(14))).toEqual({ status: 'informal', finding: { code: 'senate-empty' } });
  });
});

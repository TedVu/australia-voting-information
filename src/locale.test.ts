import { describe, expect, it } from 'vitest';
import { pickLocale } from './locale';

describe('pickLocale', () => {
  it('defaults to English', () => {
    expect(pickLocale({ param: null, saved: null, browser: 'en-AU' })).toBe('en');
    expect(pickLocale({ param: null, saved: null, browser: 'fr-FR' })).toBe('en');
  });

  it('ignores unknown parameter and saved values', () => {
    expect(pickLocale({ param: 'xx', saved: 'toString', browser: 'en-AU' })).toBe('en');
  });
});

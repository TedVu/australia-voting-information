import { describe, expect, it } from 'vitest';
import { locales, resolveSource } from './content';
import { pickLocale } from './locale';

describe('pickLocale', () => {
  it('defaults to English', () => {
    expect(pickLocale({ param: null, saved: null, browser: 'en-AU' })).toBe('en');
    expect(pickLocale({ param: null, saved: null, browser: 'fr-FR' })).toBe('en');
  });

  it('follows a Vietnamese browser language', () => {
    expect(pickLocale({ param: null, saved: null, browser: 'vi' })).toBe('vi');
    expect(pickLocale({ param: null, saved: null, browser: 'vi-VN' })).toBe('vi');
  });

  it('prefers a saved choice over the browser language', () => {
    expect(pickLocale({ param: null, saved: 'en', browser: 'vi-VN' })).toBe('en');
    expect(pickLocale({ param: null, saved: 'vi', browser: 'en-AU' })).toBe('vi');
  });

  it('prefers the ?lang= parameter over a saved choice', () => {
    expect(pickLocale({ param: 'vi', saved: 'en', browser: 'en-AU' })).toBe('vi');
    expect(pickLocale({ param: 'en', saved: 'vi', browser: 'vi-VN' })).toBe('en');
  });

  it('ignores unknown parameter and saved values', () => {
    expect(pickLocale({ param: 'xx', saved: 'toString', browser: 'en-AU' })).toBe('en');
  });
});

describe('resolveSource', () => {
  it('links a locale to the translated page where one exists', () => {
    expect(resolveSource(locales.vi, 'aecHome').url).toBe(
      'https://www.aec.gov.au/about_aec/translated_information/vietnamese.htm',
    );
    expect(resolveSource(locales.en, 'aecHome').url).toBe('https://www.aec.gov.au/');
  });

  it('falls back to the shared page where no translation exists', () => {
    expect(resolveSource(locales.vi, 'aecEnrol').url).toBe(resolveSource(locales.en, 'aecEnrol').url);
  });
});

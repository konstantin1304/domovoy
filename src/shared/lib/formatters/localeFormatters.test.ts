import { describe, expect, it } from 'vitest';

import {
  formatLocalizedCurrency,
  formatLocalizedDate,
  formatLocalizedNumber,
} from '@/shared/lib/formatters/localeFormatters';

describe('locale formatters', () => {
  it('formats dates and numbers for the selected locale', () => {
    expect(
      formatLocalizedDate(new Date('2026-06-15T00:00:00Z'), 'en', {
        dateStyle: 'short',
        timeZone: 'UTC',
      }),
    ).toBe('6/15/26');
    expect(formatLocalizedNumber(1234.5, 'ru')).toContain('1');
    expect(formatLocalizedNumber(1234.5, 'uk')).not.toBe(formatLocalizedNumber(1234.5, 'en'));
  });

  it('keeps currency identity independent of the selected interface language', () => {
    const russianCurrency = formatLocalizedCurrency(1250, 'EUR', 'ru');
    const englishCurrency = formatLocalizedCurrency(1250, 'EUR', 'en');

    expect(russianCurrency).toContain('€');
    expect(englishCurrency).toContain('€');
  });
});

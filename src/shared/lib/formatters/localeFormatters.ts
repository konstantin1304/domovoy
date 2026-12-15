import { getLanguageLocale, type SupportedLanguage } from '@/shared/config/i18n/languages';

export function formatLocalizedDate(
  value: Date | number,
  language: SupportedLanguage,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
): string {
  return new Intl.DateTimeFormat(getLanguageLocale(language), options).format(value);
}

export function formatLocalizedNumber(
  value: number,
  language: SupportedLanguage,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(getLanguageLocale(language), options).format(value);
}

export function formatLocalizedCurrency(
  value: number,
  currency: string,
  language: SupportedLanguage,
  options: Omit<Intl.NumberFormatOptions, 'style' | 'currency'> = {},
): string {
  return new Intl.NumberFormat(getLanguageLocale(language), {
    ...options,
    style: 'currency',
    currency,
  }).format(value);
}

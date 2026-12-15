export const supportedLanguages = ['ru', 'uk', 'en'] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultLanguage: SupportedLanguage = 'ru';

const languageLocales: Record<SupportedLanguage, string> = {
  ru: 'ru-RU',
  uk: 'uk-UA',
  en: 'en-US',
};

export function getLanguageLocale(language: SupportedLanguage): string {
  return languageLocales[language];
}

export function normalizeLanguage(language?: string): SupportedLanguage {
  const baseLanguage = language?.toLowerCase().split('-')[0];

  return (
    supportedLanguages.find((supportedLanguage) => supportedLanguage === baseLanguage) ??
    defaultLanguage
  );
}

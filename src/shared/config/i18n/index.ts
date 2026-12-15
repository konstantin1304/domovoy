import { createInstance, type i18n as I18nInstance, type InitOptions } from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import {
  defaultLanguage,
  getLanguageLocale,
  normalizeLanguage,
  supportedLanguages,
} from '@/shared/config/i18n/languages';
import { resources, translationNamespaces } from '@/shared/config/i18n/resources';

type I18nInstanceOptions = {
  storage?: Storage;
  document?: Document;
  initialLanguage?: string;
};

function updateDocumentLanguage(instance: I18nInstance, documentRef?: Document): void {
  if (!documentRef) return;

  const language = normalizeLanguage(instance.resolvedLanguage ?? instance.language);
  documentRef.documentElement.lang = language;
  documentRef.title = instance.t('document.title', { lng: language, ns: 'common' });
  documentRef
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', instance.t('document.description', { lng: language, ns: 'common' }));
}

export function createAppI18n(options: I18nInstanceOptions = {}) {
  const instance = createInstance();
  const detector = new LanguageDetector();
  const storage =
    options.storage ?? (typeof window === 'undefined' ? undefined : window.localStorage);
  const detectorOptions: NonNullable<InitOptions['detection']> = {
    order: ['localStorage'],
    lookupLocalStorage: 'domovoy-language',
    caches: ['localStorage'],
  };

  if (storage) {
    detector.addDetector({
      name: 'localStorage',
      lookup() {
        return storage.getItem('domovoy-language') ?? undefined;
      },
      cacheUserLanguage(language) {
        storage.setItem('domovoy-language', language);
      },
    });
  }

  instance.use(initReactI18next);
  if (storage) instance.use(detector);

  const ready = instance.init({
    resources,
    lng: options.initialLanguage ? normalizeLanguage(options.initialLanguage) : undefined,
    fallbackLng: defaultLanguage,
    supportedLngs: [...supportedLanguages],
    ns: translationNamespaces,
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    detection: detectorOptions,
  });

  if (options.document) {
    void ready.then(() => updateDocumentLanguage(instance, options.document));
    instance.on('languageChanged', () => updateDocumentLanguage(instance, options.document));
  }

  return { instance, ready };
}

const browserI18n = createAppI18n({
  document: typeof document === 'undefined' ? undefined : document,
});
export const i18n = browserI18n.instance;
export const i18nReady = browserI18n.ready;
export { getLanguageLocale, normalizeLanguage, supportedLanguages };

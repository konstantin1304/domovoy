import { describe, expect, it } from 'vitest';

import { createAppI18n } from '@/shared/config/i18n';
import { resources } from '@/shared/config/i18n/resources';

function keyStructure(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(keyStructure);
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, keyStructure(child)]),
    );
  }
  return typeof value;
}

describe('application i18n', () => {
  it('uses Russian by default and ignores browser language on first visit', async () => {
    const storage = window.localStorage;
    storage.clear();
    const { instance, ready } = createAppI18n({ storage });
    await ready;

    expect(instance.resolvedLanguage).toBe('ru');
  });

  it('persists language selection and restores it after a new instance is created', async () => {
    const storage = window.localStorage;
    storage.clear();
    const first = createAppI18n({ storage });
    await first.ready;
    await first.instance.changeLanguage('uk');

    const second = createAppI18n({ storage });
    await second.ready;
    expect(second.instance.resolvedLanguage).toBe('uk');
  });

  it('falls back to Russian for an unsupported saved language', async () => {
    const storage = window.localStorage;
    storage.setItem('domovoy-language', 'fr');
    const { instance, ready } = createAppI18n({ storage });
    await ready;

    expect(instance.resolvedLanguage).toBe('ru');
  });

  it('updates the document language when the selected language changes', async () => {
    const { instance, ready } = createAppI18n({ storage: window.localStorage, document });
    await ready;
    await instance.changeLanguage('en');

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('residential community management');
  });

  it('keeps the same semantic key structure for every supported language', () => {
    expect(keyStructure(resources.uk)).toEqual(keyStructure(resources.ru));
    expect(keyStructure(resources.en)).toEqual(keyStructure(resources.ru));
  });

  it('provides localized text for each current page in all supported languages', async () => {
    const { instance, ready } = createAppI18n({ storage: window.localStorage });
    await ready;

    const pageKeys = [
      ['auth', 'login.title'],
      ['dashboard', 'title'],
      ['properties', 'description'],
      ['residents', 'description'],
      ['meterReadings', 'description'],
      ['payments', 'description'],
      ['settings', 'description'],
    ] as const;

    for (const language of ['ru', 'uk', 'en'] as const) {
      await instance.changeLanguage(language);
      for (const [namespace, key] of pageKeys) {
        expect(instance.t(key, { lng: language, ns: namespace })).not.toBe(key);
      }
    }
  });
});

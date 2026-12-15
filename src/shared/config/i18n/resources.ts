import authEn from '@/shared/config/i18n/locales/en/auth.json';
import commonEn from '@/shared/config/i18n/locales/en/common.json';
import dashboardEn from '@/shared/config/i18n/locales/en/dashboard.json';
import meterReadingsEn from '@/shared/config/i18n/locales/en/meterReadings.json';
import navigationEn from '@/shared/config/i18n/locales/en/navigation.json';
import paymentsEn from '@/shared/config/i18n/locales/en/payments.json';
import propertiesEn from '@/shared/config/i18n/locales/en/properties.json';
import residentsEn from '@/shared/config/i18n/locales/en/residents.json';
import settingsEn from '@/shared/config/i18n/locales/en/settings.json';
import authRu from '@/shared/config/i18n/locales/ru/auth.json';
import commonRu from '@/shared/config/i18n/locales/ru/common.json';
import dashboardRu from '@/shared/config/i18n/locales/ru/dashboard.json';
import meterReadingsRu from '@/shared/config/i18n/locales/ru/meterReadings.json';
import navigationRu from '@/shared/config/i18n/locales/ru/navigation.json';
import paymentsRu from '@/shared/config/i18n/locales/ru/payments.json';
import propertiesRu from '@/shared/config/i18n/locales/ru/properties.json';
import residentsRu from '@/shared/config/i18n/locales/ru/residents.json';
import settingsRu from '@/shared/config/i18n/locales/ru/settings.json';
import authUk from '@/shared/config/i18n/locales/uk/auth.json';
import commonUk from '@/shared/config/i18n/locales/uk/common.json';
import dashboardUk from '@/shared/config/i18n/locales/uk/dashboard.json';
import meterReadingsUk from '@/shared/config/i18n/locales/uk/meterReadings.json';
import navigationUk from '@/shared/config/i18n/locales/uk/navigation.json';
import paymentsUk from '@/shared/config/i18n/locales/uk/payments.json';
import propertiesUk from '@/shared/config/i18n/locales/uk/properties.json';
import residentsUk from '@/shared/config/i18n/locales/uk/residents.json';
import settingsUk from '@/shared/config/i18n/locales/uk/settings.json';

const russianResources = {
  auth: authRu,
  common: commonRu,
  dashboard: dashboardRu,
  meterReadings: meterReadingsRu,
  navigation: navigationRu,
  payments: paymentsRu,
  properties: propertiesRu,
  residents: residentsRu,
  settings: settingsRu,
};

export const resources = {
  ru: russianResources,
  uk: {
    auth: authUk,
    common: commonUk,
    dashboard: dashboardUk,
    meterReadings: meterReadingsUk,
    navigation: navigationUk,
    payments: paymentsUk,
    properties: propertiesUk,
    residents: residentsUk,
    settings: settingsUk,
  } satisfies typeof russianResources,
  en: {
    auth: authEn,
    common: commonEn,
    dashboard: dashboardEn,
    meterReadings: meterReadingsEn,
    navigation: navigationEn,
    payments: paymentsEn,
    properties: propertiesEn,
    residents: residentsEn,
    settings: settingsEn,
  } satisfies typeof russianResources,
} as const;

export const translationNamespaces = Object.keys(russianResources) as Array<
  keyof typeof russianResources
>;

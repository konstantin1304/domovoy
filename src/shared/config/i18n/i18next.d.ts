import 'i18next';

import type { resources } from '@/shared/config/i18n/resources';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: (typeof resources)['ru'];
    returnNull: false;
  }
}

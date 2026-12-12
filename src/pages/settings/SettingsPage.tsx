import SettingsRounded from '@mui/icons-material/SettingsRounded';
import { useTranslation } from 'react-i18next';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function SettingsPage() {
  const { t } = useTranslation(['settings', 'common']);
  return (
    <PlaceholderPage
      title={t('common:sections.settings')}
      description={t('settings:description')}
      readyTitle={t('settings:readyTitle')}
      icon={SettingsRounded}
      detail={t('settings:detail')}
    />
  );
}

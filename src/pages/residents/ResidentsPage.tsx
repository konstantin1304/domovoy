import Groups2Rounded from '@mui/icons-material/Groups2Rounded';
import { useTranslation } from 'react-i18next';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function ResidentsPage() {
  const { t } = useTranslation(['residents', 'common']);
  return (
    <PlaceholderPage
      title={t('common:sections.residents')}
      description={t('residents:description')}
      readyTitle={t('residents:readyTitle')}
      icon={Groups2Rounded}
      detail={t('residents:detail')}
    />
  );
}

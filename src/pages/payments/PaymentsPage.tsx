import PaymentsRounded from '@mui/icons-material/PaymentsRounded';
import { useTranslation } from 'react-i18next';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function PaymentsPage() {
  const { t } = useTranslation(['payments', 'common']);
  return (
    <PlaceholderPage
      title={t('common:sections.payments')}
      description={t('payments:description')}
      readyTitle={t('payments:readyTitle')}
      icon={PaymentsRounded}
      detail={t('payments:detail')}
    />
  );
}

import WaterDropRounded from '@mui/icons-material/WaterDropRounded';
import { useTranslation } from 'react-i18next';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function MeterReadingsPage() {
  const { t } = useTranslation(['meterReadings', 'common']);
  return (
    <PlaceholderPage
      title={t('common:sections.meterReadings')}
      description={t('meterReadings:description')}
      readyTitle={t('meterReadings:readyTitle')}
      icon={WaterDropRounded}
      detail={t('meterReadings:detail')}
    />
  );
}

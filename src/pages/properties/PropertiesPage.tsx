import ApartmentRounded from '@mui/icons-material/ApartmentRounded';
import { useTranslation } from 'react-i18next';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function PropertiesPage() {
  const { t } = useTranslation(['properties', 'common']);
  return (
    <PlaceholderPage
      title={t('common:sections.properties')}
      description={t('properties:description')}
      readyTitle={t('properties:readyTitle')}
      icon={ApartmentRounded}
      detail={t('properties:detail')}
    />
  );
}

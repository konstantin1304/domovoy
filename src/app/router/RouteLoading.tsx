import { Box, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function RouteLoading() {
  const { t } = useTranslation('common');
  return (
    <Box className="route-loading" role="status" aria-label={t('status.loadingPage')}>
      <CircularProgress size={28} />
    </Box>
  );
}

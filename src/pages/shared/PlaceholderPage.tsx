import type { SvgIconComponent } from '@mui/icons-material';
import { Box, Card } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { PageHeading } from '@/widgets/page-heading/PageHeading';

type PlaceholderPageProps = {
  title: string;
  description: string;
  readyTitle: string;
  detail: string;
  icon: SvgIconComponent;
};

export function PlaceholderPage({
  title,
  description,
  readyTitle,
  detail,
  icon: Icon,
}: PlaceholderPageProps) {
  const { t } = useTranslation('common');
  return (
    <>
      <PageHeading title={title} description={description} />
      <Card className="placeholder-card">
        <Box className="placeholder-card__icon">
          <Icon sx={{ fontSize: 22 }} />
        </Box>
        <h2>{readyTitle}</h2>
        <p>{detail}</p>
        <Box className="placeholder-card__note">
          <span className="status-dot" /> {t('status.waitingForBackend')}
        </Box>
      </Card>
    </>
  );
}

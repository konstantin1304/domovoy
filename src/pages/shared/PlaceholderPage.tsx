import type { SvgIconComponent } from '@mui/icons-material';
import { Box, Card } from '@mui/material';

import { PageHeading } from '@/widgets/page-heading/PageHeading';

type PlaceholderPageProps = {
  title: string;
  description: string;
  detail: string;
  icon: SvgIconComponent;
};

export function PlaceholderPage({ title, description, detail, icon: Icon }: PlaceholderPageProps) {
  return (
    <>
      <PageHeading title={title} description={description} />
      <Card className="placeholder-card">
        <Box className="placeholder-card__icon">
          <Icon sx={{ fontSize: 22 }} />
        </Box>
        <h2>Your {title.toLowerCase()} space is ready</h2>
        <p>{detail}</p>
        <Box className="placeholder-card__note">
          <span className="status-dot" /> Waiting for backend integration
        </Box>
      </Card>
    </>
  );
}

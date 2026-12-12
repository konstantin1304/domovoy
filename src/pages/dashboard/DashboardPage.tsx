import {
  ApartmentRounded,
  ArrowForwardRounded,
  Groups2Rounded,
  PaymentsRounded,
  WaterDropRounded,
  WavingHandRounded,
} from '@mui/icons-material';
import { Box, Button, Card, Chip } from '@mui/material';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

function EmptyPanel({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof ApartmentRounded;
  title: string;
  description: string;
}) {
  return (
    <Box className="empty-panel">
      <Box className="empty-panel__icon">
        <Icon sx={{ fontSize: 22 }} />
      </Box>
      <strong>{title}</strong>
      <span>{description}</span>
    </Box>
  );
}

const metrics = [
  { label: 'properties', icon: ApartmentRounded },
  { label: 'residents', icon: Groups2Rounded },
  { label: 'payments', icon: PaymentsRounded },
  { label: 'meterReadings', icon: WaterDropRounded },
] as const;

export function DashboardPage() {
  const { t: tDashboard } = useTranslation('dashboard');
  const { t: tCommon } = useTranslation('common');
  return (
    <>
      <Box className="dashboard-welcome">
        <Box>
          <span className="eyebrow">{tDashboard('eyebrow')}</span>
          <h1>
            {tDashboard('title')}{' '}
            <WavingHandRounded sx={{ color: '#c18b57', fontSize: 27, verticalAlign: 'middle' }} />
          </h1>
          <p>{tDashboard('description')}</p>
        </Box>
        <Chip
          label={tDashboard('setupBadge')}
          size="small"
          sx={{ bgcolor: '#edf5f0', color: '#397d65', fontWeight: 600 }}
        />
      </Box>
      <Box className="dashboard-grid">
        {metrics.map(({ label, icon: Icon }) => (
          <Card key={label} className="dashboard-card">
            <Box className="dashboard-card__top">
              <span>{tCommon(`sections.${label}`)}</span>
              <Box className="dashboard-card__icon">
                <Icon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <div className="dashboard-card__value">—</div>
            <div className="dashboard-card__hint">{tDashboard('metricsHint')}</div>
          </Card>
        ))}
        <Card className="dashboard-panel">
          <Box className="panel-heading">
            <Box>
              <h2>{tDashboard('activity.title')}</h2>
              <p>{tDashboard('activity.description')}</p>
            </Box>
            <Button
              component={Link}
              to="/properties"
              size="small"
              endIcon={<ArrowForwardRounded />}
            >
              {tDashboard('activity.action')}
            </Button>
          </Box>
          <EmptyPanel
            icon={Groups2Rounded}
            title={tDashboard('activity.emptyTitle')}
            description={tDashboard('activity.emptyDescription')}
          />
        </Card>
        <Card className="dashboard-panel dashboard-panel--side">
          <Box className="panel-heading">
            <Box>
              <h2>{tDashboard('gettingStarted.title')}</h2>
              <p>{tDashboard('gettingStarted.description')}</p>
            </Box>
          </Box>
          <EmptyPanel
            icon={ApartmentRounded}
            title={tDashboard('gettingStarted.emptyTitle')}
            description={tDashboard('gettingStarted.emptyDescription')}
          />
        </Card>
      </Box>
    </>
  );
}

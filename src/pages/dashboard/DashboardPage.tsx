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
  { label: 'Properties', icon: ApartmentRounded },
  { label: 'Residents', icon: Groups2Rounded },
  { label: 'Payments', icon: PaymentsRounded },
  { label: 'Meter readings', icon: WaterDropRounded },
];

export function DashboardPage() {
  return (
    <>
      <Box className="dashboard-welcome">
        <Box>
          <span className="eyebrow">YOUR COMMUNITY</span>
          <h1>
            Welcome to Domovoy{' '}
            <WavingHandRounded sx={{ color: '#c18b57', fontSize: 27, verticalAlign: 'middle' }} />
          </h1>
          <p>Your home for the everyday details of community living.</p>
        </Box>
        <Chip
          label="Workspace setup"
          size="small"
          sx={{ bgcolor: '#edf5f0', color: '#397d65', fontWeight: 600 }}
        />
      </Box>
      <Box className="dashboard-grid">
        {metrics.map(({ label, icon: Icon }) => (
          <Card key={label} className="dashboard-card">
            <Box className="dashboard-card__top">
              <span>{label}</span>
              <Box className="dashboard-card__icon">
                <Icon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <div className="dashboard-card__value">—</div>
            <div className="dashboard-card__hint">Connect your workspace to see updates</div>
          </Card>
        ))}
        <Card className="dashboard-panel">
          <Box className="panel-heading">
            <Box>
              <h2>Community activity</h2>
              <p>The latest updates from your properties</p>
            </Box>
            <Button
              component={Link}
              to="/properties"
              size="small"
              endIcon={<ArrowForwardRounded />}
            >
              Explore
            </Button>
          </Box>
          <EmptyPanel
            icon={Groups2Rounded}
            title="Your activity will live here"
            description="Once your workspace is connected, you’ll see the updates that matter to your community."
          />
        </Card>
        <Card className="dashboard-panel dashboard-panel--side">
          <Box className="panel-heading">
            <Box>
              <h2>Getting started</h2>
              <p>A few steps to make Domovoy yours</p>
            </Box>
          </Box>
          <EmptyPanel
            icon={ApartmentRounded}
            title="Set up your first property"
            description="Property details, residents, and services will come together here."
          />
        </Card>
      </Box>
    </>
  );
}

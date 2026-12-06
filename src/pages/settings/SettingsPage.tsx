import SettingsRounded from '@mui/icons-material/SettingsRounded';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function SettingsPage() {
  return (
    <PlaceholderPage
      title="Settings"
      description="Manage your profile and community workspace preferences."
      icon={SettingsRounded}
      detail="Workspace settings will be configured after the identity and tenant contracts are known."
    />
  );
}

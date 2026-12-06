import ApartmentRounded from '@mui/icons-material/ApartmentRounded';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function PropertiesPage() {
  return (
    <PlaceholderPage
      title="Properties"
      description="A clear view of the buildings and communities you look after."
      icon={ApartmentRounded}
      detail="Property records will appear here after the backend is connected."
    />
  );
}

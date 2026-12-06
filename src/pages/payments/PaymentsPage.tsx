import PaymentsRounded from '@mui/icons-material/PaymentsRounded';

import { PlaceholderPage } from '@/pages/shared/PlaceholderPage';

export function PaymentsPage() {
  return (
    <PlaceholderPage
      title="Payments"
      description="A simple overview of community fees and payment activity."
      icon={PaymentsRounded}
      detail="Payment data and workflows will connect to the backend once its contract is defined."
    />
  );
}

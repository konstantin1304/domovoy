import { useContext } from 'react';

import { TenantContext } from '@/shared/lib/tenant/TenantContext';

export function useTenant() {
  return useContext(TenantContext);
}

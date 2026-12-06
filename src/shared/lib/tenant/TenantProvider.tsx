import type { PropsWithChildren } from 'react';

import { TenantContext, type TenantContextValue } from '@/shared/lib/tenant/TenantContext';

export function TenantProvider({ children, tenantId }: PropsWithChildren<TenantContextValue>) {
  return <TenantContext.Provider value={{ tenantId }}>{children}</TenantContext.Provider>;
}

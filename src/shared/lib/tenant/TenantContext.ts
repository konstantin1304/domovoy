import { createContext } from 'react';

export type TenantContextValue = {
  tenantId?: string;
};

export const TenantContext = createContext<TenantContextValue>({});

import { z } from 'zod';

import { isMockAuthEnabled } from '@/shared/config/mockAuth';

const mockAuthenticatedSessionSchema = z.object({
  user: z.object({
    id: z.literal('mock-user'),
    email: z.email(),
    displayName: z.string().min(1),
  }),
  tenant: z.object({
    id: z.literal('mock-tenant'),
    name: z.string().min(1),
  }),
});

export type MockAuthenticatedSession = z.infer<typeof mockAuthenticatedSessionSchema>;

const storageKey = 'domovoy.mock-session';

export function createMockAuthenticatedSession(email: string): MockAuthenticatedSession {
  const emailName = email.split('@')[0]?.trim();

  return {
    user: {
      id: 'mock-user',
      email,
      displayName: emailName || 'Domovoy Resident',
    },
    tenant: {
      id: 'mock-tenant',
      name: 'Domovoy Demo Community',
    },
  };
}

export function readPersistedMockSession(): MockAuthenticatedSession | null {
  if (!isMockAuthEnabled()) {
    return null;
  }

  try {
    const serialized = window.localStorage.getItem(storageKey);

    if (!serialized) {
      return null;
    }

    const value: unknown = JSON.parse(serialized);
    const result = mockAuthenticatedSessionSchema.safeParse(value);

    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function persistMockSession(session: MockAuthenticatedSession): void {
  if (!isMockAuthEnabled()) {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(session));
  } catch {
    // Authentication still works for this tab when browser storage is unavailable.
  }
}

export function clearPersistedMockSession(): void {
  if (!isMockAuthEnabled()) {
    return;
  }

  try {
    window.localStorage.removeItem(storageKey);
  } catch {
    // Ignore storage failures during logout.
  }
}

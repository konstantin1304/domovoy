import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  clearPersistedMockSession,
  createMockAuthenticatedSession,
  persistMockSession,
  readPersistedMockSession,
} from '@/entities/session/model/mockSessionStorage';
import { isMockAuthEnabled } from '@/shared/config/mockAuth';

describe('mock session storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubEnv('DEV', true);
    vi.stubEnv('VITE_MOCK_AUTH', 'true');
  });

  afterEach(() => {
    window.localStorage.clear();
    vi.unstubAllEnvs();
  });

  it('creates a development user and tenant without storing credentials', () => {
    expect(createMockAuthenticatedSession('resident@example.com')).toEqual({
      user: {
        id: 'mock-user',
        email: 'resident@example.com',
        displayName: 'resident',
      },
      tenant: {
        id: 'mock-tenant',
        name: 'Domovoy Demo Community',
      },
    });
  });

  it('restores a persisted session on a fresh read and clears it on logout', () => {
    const session = createMockAuthenticatedSession('resident@example.com');
    persistMockSession(session);

    expect(readPersistedMockSession()).toEqual(session);

    clearPersistedMockSession();

    expect(readPersistedMockSession()).toBeNull();
  });

  it('ignores persisted mock sessions when the opt-in flag is off', () => {
    const session = createMockAuthenticatedSession('resident@example.com');
    persistMockSession(session);
    vi.stubEnv('VITE_MOCK_AUTH', 'false');

    expect(isMockAuthEnabled()).toBe(false);
    expect(readPersistedMockSession()).toBeNull();
  });

  it('cannot enable mock authentication in a production build', () => {
    vi.stubEnv('DEV', false);

    expect(isMockAuthEnabled()).toBe(false);
    persistMockSession(createMockAuthenticatedSession('resident@example.com'));
    vi.stubEnv('DEV', true);

    expect(readPersistedMockSession()).toBeNull();
  });
});

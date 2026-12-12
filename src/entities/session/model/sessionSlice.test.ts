import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  clearSession,
  sessionReducer,
  setMockSession,
} from '@/entities/session/model/sessionSlice';
import { createMockAuthenticatedSession } from '@/entities/session/model/mockSessionStorage';

describe('sessionReducer', () => {
  beforeEach(() => {
    vi.stubEnv('DEV', true);
    vi.stubEnv('VITE_MOCK_AUTH', 'true');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('starts with an unauthenticated session', () => {
    expect(sessionReducer(undefined, { type: 'init' })).toEqual({
      isAuthenticated: false,
      mockSession: null,
    });
  });

  it('sets the mock user and tenant in session state', () => {
    const mockSession = createMockAuthenticatedSession('resident@example.com');

    expect(sessionReducer(undefined, setMockSession(mockSession))).toEqual({
      isAuthenticated: true,
      mockSession,
    });
  });

  it('clears session state when requested', () => {
    expect(
      sessionReducer(
        {
          isAuthenticated: true,
          mockSession: createMockAuthenticatedSession('resident@example.com'),
        },
        clearSession(),
      ),
    ).toEqual({ isAuthenticated: false, mockSession: null });
  });
});

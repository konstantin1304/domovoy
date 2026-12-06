import { describe, expect, it } from 'vitest';

import { clearSession, sessionReducer } from '@/entities/session/model/sessionSlice';

describe('sessionReducer', () => {
  it('starts with an unauthenticated session', () => {
    expect(sessionReducer(undefined, { type: 'init' })).toEqual({ isAuthenticated: false });
  });

  it('clears session state when requested', () => {
    expect(sessionReducer({ isAuthenticated: true }, clearSession())).toEqual({
      isAuthenticated: false,
    });
  });
});

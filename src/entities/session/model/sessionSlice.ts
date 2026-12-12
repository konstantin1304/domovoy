import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import {
  readPersistedMockSession,
  type MockAuthenticatedSession,
} from '@/entities/session/model/mockSessionStorage';
import { isMockAuthEnabled } from '@/shared/config/mockAuth';

export type SessionState = {
  isAuthenticated: boolean;
  mockSession: MockAuthenticatedSession | null;
};

const unauthenticatedState: SessionState = { isAuthenticated: false, mockSession: null };

function createInitialState(): SessionState {
  const mockSession = readPersistedMockSession();

  return mockSession ? { isAuthenticated: true, mockSession } : unauthenticatedState;
}

const sessionSlice = createSlice({
  name: 'session',
  initialState: createInitialState(),
  reducers: {
    setMockSession: (state, action: PayloadAction<MockAuthenticatedSession>) => {
      if (!isMockAuthEnabled()) {
        return;
      }

      state.isAuthenticated = true;
      state.mockSession = action.payload;
    },
    clearSession: () => unauthenticatedState,
  },
});

export const { clearSession, setMockSession } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;

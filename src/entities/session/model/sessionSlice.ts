import { createSlice } from '@reduxjs/toolkit';

export type SessionState = {
  isAuthenticated: boolean;
};

const initialState: SessionState = { isAuthenticated: false };

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    clearSession: () => initialState,
  },
});

export const { clearSession } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;

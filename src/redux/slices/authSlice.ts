// src/redux/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type User = {
  userId: string;
  role: string;
  accessToken: string;
  refreshToken: string;
};

export type AuthPayload = {
  user: User;
  expires: string;
};

export type AuthState = {
  user: User | null;
  expires: string | null;
};

const initialState: AuthState = {
  user: null,
  expires: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<AuthPayload>) {
      state.user = action.payload.user;
      state.expires = action.payload.expires;
    },
    clearAuth(state) {
      state.user = null;
      state.expires = null;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORAGE_KEYS } from "../../Constants";
import type { AuthState, User } from "../../Types";
import { Storage, Stringify } from "../../Utils";

const StoredUser: User | null = (() => {
  try {
    const raw = Storage.getItem(STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

const StoredToken = Storage.getItem(STORAGE_KEYS.TOKEN) || null;

const initialState: AuthState = {
  token: StoredToken,
  user: StoredUser,
  isAuthenticated: !!StoredToken,
  signinResponse: { email: "", otp: "" },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSigninResponse: (state, action: PayloadAction<{ email: string; otp: string }>) => {
      state.signinResponse = action.payload;
    },
    setSignin: (state, action: PayloadAction<{ token: string; user: User }>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      Storage.setItem(STORAGE_KEYS.TOKEN, action.payload.token);
      Storage.setItem(STORAGE_KEYS.USER, Stringify(action.payload.user));
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      Storage.setItem(STORAGE_KEYS.USER, Stringify(action.payload));
    },
    setSignOut: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.signinResponse = { email: "", otp: "" };
      Storage.clear();
    },
  },
});

export const { setSignOut, setUser, setSignin, setSigninResponse } = authSlice.actions;
export default authSlice.reducer;

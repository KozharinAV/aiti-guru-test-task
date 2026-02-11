import { createSlice } from "@reduxjs/toolkit";
import { getStoredToken, storage, sessionStorage } from "@/utils/localStorage";
import { StorageKeys } from "@/constants/texts";

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  user: {
    id: number | null;
    username: string | null;
    email: string | null;
  } | null;
}

const initialState: AuthState = {
  token: getStoredToken(),
  isAuthenticated: !!getStoredToken(),
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.user = action.payload.user;

      if (action.payload.rememberMe) {
        storage.setString(StorageKeys.AuthToken, action.payload.token);
        sessionStorage.remove(StorageKeys.AuthToken);
      } else {
        sessionStorage.setString(StorageKeys.AuthToken, action.payload.token);
        storage.remove(StorageKeys.AuthToken);
      }
    },
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.user = null;
      storage.remove(StorageKeys.AuthToken);
      sessionStorage.remove(StorageKeys.AuthToken);
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

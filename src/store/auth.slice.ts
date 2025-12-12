import {
  createDraftSafeSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { RootState } from "@/store/store";
import { jwtDecode } from "jwt-decode";
import { DecodedToken } from "@/api/apiModels";

interface AuthState {
  token: string;
}

const initialState: AuthState = {
  token: "",
};

export const authStore = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken: (state, payload: PayloadAction<{ token: string }>) => {
      state.token = payload.payload.token;
    },
    removeToken: (state) => {
      state.token = "";
    },
  },
});

export const { setToken, removeToken } = authStore.actions;

const authState = (state: RootState) => state.auth;

export const selectIsAuthenticated = createDraftSafeSelector(
  authState,
  (state) => !!state.token
);
export const selectToken = createDraftSafeSelector(
  authState,
  (state) => state.token
);

export const selectDecodedToken = createDraftSafeSelector(
  selectToken,
  (token) => (token ? jwtDecode<DecodedToken>(token) : null)
);

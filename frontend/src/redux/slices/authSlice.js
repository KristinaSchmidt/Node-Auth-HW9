import { createSlice } from "@reduxjs/toolkit";
import { setAuthToken } from "../../shared/api/client.js";

const initialState = {
  email: null,
  token: null,
  role: null,
  mustChangePassword: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, { payload = {} }) => {
      if (payload.email !== undefined) state.email = payload.email;
      if (payload.token !== undefined) state.token = payload.token;
      if (payload.role !== undefined) state.role = payload.role;
      if (payload.mustChangePassword !== undefined) {
        state.mustChangePassword = Boolean(payload.mustChangePassword);
      }
    },
    logout: (state) => {
      state.email = null;
      state.token = null;
      state.role = null;
      state.mustChangePassword = false;
    },
    setMustChangePassword: (state, { payload }) => {
      state.mustChangePassword = Boolean(payload);
    },
  },
});

export const { setCredentials, logout, setMustChangePassword } = authSlice.actions;


export const hydrateFromStorage = () => (dispatch) => {
  try {
    const raw = localStorage.getItem("auth");
    if (!raw) return;
    const { token, email, role, mustChangePassword } = JSON.parse(raw);
    if (token) {
      setAuthToken(token);
      dispatch(setCredentials({ token, email, role, mustChangePassword }));
    }
  } catch {}
};


export const selectIsAuthenticated = (s) => Boolean(s.auth.token);
export const selectEmail = (s) => s.auth.email;
export const selectRole = (s) => s.auth.role;
export const selectMustChangePassword = (s) => s.auth.mustChangePassword;

export default authSlice.reducer;
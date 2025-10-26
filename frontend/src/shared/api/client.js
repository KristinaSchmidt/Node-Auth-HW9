import axios from "axios";

const BASE = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");

export const api = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
});

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem("token");
    delete api.defaults.headers.common.Authorization;
  }
};

const saved = localStorage.getItem("token");
if (saved) api.defaults.headers.common.Authorization = `Bearer ${saved}`;

export const register = (email, password) => api.post("/auth/register", { email, password });
export const login    = (email, password) => api.post("/auth/login",    { email, password });

export const changePassword = (newPassword) => api.post("/auth/change-password", { newPassword });
export const changeEmail    = (newEmail, currentPassword) => api.post("/auth/change-email", { newEmail, currentPassword });
export const deleteAccount  = (currentPassword) => api.post("/auth/delete-account", { currentPassword });


export const getAuthHeader = () => api.defaults.headers.common.Authorization;
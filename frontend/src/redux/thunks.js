import { api, setAuthToken } from "../../api";

export const loginThunk = (cred) => async (dispatch) => {
  const { data } = await api.post("/auth/login", cred);
  const { token, user } = data;

  localStorage.setItem("token", token);
  setAuthToken(token);

  dispatch(authActions.setUser(user));
};
import { useDispatch } from "react-redux";
import { setCredentials } from "../redux/slices/authSlice.js";
import { api, setAuthToken } from "../shared/api/client.js";
import { useState } from "react";

export default function LoginForm({ onSuccess }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const cleanEmail = form.email.trim().toLowerCase();
      const { data } = await api.post("/auth/login", {
        email: cleanEmail,
        password: form.password,
      });
      const token = data.token;
      const userEmail = data.user?.email ?? data.email ?? cleanEmail;
      const role = data.user?.role ?? data.role ?? null;
      const mustChangePassword =
        data.user?.mustChangePassword ?? data.mustChangePassword ?? false;

      setAuthToken(token);
      dispatch(setCredentials({ token, email: userEmail, role, mustChangePassword }));
      localStorage.setItem(
        "auth",
        JSON.stringify({ token, email: userEmail, role, mustChangePassword })
      );

      onSuccess?.();
    } catch (e) {
      setErr(
        e?.response?.data?.message ||
          e?.response?.data?.error ||
          (e?.code === "ERR_NETWORK" ? "Server unreachable" : "Login failed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        type="email"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        required
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit" disabled={loading}>
        {loading ? "..." : "Login"}
      </button>
      {err && <div style={{ color: "red" }}>{err}</div>}
    </form>
  );
}


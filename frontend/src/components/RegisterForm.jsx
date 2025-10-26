import React, { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { api } from "../shared/api/client.js";
import { useNavigate } from "react-router-dom";

export default function RegisterForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setOk(null);
    setErr(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setErr("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/auth/register", { email, password });
      setOk(data?.message || "Registered successfully");
      setEmail("");
      setPassword("");
     navigate("/login", { replace: true, state: { email: cleanEmail } });
    } catch (e) {
      const msg =
        e?.response?.data?.error ||
        e?.response?.data?.message ||
        (e?.code === "ERR_NETWORK" ? "Server unreachable" : "Registration failed");
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box component="form" onSubmit={onSubmit} noValidate>
      <Typography variant="h6" mb={2}>Register</Typography>

      <TextField
        fullWidth
        label="Email"
        type="email"
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        inputProps={{ minLength: 6 }}
        required
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        type="submit"
        disabled={loading}
      >
        {loading ? "Registering..." : "Register"}
      </Button>

      {ok && <Alert sx={{ mt: 2 }} severity="success">{ok}</Alert>}
      {err && <Alert sx={{ mt: 2 }} severity="error">{err}</Alert>}
    </Box>
  );
}
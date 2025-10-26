import { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { deleteAccount, getAuthHeader } from "../shared/api/client.js"; // <= добавим getAuthHeader
import { logout } from "../redux/slices/authSlice.js";

export default function DeleteAccountPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    // ВРЕМЕННАЯ ПРОВЕРКА: увидим, что реально уходит в Authorization
    console.log("Authorization header before request:", getAuthHeader());

    try {
      setLoading(true);
      await deleteAccount(currentPassword);   // вызывает /auth/delete-account
      dispatch(logout());
      navigate("/login");
    } catch (e) {
      setErr(e?.response?.data?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ maxWidth: 480, m: "24px auto" }}>
      <Typography variant="h5" mb={2}>Delete Account</Typography>
      <TextField
        fullWidth
        label="Current password"
        type="password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        required
      />
      <Button type="submit" color="error" variant="contained" sx={{ mt: 2 }} disabled={loading}>
        {loading ? "Deleting..." : "Delete Account"}
      </Button>
      {err && <Alert sx={{ mt: 2 }} severity="error">{err}</Alert>}
    </Box>
  );
}
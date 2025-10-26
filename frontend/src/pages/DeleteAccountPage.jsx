import { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { api } from "../shared/api/client.js";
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
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      await api.post(
        "/auth/delete-account",
        { currentPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );


      dispatch(logout());
      navigate("/login");
    } catch (e) {
      console.log("Delete error:", e?.response?.status, e?.response?.data);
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
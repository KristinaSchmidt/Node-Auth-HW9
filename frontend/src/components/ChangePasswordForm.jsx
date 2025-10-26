import React, { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { api } from "../shared/api/client.js";
import { useDispatch } from "react-redux";
import { setMustChangePassword } from "../redux/slices/authSlice.js";

export default function ChangePasswordForm() {
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);
  const dispatch = useDispatch();

  const passwordsMatch = newPassword.length > 0 && newPassword === confirm;

  const submit = async () => {
    setOk(null); setErr(null);
    if (!passwordsMatch) return setErr("Passwords do not match.");
    try {
      const res = await api.post("/auth/change-password", { newPassword });
      setOk(res.data?.message || "Password changed.");
      dispatch(setMustChangePassword(false));
      setNewPassword("");
      setConfirm("");
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to change password.");
    }
  };

  return (
    <Box>
      <Typography variant="h6" mb={2}>Change Password</Typography>

      <TextField
        fullWidth
        label="New Password"
        type="password"
        margin="normal"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <TextField
        fullWidth
        label="Confirm Password"
        type="password"
        margin="normal"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        error={confirm.length > 0 && !passwordsMatch}
        helperText={confirm.length > 0 && !passwordsMatch ? "Passwords must match." : " "}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 1 }}
        onClick={submit}
        disabled={!passwordsMatch}
      >
        Change
      </Button>

      {ok && <Alert sx={{ mt: 2 }} severity="success">{ok}</Alert>}
      {err && <Alert sx={{ mt: 2 }} severity="error">{err}</Alert>}
    </Box>
  );
}
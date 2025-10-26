import React, { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { api } from "../shared/api/client.js";


export default function ChangeEmailForm() {
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);

  const submit = async () => {
    setOk(null); setErr(null);
    if (!newEmail || !password) return setErr("Please enter new email and current password.");
    try {
      const res = await api.post("/auth/change-email", {newEmail:newEmail.trim().toLowerCase(),password});
      setOk(res.data?.message || "Email updated.");
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to update email.");
    }
  };

  return (
    <Box>
      <Typography variant="h6" mb={2}>Change Email</Typography>
      <TextField fullWidth label="New Email" margin="normal" value={newEmail} onChange={e=>setNewEmail(e.target.value)} />
      <TextField fullWidth label="Current Password" type="password" margin="normal" value={password} onChange={e=>setPassword(e.target.value)} />
      <Button variant="contained" fullWidth sx={{ mt:2 }} onClick={submit}>Change Email</Button>
      {ok && <Alert sx={{ mt:2 }} severity="success">{ok}</Alert>}
      {err && <Alert sx={{ mt:2 }} severity="error">{err}</Alert>}
    </Box>
  );
}
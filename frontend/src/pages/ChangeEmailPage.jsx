import { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { changeEmail } from "../shared/api/client.js"; 

export default function ChangeEmailPage() {
  const [newEmail, setNewEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setOk(null); setErr(null);
    try {
      setLoading(true);
      await changeEmail(newEmail.trim().toLowerCase(), currentPassword);
      setOk("Email updated.");
      setNewEmail(""); setCurrentPassword("");
    } catch (e) {
      setErr(e?.response?.data?.message || "Change failed");
    } finally { setLoading(false); }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ maxWidth: 480, m: "24px auto" }}>
      <Typography variant="h5" mb={2}>Change Email</Typography>
      <TextField fullWidth label="New email" type="email" value={newEmail}
                 onChange={e=>setNewEmail(e.target.value)} required />
      <TextField fullWidth label="Current password" type="password" value={currentPassword}
                 onChange={e=>setCurrentPassword(e.target.value)} required sx={{ mt:2 }} />
      <Button type="submit" variant="contained" sx={{ mt:2 }} disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </Button>
      {ok && <Alert sx={{mt:2}} severity="success">{ok}</Alert>}
      {err && <Alert sx={{mt:2}} severity="error">{err}</Alert>}
    </Box>
  );
}
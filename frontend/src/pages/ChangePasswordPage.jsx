import { useState } from "react";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { changePassword } from "../shared/api/client.js";

export default function ChangePasswordPage() {
  const [newPassword, setNewPassword] = useState("");
  const [ok, setOk] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setOk(null); setErr(null);
    try {
      setLoading(true);
      await changePassword(newPassword);
      setOk("Password changed.");
      setNewPassword("");
    } catch (e) {
      setErr(e?.response?.data?.message || "Change failed");
    } finally { setLoading(false); }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ maxWidth: 480, m: "24px auto" }}>
      <Typography variant="h5" mb={2}>Change Password</Typography>
      <TextField fullWidth label="New password" type="password" value={newPassword}
                 onChange={e=>setNewPassword(e.target.value)} required inputProps={{minLength:6}} />
      <Button type="submit" variant="contained" sx={{ mt:2 }} disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </Button>
      {ok && <Alert sx={{mt:2}} severity="success">{ok}</Alert>}
      {err && <Alert sx={{mt:2}} severity="error">{err}</Alert>}
    </Box>
  );
}
import React, { useState } from "react";
import { Box, Typography, Button, Alert } from "@mui/material";
import { api } from "../shared/api/client.js";

export default function AdminPanel() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  const check = async () => {
    setErr(null);
    try {
      const res = await api.get("/auth/admin");
      setData(res.data || { ok: true });
    } catch (e) {
      setErr(e?.response?.data?.error || "Access denied.");
    }
  };

  return (
    <Box>
      <Typography variant="h6" mb={2}>Admin</Typography>
      <Button variant="contained" onClick={check}>Check /admin</Button>
      {data && <Alert sx={{ mt:2 }} severity="success">{JSON.stringify(data)}</Alert>}
      {err && <Alert sx={{ mt:2 }} severity="error">{err}</Alert>}
    </Box>
  );
}
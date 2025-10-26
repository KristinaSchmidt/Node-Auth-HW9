import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { api } from "../shared/api/client.js";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState(null);
  const [loading,setLoading] = useState(false);

  async function onSubmit(e){
    e.preventDefault();
    setErr(null);
    const cleanEmail = email.trim().toLowerCase();
    if(!cleanEmail || !password){ setErr("Please enter email and password."); return; }
    try{
      setLoading(true);
      await api.post("/auth/register",{ email: cleanEmail, password });
      navigate("/login",{ replace:true, state:{ email: cleanEmail, justRegistered:true }});
    }catch(e){
      setErr(e?.response?.data?.message || e?.response?.data?.error || "Registration failed");
    }finally{ setLoading(false); }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{maxWidth:480, m:"24px auto"}}>
      <Typography variant="h5" mb={2}>Register</Typography>
      <TextField fullWidth label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
      <TextField fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required inputProps={{minLength:6}} sx={{mt:2}}/>
      <Button type="submit" variant="contained" fullWidth sx={{mt:2}} disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </Button>
      {err && <Alert sx={{mt:2}} severity="error">{err}</Alert>}
    </Box>
  );
}
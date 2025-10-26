import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Box, TextField, Button, Typography, Alert } from "@mui/material";
import { api, setAuthToken } from "../shared/api/client.js";
import { setCredentials } from "../redux/slices/authSlice.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState(null);
  const [ok,setOk] = useState(null);
  const [loading,setLoading] = useState(false);

  useEffect(()=>{
    if (location.state?.justRegistered) {
      setOk("Registration successful — please log in.");
      if (location.state?.email) setEmail(location.state.email);
      window.history.replaceState({}, document.title);
    }
  },[location.state]);

  async function onSubmit(e){
    e.preventDefault();
    setErr(null); setOk(null);
    const cleanEmail = email.trim().toLowerCase();
    try{
      setLoading(true);
      const { data } = await api.post("/auth/login", { email, password });
      const token = data.token;
      const role  = data.role ?? data.user?.role ?? null;
      const mustChangePassword = data.mustChangePassword ?? data.user?.mustChangePassword ?? false;

      setAuthToken(token);
      dispatch(setCredentials({ token, email: cleanEmail, role, mustChangePassword }));
      localStorage.setItem("auth", JSON.stringify({ token, email: cleanEmail, role, mustChangePassword }));

      navigate("/", { replace:true });
    }catch(e){
      setErr(e?.response?.data?.message || e?.response?.data?.error || "Login failed");
    }finally{ setLoading(false); }
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{maxWidth:480, m:"24px auto"}}>
      <Typography variant="h5" mb={2}>Login</Typography>
      <TextField fullWidth label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
      <TextField fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required sx={{mt:2}}/>
      <Button type="submit" variant="contained" fullWidth sx={{mt:2}} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </Button>
      {ok && <Alert sx={{mt:2}} severity="success">{ok}</Alert>}
      {err && <Alert sx={{mt:2}} severity="error">{err}</Alert>}
    </Box>
  );
}
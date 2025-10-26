import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box } from "@mui/material";

export default function NavBar() {
  const token = useSelector((s) => s.auth.token);

  const linkStyle = ({ isActive }) => ({
    marginRight: 16,
    textDecoration: isActive ? "underline" : "none",
  });

  return (
    <Box sx={{ mb: 2 }}>
      <NavLink to="/" style={linkStyle}>Home</NavLink>
      {!token && (
        <>
          <NavLink to="/register" style={linkStyle}>Register</NavLink>
          <NavLink to="/login" style={linkStyle}>Login</NavLink>
        </>
      )}
      {token && (
        <>
          <NavLink to="/change-password" style={linkStyle}>Change PW</NavLink>
          <NavLink to="/change-email" style={linkStyle}>Change Email</NavLink>
          <NavLink to="/delete-account" style={linkStyle}>Delete Acc</NavLink>
          <NavLink to="/admin" style={linkStyle}>Admin</NavLink>
        </>
      )}
    </Box>
  );
}
import { useEffect } from "react";
import { useNavigate, Routes, Route, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setCredentials, logout } from "./redux/slices/authSlice.js";
import { setAuthToken } from "./shared/api/client.js";
import HomePage from "./pages/HomePage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ChangePasswordPage from "./pages/ChangePasswordPage.jsx";
import ChangeEmailPage from "./pages/ChangeEmailPage.jsx";
import DeleteAccountPage from "./pages/DeleteAccountPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";


export default function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token: storeToken, email, mustChangePassword, role } = useSelector((s) => s.auth);
  const isAuth = Boolean(storeToken);

  const btnStyle = {
    padding: "6px 10px",
    border: "1px solid #ccc",
    borderRadius: 6,
    background: "#f5f5f5",
    cursor: "pointer",
    textDecoration: "none",
    color: "inherit"
  };


  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed?.token) return;

      const { token, email, role, mustChangePassword } = parsed;
      setAuthToken(token);
      dispatch(setCredentials({ token, email, role, mustChangePassword }));
    } catch {
      localStorage.removeItem("auth");
    }
  }, [dispatch]);


  useEffect(() => {
    if (isAuth && mustChangePassword) {
      navigate("/change-password", { replace: true });
    }
  }, [isAuth, mustChangePassword, navigate]);

  return (
    <div style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            User Management
          </Link>
        </h2>

        {!isAuth ? (
          <div style={{ display: "flex", gap: 12 }}>
            <Link to="/register" style={btnStyle}>Register</Link>
            <Link to="/login" style={btnStyle}>Login</Link>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Link to="/change-password" style={btnStyle}>Change Password</Link>
            <Link to="/change-email" style={btnStyle}>Change Email</Link>
            <Link to="/delete-account" style={btnStyle}>Delete Account</Link>
            {role === "admin" && (
              <Link to="/admin" style={btnStyle}>Admin</Link>
            )}

            <button
              style={btnStyle}
              onClick={() => {
                localStorage.removeItem("auth");
                setAuthToken(null);
                dispatch(logout());
                navigate("/login", { replace: true });
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
        <Route path="/change-email" element={<ChangeEmailPage />} />
        <Route path="/delete-account" element={<DeleteAccountPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>
    </div>
  );
}
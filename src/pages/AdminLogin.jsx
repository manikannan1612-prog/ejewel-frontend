import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [adminPhone, setAdminPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [admin, setAdmin] = useState(null);

  const navigate = useNavigate();

  // login 
  const loginAdmin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://ejewel-backend.onrender.com/api/admin/login",
        { adminPhone, password }
      );

      alert("Login successful ");
      setAdmin(res.data.admin);
      setError("");
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid phone or password ");
    }
  };


  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0b1c2d 0%, #122f4a 60%, #1a3b2f 100%)",
    fontFamily: "Georgia, serif",
    color: "#fff",
    padding: "20px",
  };

  const cardStyle = {
    background: "#1a2a3a",
    padding: "30px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
    minWidth: "320px",
    maxWidth: "400px",
    width: "100%",
    textAlign: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid #d4af37",
    background: "#0b1c2d",
    color: "#f9f1d7",
    outline: "none",
    fontSize: "1rem",
  };

  const buttonStyle = {
    padding: "12px 20px",
    width: "100%",
    borderRadius: "25px",
    border: "none",
    background: "linear-gradient(135deg, #d4af37, #f1d57a)",
    color: "#000",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "1rem",
  };

  const errorStyle = { color: "#ff6b6b", marginTop: "10px", fontWeight: "600" };

  // dashboard
  if (admin) {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>Welcome Admin</h2>
          <p>
            <b>Name:</b> {admin.adminName}
          </p>
          <p>
            <b>Role:</b> {admin.role}
          </p>
          <p>
            <b>Branch:</b> {admin.branch}
          </p>

          <button
            style={{ ...buttonStyle, marginTop: "20px" }}
            onClick={() => navigate("/AdminPanel")}
          >
            View Admin Panel
          </button>
        </div>
      </div>
    );
  }

  // form
  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ color: "#d4af37", marginBottom: "25px" }}>Admin Login</h2>

        <form onSubmit={loginAdmin}>
          <input
            type="text"
            placeholder="Admin Phone"
            value={adminPhone}
            onChange={(e) => setAdminPhone(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Login
          </button>
        </form>

        {error && <p style={errorStyle}>{error}</p>}
      </div>
    </div>
  );
}

export default AdminLogin;
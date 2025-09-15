import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ loggedIn }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <nav style={{
      background: "linear-gradient(90deg, #2d3e50 60%, #ff6f61 100%)",
      color: "#fff",
      padding: "1rem 2rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <div style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "2px", cursor: "pointer" }} onClick={() => navigate("/")}>Xeno CRM</div>
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <button onClick={() => navigate("/campaigns")} style={navBtnStyle}>View Campaigns</button>
        <button onClick={() => navigate("/create-campaign")} style={navBtnStyle}>Create Campaign</button>
        <button onClick={() => navigate("/customers")} style={navBtnStyle}>Customers</button>
        <button onClick={() => navigate("/stats")} style={navBtnStyle}>Stats</button>
        <button onClick={() => navigate("/activity")} style={navBtnStyle}>Activity</button>
        {loggedIn ? (
          <button onClick={handleLogout} style={{ ...navBtnStyle, background: "#ff6f61", color: "#fff" }}>Logout</button>
        ) : (
          <>
            <button onClick={() => navigate("/login")} style={navBtnStyle}>Login</button>
            <button onClick={() => navigate("/signup")} style={{ ...navBtnStyle, background: "#ff6f61", color: "#fff" }}>Signup</button>
          </>
        )}
        
        {loggedIn && (
          <div style={{ marginLeft: "1rem", display: "flex", alignItems: "center" }}>
            
            {window.localStorage.getItem("avatarUrl") ? (
              <img src={window.localStorage.getItem("avatarUrl")} alt="avatar" style={{ width: 36, height: 36, borderRadius: "50%", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            ) : (
              <span style={{ width: 36, height: 36, borderRadius: "50%", background: "#e0e7ef", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#2d3e50" }}>?</span>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

const navBtnStyle = {
  background: "#fff",
  color: "#2d3e50",
  border: "none",
  borderRadius: "6px",
  padding: "0.5rem 1.2rem",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};

export default Navbar;

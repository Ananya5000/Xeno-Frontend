import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Campaigns from "./pages/Campaign";          
import CreateCampaign from "./pages/CreateCampaign";
import PrivateRoute from "./components/PrivateRoute";
import CustomerManagement from "./pages/CustomerManagement";
import CampaignStats from "./pages/CampaignStats";
import ActivityLog from "./pages/ActivityLog";

import Navbar from "./components/Navbar";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%)" }}>
      <Navbar loggedIn={!!localStorage.getItem("token")} />
      <main style={{ maxWidth: "900px", margin: "3rem auto", background: "#fff", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "2.5rem 2rem", textAlign: "center" }}>
        <h1 style={{ color: "#2d3e50", fontSize: "2.8rem", fontWeight: 700, marginBottom: "1.5rem", letterSpacing: "1px" }}>Welcome to Xeno CRM</h1>
        <p style={{ color: "#4a5a6a", fontSize: "1.25rem", marginBottom: "2rem" }}>
          <span style={{ color: "#ff6f61", fontWeight: 700 }}>Grow your business with data-driven marketing!</span><br />
          The modern platform for customer segmentation, personalized campaign delivery, and intelligent insights.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginBottom: "2rem" }}>
          <div style={{ background: "#e0e7ef", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", minWidth: "220px" }}>
            <h3 style={{ color: "#2d3e50", fontWeight: 700 }}>Segmentation</h3>
            <p style={{ color: "#4a5a6a" }}>Target customers with smart rules and filters.</p>
          </div>
          <div style={{ background: "#e0e7ef", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", minWidth: "220px" }}>
            <h3 style={{ color: "#2d3e50", fontWeight: 700 }}>Campaigns</h3>
            <p style={{ color: "#4a5a6a" }}>Create, deliver, and track marketing campaigns.</p>
          </div>
          <div style={{ background: "#e0e7ef", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", minWidth: "220px" }}>
            <h3 style={{ color: "#2d3e50", fontWeight: 700 }}>Insights</h3>
            <p style={{ color: "#4a5a6a" }}>Visualize performance and audience growth.</p>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80" alt="CRM" style={{ width: "100%", maxWidth: "500px", borderRadius: "12px", marginBottom: "2rem", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
        <div style={{ marginTop: "2rem" }}>
          <button onClick={() => navigate("/login")} style={{ background: "#2d3e50", color: "#fff", border: "none", borderRadius: "6px", padding: "0.8rem 2rem", fontWeight: 700, fontSize: "1.1rem", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>Get Started</button>
        </div>
      </main>
      <footer style={{ background: "#2d3e50", color: "#fff", padding: "1rem 0", textAlign: "center", marginTop: "3rem", borderRadius: "0 0 16px 16px" }}>
        &copy; {new Date().getFullYear()} Xeno CRM. All rights reserved.
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/campaigns"
          element={
            <PrivateRoute>
              <Campaigns />
            </PrivateRoute>
          }
        />
        <Route
          path="/create-campaign"
          element={
            <PrivateRoute>
              <CreateCampaign />
            </PrivateRoute>
          }
        />
        <Route
          path="/customers"
          element={
            <PrivateRoute>
              <CustomerManagement />
            </PrivateRoute>
          }
        />
        <Route
          path="/stats"
          element={
            <PrivateRoute>
              <CampaignStats />
            </PrivateRoute>
          }
        />
        <Route
          path="/activity"
          element={
            <PrivateRoute>
              <ActivityLog />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;


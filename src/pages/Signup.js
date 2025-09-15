import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", phone: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields except phone are required.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      await API.post("/customers/signup", form);
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%)" }}>
      <div style={{ maxWidth: "400px", margin: "4rem auto", background: "#fff", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "2.5rem 2rem" }}>
        <h2 style={{ color: "#2d3e50", fontWeight: 700, marginBottom: "1.5rem" }}>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required style={{ width: "100%", marginBottom: "1rem" }} />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required style={{ width: "100%", marginBottom: "1rem" }} />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required style={{ width: "100%", marginBottom: "1rem" }} />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} required style={{ width: "100%", marginBottom: "1rem" }} />
          <input type="text" name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} style={{ width: "100%", marginBottom: "1rem" }} />
          {error && <div style={{ color: "#ff6f61", marginBottom: "1rem" }}>{error}</div>}
          <button type="submit" style={{ background: "#2d3e50", color: "#fff", border: "none", borderRadius: "6px", padding: "0.8rem 2rem", fontWeight: 700, fontSize: "1.1rem", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>Sign Up</button>
        </form>
        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          Already have an account? <span style={{ color: "#2d3e50", cursor: "pointer", fontWeight: 600 }} onClick={() => navigate("/login")}>Login</span>
        </div>
      </div>
    </div>
  );
};

export default Signup;

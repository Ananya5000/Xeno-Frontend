import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", totalSpend: "" });
  const [loading, setLoading] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      alert("Failed to fetch customers");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = (customer) => {
    setEditing(customer._id);
    setForm({ name: customer.name, email: customer.email, totalSpend: customer.totalSpend });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await API.delete(`/customers/${id}`);
      fetchCustomers();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, totalSpend: Number(form.totalSpend) };
      if (editing) {
        await API.put(`/customers/${editing}`, payload);
      } else {
        await API.post("/customers", payload);
      }
      setEditing(null);
      setForm({ name: "", email: "", totalSpend: "" });
      fetchCustomers();
    } catch (err) {
      alert("Save failed");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%)" }}>
      <Navbar loggedIn={true} />
      <main style={{ maxWidth: "900px", margin: "3rem auto", background: "#fff", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "2.5rem 2rem" }}>
        <h1 style={{ color: "#2d3e50", fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem" }}>Customer Management</h1>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required style={inputStyle} />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required style={inputStyle} />
          <input name="totalSpend" value={form.totalSpend} onChange={handleChange} placeholder="Total Spend" required style={inputStyle} />
          <button type="submit" style={btnStyle}>{editing ? "Update" : "Add"}</button>
          {editing && <button type="button" style={btnStyle} onClick={() => { setEditing(null); setForm({ name: "", email: "", totalSpend: "" }); }}>Cancel</button>}
        </form>
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#f5f7fa", borderRadius: "8px" }}>
          <thead>
            <tr style={{ background: "#e0e7ef" }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Total Spend</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4}>Loading...</td></tr>
            ) : customers.length === 0 ? (
              <tr><td colSpan={4}>No customers found.</td></tr>
            ) : customers.map(c => (
              <tr key={c._id}>
                <td style={tdStyle}>{c.name}</td>
                <td style={tdStyle}>{c.email}</td>
                <td style={tdStyle}>{c.totalSpend}</td>
                <td style={tdStyle}>
                  <button style={btnStyle} onClick={() => handleEdit(c)}>Edit</button>
                  <button style={{ ...btnStyle, background: "#ff6f61", color: "#fff" }} onClick={() => handleDelete(c._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

const inputStyle = {
  padding: "0.5rem 1rem",
  borderRadius: "6px",
  border: "1px solid #e0e7ef",
  fontSize: "1rem"
};
const btnStyle = {
  background: "#2d3e50",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  padding: "0.5rem 1.2rem",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};
const thStyle = {
  padding: "0.8rem",
  textAlign: "left",
  color: "#2d3e50",
  fontWeight: 700
};
const tdStyle = {
  padding: "0.8rem",
  borderBottom: "1px solid #e0e7ef"
};

export default CustomerManagement;

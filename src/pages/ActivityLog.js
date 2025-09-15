import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

const ActivityLog = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
        // For demo, fetch all campaigns and show their creation as log entries
        const campaigns = await API.get("/campaigns");
        const campaignLogs = campaigns.data.map(c => ({
          type: "Campaign Created",
          name: c.name,
          date: new Date(c.createdAt).toLocaleString(),
          details: `Audience: ${c.audienceSize}, Sent: ${c.messagesSent}, Failed: ${c.messagesFailed}`
        }));
        setLogs(campaignLogs);
      } catch (err) {
        setLogs([{ type: "Error", name: "Failed to fetch logs", date: new Date().toLocaleString(), details: err.message }]);
      }
      setLoading(false);
    };
    fetchLogs();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%)" }}>
      <Navbar loggedIn={true} />
      <main style={{ maxWidth: "900px", margin: "3rem auto", background: "#fff", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "2.5rem 2rem" }}>
        <h1 style={{ color: "#2d3e50", fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem" }}>Activity Log</h1>
        {loading ? <p>Loading...</p> : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {logs.map((log, i) => (
              <li key={i} style={{ marginBottom: "1.5rem", background: "#f5f7fa", borderRadius: "8px", padding: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ fontWeight: 700, color: log.type === "Error" ? "#ff6f61" : "#2d3e50" }}>{log.type}</div>
                <div style={{ color: "#4a5a6a" }}>{log.name}</div>
                <div style={{ fontSize: "0.95rem", color: "#888" }}>{log.date}</div>
                <div style={{ color: "#2d3e50", marginTop: "0.5rem" }}>{log.details}</div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default ActivityLog;

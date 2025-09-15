import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
// For charting, use a simple library like chart.js or recharts. Here, we'll use a basic SVG bar chart for simplicity.

const CampaignStats = () => {
  const [campaigns, setCampaigns] = useState([]);
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await API.get("/campaigns");
        setCampaigns(res.data);
      } catch (err) {
        alert("Failed to fetch campaigns");
      }
    };
    fetchCampaigns();
  }, []);

  // Prepare data for chart
  const data = campaigns.map(c => ({
    name: c.name,
    sent: c.messagesSent,
    failed: c.messagesFailed,
    audience: c.audienceSize
  }));

  // Bar chart dimensions
  const chartHeight = 200;
  const barWidth = 40;
  const gap = 30;
  const maxSent = Math.max(...data.map(d => d.sent), 1);
  const maxFailed = Math.max(...data.map(d => d.failed), 1);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%)" }}>
      <Navbar loggedIn={true} />
      <main style={{ maxWidth: "900px", margin: "3rem auto", background: "#fff", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "2.5rem 2rem" }}>
        <h1 style={{ color: "#2d3e50", fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem" }}>Campaign Stats</h1>
        {data.length === 0 ? (
          <p>No campaigns found.</p>
        ) : (
          <svg width={data.length * (barWidth + gap)} height={chartHeight + 80} style={{ background: "#f5f7fa", borderRadius: "8px", marginBottom: "3rem" }}>
            {data.map((d, i) => (
              <g key={i}>
                {/* Sent bar */}
                <rect x={i * (barWidth + gap)} y={chartHeight - (d.sent / maxSent) * chartHeight} width={barWidth} height={(d.sent / maxSent) * chartHeight} fill="#2d3e50" />
                {/* Failed bar */}
                <rect x={i * (barWidth + gap) + barWidth / 2} y={chartHeight - (d.failed / maxFailed) * chartHeight} width={barWidth / 2} height={(d.failed / maxFailed) * chartHeight} fill="#ff6f61" />
                {/* Labels: rotated and truncated if too long */}
                <text x={i * (barWidth + gap) + barWidth / 2} y={chartHeight + 60} textAnchor="end" fontSize="12" fill="#2d3e50" transform={`rotate(-30,${i * (barWidth + gap) + barWidth / 2},${chartHeight + 60})`}>
                  {d.name.length > 10 ? d.name.slice(0, 10) + "..." : d.name}
                </text>
              </g>
            ))}
          </svg>
        )}
        <div style={{ display: "flex", gap: "2rem", justifyContent: "center" }}>
          <div style={{ background: "#e0e7ef", borderRadius: "12px", padding: "1.5rem", minWidth: "220px", textAlign: "center" }}>
            <h3 style={{ color: "#2d3e50", fontWeight: 700 }}>Total Campaigns</h3>
            <p style={{ color: "#ff6f61", fontSize: "1.5rem", fontWeight: 700 }}>{data.length}</p>
          </div>
          <div style={{ background: "#e0e7ef", borderRadius: "12px", padding: "1.5rem", minWidth: "220px", textAlign: "center" }}>
            <h3 style={{ color: "#2d3e50", fontWeight: 700 }}>Total Audience</h3>
            <p style={{ color: "#ff6f61", fontSize: "1.5rem", fontWeight: 700 }}>{data.reduce((sum, d) => sum + d.audience, 0)}</p>
          </div>
          <div style={{ background: "#e0e7ef", borderRadius: "12px", padding: "1.5rem", minWidth: "220px", textAlign: "center" }}>
            <h3 style={{ color: "#2d3e50", fontWeight: 700 }}>Delivery Rate</h3>
            <p style={{ color: "#ff6f61", fontSize: "1.5rem", fontWeight: 700 }}>
              {data.length === 0 ? "-" : `${Math.round(100 * data.reduce((sum, d) => sum + d.sent, 0) / (data.reduce((sum, d) => sum + d.sent + d.failed, 0) || 1))}%`}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CampaignStats;

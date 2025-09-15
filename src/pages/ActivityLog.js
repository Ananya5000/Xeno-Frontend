
import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

const fontStyle = {
  fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Arial', sans-serif"
};

const reviewData = [
  {
    name: "Amit Sharma",
    review: "The campaign delivery was seamless and the dashboard is very intuitive. Highly recommended!",
    rating: 5,
    date: "2025-09-10"
  },
  {
    name: "Priya Verma",
    review: "Loved the new activity log and stats. Makes tracking so much easier.",
    rating: 4,
    date: "2025-09-08"
  },
  {
    name: "Rahul Singh",
    review: "Professional UI and great support. Would like to see more analytics features.",
    rating: 4,
    date: "2025-09-06"
  }
];


const getInitialSentiments = () => reviewData.map(() => ({ loading: false, result: null, error: null }));


const ActivityLog = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sentiments, setSentiments] = useState(getInitialSentiments());

  
  const handleSentiment = async (idx, text) => {
    setSentiments(s => s.map((v, i) => i === idx ? { ...v, loading: true, error: null } : v));
    try {
      const res = await API.post("/ai/sentiment", { text });
      setSentiments(s => s.map((v, i) => i === idx ? { ...v, loading: false, result: res.data, error: null } : v));
    } catch (err) {
      setSentiments(s => s.map((v, i) => i === idx ? { ...v, loading: false, error: "Failed to analyze sentiment" } : v));
    }
  };

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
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
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e9d6f7 0%, #fff 100%)", ...fontStyle }}>
     
      <header style={{ background: "#b799e3", color: "#fff", padding: "1.5rem 2rem 1.2rem 2rem", fontSize: "2.1rem", fontWeight: 800, letterSpacing: 1, boxShadow: "0 2px 8px #b799e322", borderBottom: "1.5px solid #e9d6f7" }}>
        Activity Log & Reviews
      </header>
      <Navbar loggedIn={true} style={{ background: "#fff", color: "#b799e3", fontWeight: 700, fontSize: "1.1rem", boxShadow: "0 2px 8px #b799e322" }} />
      <main style={{ maxWidth: "950px", margin: "2.5rem auto 2rem auto", background: "#fff", borderRadius: "18px", boxShadow: "0 4px 32px #b799e322", padding: "2.5rem 2rem", border: "1.5px solid #e9d6f7" }}>
        
        <div style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ color: "#7c4d99", fontWeight: 800, fontSize: "1.4rem", marginBottom: "1.2rem", letterSpacing: 0.2 }}>Customer Reviews</h2>
          <div style={{ display: "flex", gap: 24, flexWrap: "nowrap", overflowX: "auto", paddingBottom: 8 }}>
            {reviewData.map((r, i) => (
              <div key={i} style={{ background: "#f8f3fc", borderRadius: 10, boxShadow: "0 2px 8px #b799e311", border: "1.2px solid #e9d6f7", padding: "1.2rem 1.3rem", minWidth: 260, maxWidth: 320, flex: "0 0 260px" }}>
                <div style={{ fontWeight: 700, color: "#7c4d99", fontSize: "1.08rem", marginBottom: 4 }}>{r.name}</div>
                <div style={{ color: "#7c4d99", fontWeight: 500, fontSize: "1.01rem", marginBottom: 6 }}>{r.review}</div>
                <div style={{ color: "#b799e3", fontWeight: 700, fontSize: "1.1rem", marginBottom: 2 }}>{"★".repeat(r.rating)}<span style={{ color: "#e9d6f7", fontWeight: 400 }}>{"★".repeat(5 - r.rating)}</span></div>
                <div style={{ color: "#b799e3", fontSize: "0.97rem" }}>{r.date}</div>
                <button
                  style={{ marginTop: 10, background: "#b799e3", color: "#fff", border: "none", borderRadius: 6, padding: "0.4rem 0.9rem", fontWeight: 700, cursor: "pointer", fontSize: 15, boxShadow: "0 1px 4px #b799e322" }}
                  onClick={() => handleSentiment(i, r.review)}
                  disabled={sentiments[i]?.loading}
                >
                  {sentiments[i]?.loading ? "Analyzing..." : "Sentiment Analysis"}
                </button>
                {sentiments[i]?.result && (
                  <div style={{ marginTop: 8, color: "#7c4d99", fontWeight: 600, fontSize: 15 }}>
                    Sentiment: <span style={{ fontWeight: 800 }}>{sentiments[i].result.sentiment} {sentiments[i].result.emoji}</span> <span style={{ color: "#b799e3", fontWeight: 500, fontSize: 14 }}>(Confidence: {sentiments[i].result.confidence})</span>
                  </div>
                )}
                {sentiments[i]?.error && (
                  <div style={{ marginTop: 8, color: "#e63946", fontWeight: 600, fontSize: 15 }}>{sentiments[i].error}</div>
                )}
              </div>
            ))}
          </div>
        </div>
        <h1 style={{ color: "#7c4d99", fontSize: "2rem", fontWeight: 800, marginBottom: "1.5rem", letterSpacing: 0.5 }}>Recent Activity</h1>
        {loading ? <p style={{ color: "#7c4d99", fontWeight: 600 }}>Loading...</p> : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {logs.map((log, i) => (
              <li key={i} style={{ marginBottom: "1.5rem", background: "#f8f3fc", borderRadius: "10px", padding: "1.2rem 1.3rem", boxShadow: "0 2px 8px #b799e311", border: "1.2px solid #e9d6f7" }}>
                <div style={{ fontWeight: 700, color: log.type === "Error" ? "#e63946" : "#7c4d99", fontSize: "1.08rem" }}>{log.type}</div>
                <div style={{ color: "#7c4d99", fontWeight: 600, fontSize: "1.05rem" }}>{log.name}</div>
                <div style={{ fontSize: "0.97rem", color: "#b799e3", fontWeight: 500 }}>{log.date}</div>
                <div style={{ color: "#7c4d99", marginTop: "0.5rem", fontWeight: 500 }}>{log.details}</div>
              </li>
            ))}
          </ul>
        )}
      </main>
      
      <footer style={{ marginTop: 32, color: "#b799e3", fontSize: 14, letterSpacing: 0.2, textAlign: "center", padding: "1.2rem 0 1.5rem 0", background: "#fff" }}>
        &copy; {new Date().getFullYear()} Xeno CRM &mdash; Enterprise Edition
      </footer>
    </div>
  );
};

export default ActivityLog;

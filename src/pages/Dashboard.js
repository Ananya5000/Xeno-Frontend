import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const statsBox = {
  background: "#e0e7ef",
  borderRadius: "12px",
  padding: "1.5rem",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  minWidth: "220px",
  textAlign: "center",
  margin: "1rem",
  transition: "transform 0.3s ease, box-shadow 0.3s ease"
};

const cardStyle = {
  background: "#fff",
  borderRadius: "12px",
  padding: "1.5rem",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  margin: "1rem 0",
  transition: "transform 0.3s ease, box-shadow 0.3s ease"
};

const reviewCard = {
  background: "#fff",
  borderRadius: "12px",
  padding: "1.5rem",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  margin: "1rem",
  transition: "transform 0.3s ease",
  position: "relative"
};

const activityItem = {
  display: "flex",
  alignItems: "center",
  padding: "0.8rem 0",
  borderBottom: "1px solid #f0f0f0"
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [campaigns, setCampaigns] = useState([]);
  
  // Get user info from localStorage
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData) {
      setUser(userData);
      
      // If it's a new user, update their status to "not new" after first visit
      if (userData.isNewUser) {
        // Update user on backend
        fetch(`/api/customers/${userData.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ isNewUser: false })
        })
        .then(response => response.json())
        .then(data => {
          // Update local storage
          const updatedUser = { ...userData, isNewUser: false };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          setUser(updatedUser);
          
          // Show welcome message for new users
          alert(`Welcome to Campaign Manager, ${userData.name}! Start by creating your first campaign.`);
        })
        .catch(error => console.error('Error updating user:', error));
      } else {
        // Fetch user's campaigns if returning user
        fetchCampaigns();
      }
    }
    setIsLoading(false);
  }, []);

  // Function to fetch user's campaigns
  const fetchCampaigns = () => {
    fetch('/api/campaigns', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })
    .then(response => response.json())
    .then(data => {
      setCampaigns(data);
    })
    .catch(error => console.error('Error fetching campaigns:', error));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // For new users, show zero campaigns
  const stats = user && user.isNewUser ? [
    { label: "Total Campaigns", value: 0, icon: "📊" },
    { label: "Audience Reached", value: 0, icon: "👥" },
    { label: "Active Segments", value: 0, icon: "🎯" },
    { label: "Delivery Rate", value: "0%", icon: "📬" }
  ] : [
    { label: "Total Campaigns", value: campaigns.length, icon: "📊" },
    { label: "Audience Reached", value: campaigns.reduce((sum, campaign) => sum + (campaign.audienceSize || 0), 0).toLocaleString(), icon: "👥" },
    { label: "Active Segments", value: campaigns.filter(c => c.status === 'PROCESSING').length, icon: "🎯" },
    { label: "Delivery Rate", value: campaigns.length ? 
        `${Math.round(campaigns.reduce((sum, campaign) => {
          const total = (campaign.messagesSent || 0) + (campaign.messagesFailed || 0);
          return sum + (total ? (campaign.messagesSent / total) * 100 : 0);
        }, 0) / campaigns.length)}%` : "0%", icon: "📬" }
  ];

  // Fake reviews data
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp Inc.",
      rating: 5,
      comment: "This platform has transformed our marketing campaigns. The analytics are incredibly detailed and have helped us optimize our strategies effectively.",
      date: "2023-10-15"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager",
      company: "InnovateX",
      rating: 4,
      comment: "Great features and intuitive interface. The segmentation tools are powerful and have significantly improved our targeting.",
      date: "2023-10-10"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Digital Strategist",
      company: "GrowthMinders",
      rating: 5,
      comment: "The campaign creation process is streamlined and efficient. Our team's productivity has increased by 40% since implementing this solution.",
      date: "2023-10-05"
    }
  ];

  // Recent activity data
  const recentActivity = user && user.isNewUser ? [] : [
    { id: 1, action: "Campaign 'Summer Sale' launched", time: "2 hours ago", icon: "🚀" },
    { id: 2, action: "New segment 'High-value customers' created", time: "5 hours ago", icon: "👥" },
    { id: 3, action: "Report Q3 performance exported", time: "1 day ago", icon: "📊" },
    { id: 4, action: "Team member Alex added to project", time: "2 days ago", icon: "👤" },
    { id: 5, action: "Campaign settings updated", time: "3 days ago", icon: "⚙️" }
  ];

  // Upcoming campaigns
  const upcomingCampaigns = user && user.isNewUser ? [] : 
    campaigns.filter(campaign => campaign.status !== 'COMPLETED');

  // Performance metrics
  const performanceMetrics = user && user.isNewUser ? [
    { metric: "Open Rate", value: "0%", change: "0%" },
    { metric: "Click Rate", value: "0%", change: "0%" },
    { metric: "Conversion", value: "0%", change: "0%" },
    { metric: "Revenue", value: "$0", change: "$0" }
  ] : [
    { metric: "Open Rate", value: "24.5%", change: "+2.3%" },
    { metric: "Click Rate", value: "4.2%", change: "+0.8%" },
    { metric: "Conversion", value: "1.8%", change: "+0.3%" },
    { metric: "Revenue", value: "$12,450", change: "+$2,100" }
  ];

  // Render star rating
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} style={{ color: i < rating ? "#ffc107" : "#e0e0e0", fontSize: "1.2rem" }}>★</span>
    ));
  };

  // Get user initials safely
  const getUserInitials = () => {
    if (!user || !user.name) return 'U';
    return user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // Get user name safely
  const getUserName = () => {
    return user ? user.name : "User";
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%" }}>
      <Navbar loggedIn={true} />
      
      {/* Header Section */}
      <header style={{ background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", padding: "1rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ color: "#2d3e50", fontSize: "1.8rem", fontWeight: 700 }}>
              Welcome back, {getUserName()}!
            </h1>
            <p style={{ color: "#6c757d" }}>
              {user && user.isNewUser 
                ? "Get started by creating your first campaign." 
                : "Here's what's happening with your campaigns today."}
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#2d3e50", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "bold", marginRight: "0.8rem" }}>
                {getUserInitials()}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>{getUserName()}</p>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "#6c757d" }}>Admin</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: "1200px", margin: "2rem auto", padding: "0 2rem" }}>
        {/* Stats Section */}
        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>Campaign Overview</h2>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
            {stats.map((s, i) => (
              <div 
                key={i} 
                style={{...statsBox, flex: "1", minWidth: "220px", maxWidth: "280px"}}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{s.icon}</div>
                <h3 style={{ color: "#2d3e50", fontWeight: 700, margin: "0.5rem 0" }}>{s.label}</h3>
                <p style={{ color: "#ff6f61", fontSize: "1.8rem", fontWeight: 700, margin: "0" }}>{s.value}</p>
              </div>
            ))}
          </div>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem", marginBottom: "3rem" }}>
          {/* Performance Metrics */}
          <section>
            <h2 style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>Performance Metrics</h2>
            <div style={cardStyle}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                {performanceMetrics.map((metric, i) => (
                  <div key={i}>
                    <p style={{ color: "#6c757d", margin: "0 0 0.5rem 0" }}>{metric.metric}</p>
                    <div style={{ display: "flex", alignItems: "baseline" }}>
                      <p style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700, margin: "0 0.5rem 0 0" }}>{metric.value}</p>
                      <p style={{ color: "#28a745", margin: 0, fontSize: "0.9rem" }}>{metric.change}</p>
                    </div>
                    <div style={{ height: "4px", background: "#e9ecef", borderRadius: "2px", marginTop: "0.5rem" }}>
                      <div style={{ height: "100%", width: `${user && user.isNewUser ? 0 : (70 + i * 10)}%`, background: "#ff6f61", borderRadius: "2px" }}></div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Simple Chart Representation */}
              <div style={{ marginTop: "2rem", height: "200px", background: "#f8f9fa", borderRadius: "8px", padding: "1rem", position: "relative" }}>
                <div style={{ position: "absolute", bottom: "1rem", left: "1rem", right: "1rem", height: "150px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                  {user && user.isNewUser 
                    ? Array(7).fill(0).map((_, i) => (
                        <div key={i} style={{ width: "10%", background: "#ff6f61", borderRadius: "4px 4px 0 0", height: "0%" }}></div>
                      ))
                    : [40, 65, 50, 80, 70, 90, 75].map((height, i) => (
                        <div key={i} style={{ width: "10%", background: "#ff6f61", borderRadius: "4px 4px 0 0", height: `${height}%` }}></div>
                      ))
                  }
                </div>
                <div style={{ position: "absolute", top: "1rem", left: "1rem", color: "#2d3e50", fontWeight: 600 }}>Campaign Performance (Last 7 Days)</div>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section>
            <h2 style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>Recent Activity</h2>
            <div style={cardStyle}>
              {recentActivity.length > 0 ? (
                recentActivity.map(activity => (
                  <div key={activity.id} style={activityItem}>
                    <span style={{ fontSize: "1.5rem", marginRight: "1rem" }}>{activity.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontWeight: 500 }}>{activity.action}</p>
                      <p style={{ margin: 0, fontSize: "0.8rem", color: "#6c757d" }}>{activity.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: "center", color: "#6c757d", padding: "2rem 0" }}>No recent activity. Create your first campaign to get started!</p>
              )}
            </div>
          </section>
        </div>

        {/* Upcoming Campaigns - Now Full Width */}
        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem" }}>Upcoming Campaigns</h2>
          <div style={cardStyle}>
            {upcomingCampaigns.length > 0 ? (
              upcomingCampaigns.map(campaign => (
                <div key={campaign._id} style={{ marginBottom: "1.5rem", paddingBottom: "1.5rem", borderBottom: "1px solid #f0f0f0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <h3 style={{ margin: 0, color: "#2d3e50", fontWeight: 600 }}>{campaign.name}</h3>
                    <span style={{ 
                      padding: "0.2rem 0.6rem", 
                      borderRadius: "20px", 
                      fontSize: "0.8rem",
                      background: campaign.status === "PROCESSING" ? "#e8f5e9" : 
                                  campaign.status === "COMPLETED" ? "#e3f2fd" : "#fff3e0",
                      color: campaign.status === "PROCESSING" ? "#388e3c" : 
                             campaign.status === "COMPLETED" ? "#1976d2" : "#f57c00"
                    }}>
                      {campaign.status}
                    </span>
                  </div>
                  <p style={{ margin: "0 0 0.8rem 0", color: "#6c757d" }}>Audience: {campaign.audienceSize || 0}</p>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                      <span style={{ fontSize: "0.8rem", color: "#6c757d" }}>Messages</span>
                      <span style={{ fontSize: "0.8rem", color: "#2d3e50", fontWeight: 600 }}>
                        {campaign.messagesSent || 0} sent, {campaign.messagesFailed || 0} failed
                      </span>
                    </div>
                    <div style={{ height: "6px", background: "#e9ecef", borderRadius: "3px" }}>
                      <div style={{ 
                        height: "100%", 
                        width: `${(campaign.messagesSent || 0) + (campaign.messagesFailed || 0) > 0 ? 
                          ((campaign.messagesSent || 0) / ((campaign.messagesSent || 0) + (campaign.messagesFailed || 0))) * 100 : 0}%`, 
                        background: "#ff6f61", 
                        borderRadius: "3px" 
                      }}></div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <p style={{ color: "#6c757d", marginBottom: "1rem" }}>No upcoming campaigns yet.</p>
                <button 
                  onClick={() => navigate("/create-campaign")} 
                  style={{ 
                    background: "#ff6f61", 
                    color: "#fff", 
                    border: "none", 
                    borderRadius: "6px", 
                    padding: "0.8rem 2rem", 
                    fontWeight: 700, 
                    cursor: "pointer" 
                  }}
                >
                  Create Your First Campaign
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section style={{ marginBottom: "3rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700 }}>Customer Reviews</h2>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ marginRight: "0.5rem", color: "#6c757d" }}>Average Rating:</span>
              <div style={{ display: "flex", marginRight: "0.5rem" }}>
                {renderStars(4.7)}
              </div>
              <span style={{ fontWeight: 600 }}>4.7</span>
            </div>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {reviews.map(review => (
              <div 
                key={review.id} 
                style={reviewCard}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <div>
                    <h3 style={{ margin: "0 0 0.2rem 0", color: "#2d3e50", fontWeight: 600 }}>{review.name}</h3>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "#6c757d" }}>{review.role}, {review.company}</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    <div style={{ marginBottom: "0.3rem" }}>{renderStars(review.rating)}</div>
                    <span style={{ fontSize: "0.8rem", color: "#6c757d" }}>{review.date}</span>
                  </div>
                </div>
                <p style={{ margin: 0, color: "#495057", lineHeight: "1.5" }}>"{review.comment}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ color: "#2d3e50", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>Quick Actions</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
            <button 
              style={{ 
                background: "#fff", 
                border: "1px solid #dee2e6", 
                borderRadius: "8px", 
                padding: "1.5rem", 
                textAlign: "center", 
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
              onClick={() => navigate("/campaigns")}
            >
              <span style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📋</span>
              <span style={{ fontWeight: 600 }}>View Campaigns</span>
            </button>
            
            <button 
              style={{ 
                background: "#fff", 
                border: "1px solid #dee2e6", 
                borderRadius: "8px", 
                padding: "1.5rem", 
                textAlign: "center", 
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
              onClick={() => navigate("/create-campaign")}
            >
              <span style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>➕</span>
              <span style={{ fontWeight: 600 }}>Create Campaign</span>
            </button>
            
            <button 
              style={{ 
                background: "#fff", 
                border: "1px solid #dee2e6", 
                borderRadius: "8px", 
                padding: "1.5rem", 
                textAlign: "center", 
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📊</span>
              <span style={{ fontWeight: 600 }}>Analytics</span>
            </button>
            
            <button 
              style={{ 
                background: "#fff", 
                border: "1px solid #dee2e6", 
                borderRadius: "8px", 
                padding: "1.5rem", 
                textAlign: "center", 
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>👥</span>
              <span style={{ fontWeight: 600 }}>Audience</span>
            </button>
          </div>
        </section>

        {/* Action Buttons */}
        <div style={{ textAlign: "center", margin: "3rem 0" }}>
          <button 
            onClick={() => navigate("/campaigns")} 
            style={{ 
              marginRight: "1rem", 
              background: "#2d3e50", 
              color: "#fff", 
              border: "none", 
              borderRadius: "6px", 
              padding: "0.8rem 2rem", 
              fontWeight: 700, 
              fontSize: "1.1rem", 
              cursor: "pointer", 
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            View Campaigns
          </button>
          <button 
            onClick={() => navigate("/create-campaign")} 
            style={{ 
              marginRight: "1rem", 
              background: "#ff6f61", 
              color: "#fff", 
              border: "none", 
              borderRadius: "6px", 
              padding: "0.8rem 2rem", 
              fontWeight: 700, 
              fontSize: "1.1rem", 
              cursor: "pointer", 
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            Create Campaign
          </button>
          <button 
            onClick={handleLogout} 
            style={{ 
              background: "#fff", 
              color: "#2d3e50", 
              border: "1px solid #dee2e6", 
              borderRadius: "6px", 
              padding: "0.8rem 2rem", 
              fontWeight: 700, 
              fontSize: "1.1rem", 
              cursor: "pointer", 
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            Logout
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ background: "#2d3e50", color: "#fff", padding: "3rem 0 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", marginBottom: "2rem" }}>
            <div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem", color: "#fff" }}>Campaign Manager</h3>
              <p style={{ color: "#adb5bd", lineHeight: "1.6" }}>Streamline your marketing campaigns with our powerful analytics and management tools.</p>
            </div>
            
            <div>
              <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem", color: "#fff" }}>Product</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Features</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Solutions</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Pricing</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Tutorials</a></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem", color: "#fff" }}>Company</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>About</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Careers</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Blog</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1rem", color: "#fff" }}>Support</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Help Center</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Contact Us</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Privacy Policy</a></li>
                <li style={{ marginBottom: "0.5rem" }}><a href="#" style={{ color: "#adb5bd", textDecoration: "none" }}>Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div style={{ borderTop: "1px solid #495057", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
            <p style={{ color: "#adb5bd", margin: 0 }}>© 2023 Campaign Manager. All rights reserved.</p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <a href="#" style={{ color: "#adb5bd", fontSize: "1.2rem" }}>📱</a>
              <a href="#" style={{ color: "#adb5bd", fontSize: "1.2rem" }}>💬</a>
              <a href="#" style={{ color: "#adb5bd", fontSize: "1.2rem" }}>📸</a>
              <a href="#" style={{ color: "#adb5bd", fontSize: "1.2rem" }}>🐦</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
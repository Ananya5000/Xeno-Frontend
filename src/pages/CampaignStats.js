import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

const CampaignStats = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await API.get("/campaigns");
        setCampaigns(res.data);
      } catch (err) {
        console.error("Failed to fetch campaigns", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);
 
  const data = campaigns.map(c => ({
    id: c._id,
    name: c.name,
    sent: c.messagesSent || 0,
    failed: c.messagesFailed || 0,
    audience: c.audienceSize || 0,
    status: c.status || "UNKNOWN"
  }));
 
  // Calculate statistics
  const totalCampaigns = data.length;
  const totalAudience = data.reduce((sum, d) => sum + d.audience, 0);
  const totalSent = data.reduce((sum, d) => sum + d.sent, 0);
  const totalFailed = data.reduce((sum, d) => sum + d.failed, 0);
  const deliveryRate = totalSent + totalFailed > 0 
    ? Math.round((totalSent / (totalSent + totalFailed)) * 100) 
    : 0;

  // Find max values for chart scaling
  const maxSent = Math.max(...data.map(d => d.sent), 1);
  const maxFailed = Math.max(...data.map(d => d.failed), 1);
  const maxValue = Math.max(maxSent, maxFailed);

  // Status colors
  const getStatusColor = (status) => {
    switch (status) {
      case "COMPLETED": return "#28a745";
      case "PROCESSING": return "#007bff";
      case "FAILED": return "#dc3545";
      default: return "#6c757d";
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #e0e7ef 0%, #f5f7fa 100%)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <Navbar loggedIn={true} />
      
      <main style={{ 
        maxWidth: "1200px", 
        margin: "2rem auto", 
        background: "#fff", 
        borderRadius: "16px", 
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)", 
        padding: "2.5rem" 
      }}>
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          marginBottom: "2rem" 
        }}>
          <div>
            <h1 style={{ 
              color: "#2d3e50", 
              fontSize: "2rem", 
              fontWeight: 700, 
              margin: 0 
            }}>
              Campaign Statistics
            </h1>
            <p style={{ 
              color: "#6c757d", 
              margin: "5px 0 0 0" 
            }}>
              Overview of your campaign performance
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
          gap: "1.5rem", 
          marginBottom: "2.5rem" 
        }}>
          <div style={{ 
            background: "linear-gradient(135deg, #6c63ff 0%, #5a52d5 100%)", 
            borderRadius: "12px", 
            padding: "1.5rem", 
            color: "#fff",
            boxShadow: "0 4px 12px rgba(108, 99, 255, 0.2)"
          }}>
            <h3 style={{ 
              fontWeight: 600, 
              margin: "0 0 0.5rem 0", 
              fontSize: "1rem", 
              opacity: 0.9 
            }}>
              Total Campaigns
            </h3>
            <p style={{ 
              fontSize: "2rem", 
              fontWeight: 700, 
              margin: 0 
            }}>
              {totalCampaigns}
            </p>
          </div>
          
          <div style={{ 
            background: "linear-gradient(135deg, #ff6f61 0%, #e85d54 100%)", 
            borderRadius: "12px", 
            padding: "1.5rem", 
            color: "#fff",
            boxShadow: "0 4px 12px rgba(255, 111, 97, 0.2)"
          }}>
            <h3 style={{ 
              fontWeight: 600, 
              margin: "0 0 0.5rem 0", 
              fontSize: "1rem", 
              opacity: 0.9 
            }}>
              Total Audience
            </h3>
            <p style={{ 
              fontSize: "2rem", 
              fontWeight: 700, 
              margin: 0 
            }}>
              {totalAudience.toLocaleString()}
            </p>
          </div>
          
          <div style={{ 
            background: "linear-gradient(135deg, #28a745 0%, #218838 100%)", 
            borderRadius: "12px", 
            padding: "1.5rem", 
            color: "#fff",
            boxShadow: "0 4px 12px rgba(40, 167, 69, 0.2)"
          }}>
            <h3 style={{ 
              fontWeight: 600, 
              margin: "0 0 0.5rem 0", 
              fontSize: "1rem", 
              opacity: 0.9 
            }}>
              Delivery Rate
            </h3>
            <p style={{ 
              fontSize: "2rem", 
              fontWeight: 700, 
              margin: 0 
            }}>
              {deliveryRate}%
            </p>
          </div>
        </div>

        {/* Chart Section */}
        <div style={{ 
          background: "#f8f9fa", 
          borderRadius: "12px", 
          padding: "2rem", 
          marginBottom: "2rem" 
        }}>
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            marginBottom: "1.5rem" 
          }}>
            <h2 style={{ 
              color: "#2d3e50", 
              fontSize: "1.5rem", 
              fontWeight: 600, 
              margin: 0 
            }}>
              Campaign Performance
            </h2>
            
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", marginRight: "1.5rem" }}>
                <div style={{ 
                  width: "14px", 
                  height: "14px", 
                  background: "#4361ee", 
                  borderRadius: "3px", 
                  marginRight: "6px" 
                }}></div>
                <span style={{ fontSize: "0.9rem", color: "#495057" }}>Messages Sent</span>
              </div>
              
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={{ 
                  width: "14px", 
                  height: "14px", 
                  background: "#ff6b6b", 
                  borderRadius: "3px", 
                  marginRight: "6px" 
                }}></div>
                <span style={{ fontSize: "0.9rem", color: "#495057" }}>Messages Failed</span>
              </div>
            </div>
          </div>
          
          {loading ? (
            <div style={{ 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center", 
              height: "300px" 
            }}>
              <div style={{ color: "#6c757d" }}>Loading campaign data...</div>
            </div>
          ) : data.length === 0 ? (
            <div style={{ 
              display: "flex", 
              flexDirection: "column", 
              justifyContent: "center", 
              alignItems: "center", 
              height: "300px",
              color: "#6c757d" 
            }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📊</div>
              <h3 style={{ margin: "0 0 0.5rem 0" }}>No campaign data available</h3>
              <p>Create campaigns to see performance statistics</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <div style={{ 
                display: "flex", 
                alignItems: "flex-end", 
                height: "300px", 
                paddingBottom: "50px",
                minWidth: `${data.length * 120}px` 
              }}>
                {data.map((campaign, index) => {
                  const sentHeight = maxValue > 0 ? (campaign.sent / maxValue) * 250 : 0;
                  const failedHeight = maxValue > 0 ? (campaign.failed / maxValue) * 250 : 0;
                  
                  return (
                    <div key={campaign.id} style={{ 
                      display: "flex", 
                      flexDirection: "column", 
                      alignItems: "center", 
                      marginRight: index < data.length - 1 ? "40px" : "0",
                      flex: 1,
                      maxWidth: "80px" 
                    }}>
                      {/* Campaign name */}
                      <div style={{ 
                        textAlign: "center", 
                        marginBottom: "15px",
                        height: "40px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <span style={{ 
                          fontSize: "0.8rem", 
                          color: "#495057",
                          fontWeight: 500,
                          textAlign: "center",
                          maxWidth: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap"
                        }}>
                          {campaign.name}
                        </span>
                      </div>
                      
                      {/* Chart bars */}
                      <div style={{ 
                        width: "100%", 
                        display: "flex", 
                        justifyContent: "center", 
                        height: "250px", 
                        position: "relative" 
                      }}>
                        {/* Messages Sent Bar */}
                        <div style={{ 
                          width: "30px", 
                          background: "#4361ee", 
                          borderRadius: "6px 6px 0 0", 
                          height: `${sentHeight}px`,
                          position: "absolute",
                          bottom: "0",
                          transition: "height 0.5s ease"
                        }}>
                          <div style={{ 
                            position: "absolute", 
                            top: "-25px", 
                            left: 0, 
                            right: 0, 
                            textAlign: "center",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color: "#4361ee"
                          }}>
                            {campaign.sent}
                          </div>
                        </div>
                        
                        {/* Messages Failed Bar */}
                        <div style={{ 
                          width: "30px", 
                          background: "#ff6b6b", 
                          borderRadius: "6px 6px 0 0", 
                          height: `${failedHeight}px`,
                          position: "absolute",
                          bottom: "0",
                          transition: "height 0.5s ease",
                          marginLeft: "35px"
                        }}>
                          <div style={{ 
                            position: "absolute", 
                            top: "-25px", 
                            left: 0, 
                            right: 0, 
                            textAlign: "center",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color: "#ff6b6b"
                          }}>
                            {campaign.failed}
                          </div>
                        </div>
                      </div>
                      
                      {/* Status indicator */}
                      <div style={{ 
                        marginTop: "15px",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        background: `${getStatusColor(campaign.status)}20`,
                        color: getStatusColor(campaign.status)
                      }}>
                        {campaign.status}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Campaign Details Table */}
        <div style={{ 
          background: "#fff", 
          borderRadius: "12px", 
          border: "1px solid #e9ecef",
          overflow: "hidden" 
        }}>
          <div style={{ 
            padding: "1.25rem 1.5rem", 
            borderBottom: "1px solid #e9ecef",
            background: "#f8f9fa" 
          }}>
            <h2 style={{ 
              color: "#2d3e50", 
              fontSize: "1.25rem", 
              fontWeight: 600, 
              margin: 0 
            }}>
              Campaign Details
            </h2>
          </div>
          
          {loading ? (
            <div style={{ 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center", 
              padding: "3rem" 
            }}>
              <div style={{ color: "#6c757d" }}>Loading campaign data...</div>
            </div>
          ) : data.length === 0 ? (
            <div style={{ 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center", 
              padding: "3rem",
              color: "#6c757d" 
            }}>
              <p>No campaigns found</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ 
                width: "100%", 
                borderCollapse: "collapse",
                fontSize: "0.9rem"
              }}>
                <thead>
                  <tr style={{ 
                    background: "#f8f9fa", 
                    color: "#495057",
                    textAlign: "left"
                  }}>
                    <th style={{ padding: "12px 15px", fontWeight: "600" }}>Campaign Name</th>
                    <th style={{ padding: "12px 15px", fontWeight: "600" }}>Audience</th>
                    <th style={{ padding: "12px 15px", fontWeight: "600" }}>Sent</th>
                    <th style={{ padding: "12px 15px", fontWeight: "600" }}>Failed</th>
                    <th style={{ padding: "12px 15px", fontWeight: "600" }}>Success Rate</th>
                    <th style={{ padding: "12px 15px", fontWeight: "600" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((campaign) => {
                    const successRate = campaign.sent + campaign.failed > 0
                      ? Math.round((campaign.sent / (campaign.sent + campaign.failed)) * 100)
                      : 0;
                      
                    return (
                      <tr key={campaign.id} style={{ 
                        borderBottom: "1px solid #e9ecef",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#f8f9fa"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "#fff"}
                      >
                        <td style={{ padding: "12px 15px", fontWeight: 500 }}>
                          {campaign.name}
                        </td>
                        <td style={{ padding: "12px 15px" }}>
                          {campaign.audience.toLocaleString()}
                        </td>
                        <td style={{ padding: "12px 15px" }}>
                          {campaign.sent.toLocaleString()}
                        </td>
                        <td style={{ padding: "12px 15px" }}>
                          {campaign.failed.toLocaleString()}
                        </td>
                        <td style={{ padding: "12px 15px" }}>
                          <span style={{
                            fontWeight: 600,
                            color: successRate >= 90 ? "#28a745" : 
                                   successRate >= 70 ? "#ffc107" : "#dc3545"
                          }}>
                            {successRate}%
                          </span>
                        </td>
                        <td style={{ padding: "12px 15px" }}>
                          <span style={{
                            display: "inline-block",
                            padding: "4px 10px",
                            borderRadius: "20px",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            background: `${getStatusColor(campaign.status)}20`,
                            color: getStatusColor(campaign.status)
                          }}>
                            {campaign.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CampaignStats;
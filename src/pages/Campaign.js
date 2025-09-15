import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Campaigns = () => {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  
  
  const [prompt, setPrompt] = useState("");
  const [ruleResult, setRuleResult] = useState(null);
  const [ruleLoading, setRuleLoading] = useState(false);
  const [ruleError, setRuleError] = useState(null);
  const [fallbackUsed, setFallbackUsed] = useState(false);
  
 
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [campaignName, setCampaignName] = useState("");
  const [selectedRules, setSelectedRules] = useState(null);
  const [audienceSize, setAudienceSize] = useState(0);
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await API.get("/campaigns");
        setCampaigns(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

 
  const handleGenerateRule = async () => {
    setRuleLoading(true);
    setRuleError(null);
    setRuleResult(null);
    setFallbackUsed(false);
    try {
      const res = await API.post("/ai/nl-to-rules", { prompt });
      setRuleResult(res.data.rules);
      setFallbackUsed(res.data.fallback);
      
      
      setAudienceSize(Math.floor(Math.random() * 5000) + 100);
    } catch (err) {
      setRuleError("Failed to generate rules");
      setFallbackUsed(true);
    }
    setRuleLoading(false);
  };

 
  const handleCreateCampaign = async () => {
    if (!campaignName.trim() || !selectedRules) {
      setCreateError("Campaign name and rules are required");
      return;
    }
    
    setCreateLoading(true);
    setCreateError(null);
    
    try {
      const res = await API.post("/campaigns", {
        name: campaignName,
        rules: selectedRules
      });
      
      
      setCampaignName("");
      setSelectedRules(null);
      setRuleResult(null);
      setPrompt("");
      setShowCreateForm(false);
      
    
      const campaignsRes = await API.get("/campaigns");
      setCampaigns(campaignsRes.data);
      
      
      navigate(`/campaigns/${res.data._id}`);
    } catch (err) {
      setCreateError("Failed to create campaign");
    }
    setCreateLoading(false);
  };

  
  const handleUseRules = () => {
    setSelectedRules(ruleResult);
    setShowCreateForm(true);
  };

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  
  const getStatusColor = (status) => {
    switch (status) {
      case "COMPLETED": return "#28a745";
      case "PROCESSING": return "#007bff";
      case "FAILED": return "#dc3545";
      default: return "#6c757d";
    }
  };

 
  const thStyle = {
    padding: "1rem",
    textAlign: "left",
    color: "#2d3e50",
    fontWeight: 700,
    background: "#e0e7ef",
    borderBottom: "2px solid #d0dae6"
  };
  
  const tdStyle = {
    padding: "1rem",
    borderBottom: "1px solid #e0e7ef",
    color: "#495057"
  };

  return (
    <div style={{ 
      padding: "30px", 
      maxWidth: "1200px", 
      margin: "0 auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "30px",
        borderBottom: "1px solid #e9ecef",
        paddingBottom: "15px"
      }}>
        <div>
          <h1 style={{ 
            margin: 0, 
            fontSize: "2rem", 
            color: "#343a40",
            fontWeight: 600
          }}>
            Campaign Management
          </h1>
          <p style={{ 
            margin: "5px 0 0 0", 
            color: "#6c757d",
            fontSize: "1rem"
          }}>
            Create and manage your marketing campaigns
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          style={{
            background: "#6c63ff",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "12px 24px",
            fontWeight: "600",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 6px rgba(108, 99, 255, 0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#5a52d5"}
          onMouseLeave={(e) => e.currentTarget.style.background = "#6c63ff"}
        >
          {showCreateForm ? "Cancel" : "Create Campaign"}
        </button>
      </div>

      
      {showCreateForm && (
        <div style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "25px",
          marginBottom: "30px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
          border: "1px solid #e9ecef"
        }}>
          <h2 style={{ 
            marginTop: 0, 
            marginBottom: "20px", 
            color: "#343a40",
            fontSize: "1.5rem",
            fontWeight: "600"
          }}>
            Create New Campaign
          </h2>
          
          <div style={{ marginBottom: "20px" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "8px", 
              fontWeight: "600",
              color: "#495057"
            }}>
              Campaign Name
            </label>
            <input
              type="text"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="e.g., Summer Sale Campaign"
              style={{
                width: "100%",
                padding: "12px 15px",
                borderRadius: "8px",
                border: "1px solid #ced4da",
                fontSize: "1rem",
                transition: "border-color 0.3s"
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = "#6c63ff"}
              onBlur={(e) => e.currentTarget.style.borderColor = "#ced4da"}
            />
          </div>

         
          <div style={{
            background: "#f8f9fa",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            border: "1px solid #e9ecef"
          }}>
            <h3 style={{ 
              marginTop: 0, 
              marginBottom: "15px", 
              color: "#495057",
              fontSize: "1.2rem",
              fontWeight: "600"
            }}>
              AI-Powered Audience Segmentation (Powered by Groq)
            </h3>
            
            <div style={{ marginBottom: "15px" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "8px", 
                fontWeight: "500",
                color: "#495057"
              }}>
                Describe your audience in natural language:
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., People who haven't shopped in 6 months and spent over ₹5K"
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  borderRadius: "8px",
                  border: "1px solid #ced4da",
                  minHeight: "100px",
                  fontSize: "1rem",
                  resize: "vertical",
                  transition: "border-color 0.3s"
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = "#6c63ff"}
                onBlur={(e) => e.currentTarget.style.borderColor = "#ced4da"}
              />
            </div>
            
            <button
              onClick={handleGenerateRule}
              disabled={ruleLoading || !prompt.trim()}
              style={{
                background: "#6c63ff",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                fontWeight: "600",
                fontSize: "0.95rem",
                cursor: ruleLoading || !prompt.trim() ? "not-allowed" : "pointer",
                opacity: ruleLoading || !prompt.trim() ? 0.7 : 1,
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                if (!ruleLoading && prompt.trim()) {
                  e.currentTarget.style.background = "#5a52d5";
                }
              }}
              onMouseLeave={(e) => e.currentTarget.style.background = "#6c63ff"}
            >
              {ruleLoading ? "Generating..." : "Generate Rules"}
            </button>
            
            {ruleResult && (
              <div style={{
                marginTop: "15px",
                padding: "15px",
                background: "#fff",
                borderRadius: "8px",
                border: "1px solid #dee2e6"
              }}>
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center",
                  marginBottom: "10px"
                }}>
                  <h4 style={{ 
                    margin: 0, 
                    color: "#495057",
                    fontWeight: "600"
                  }}>
                    Generated Rules:
                  </h4>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <span style={{
                      background: "#e9ecef",
                      color: "#495057",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "0.85rem",
                      fontWeight: "500",
                      marginRight: "8px"
                    }}>
                      Audience Size: ~{audienceSize}
                    </span>
                    {fallbackUsed && (
                      <span style={{
                        background: "#fff3cd",
                        color: "#856404",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: "0.85rem",
                        fontWeight: "500"
                      }}>
                        Fallback Used
                      </span>
                    )}
                  </div>
                </div>
                <pre style={{
                  margin: 0,
                  padding: "10px",
                  background: "#f8f9fa",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  color: "#495057",
                  overflowX: "auto"
                }}>
                  {JSON.stringify(ruleResult, null, 2)}
                </pre>
                <button
                  onClick={handleUseRules}
                  style={{
                    marginTop: "12px",
                    background: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "8px 16px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "#218838"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "#28a745"}
                >
                  Use These Rules
                </button>
              </div>
            )}
            
            {ruleError && (
              <div style={{
                marginTop: "15px",
                padding: "12px 15px",
                background: "#f8d7da",
                color: "#721c24",
                borderRadius: "6px",
                fontSize: "0.9rem"
              }}>
                {ruleError}
              </div>
            )}
          </div>

        
          {selectedRules && (
            <div style={{
              marginBottom: "20px",
              padding: "15px",
              background: "#e7f3ff",
              borderRadius: "8px",
              border: "1px solid #b3d9ff"
            }}>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "10px"
              }}>
                <h4 style={{ 
                  margin: 0, 
                  color: "#0066cc",
                  fontWeight: "600"
                }}>
                  Selected Rules:
                </h4>
                <span style={{
                  background: "#b3d9ff",
                  color: "#0066cc",
                  padding: "4px 10px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: "500"
                }}>
                  Audience Size: ~{audienceSize}
                </span>
              </div>
              <pre style={{
                margin: 0,
                padding: "10px",
                background: "#fff",
                borderRadius: "6px",
                fontSize: "0.9rem",
                color: "#495057",
                overflowX: "auto"
              }}>
                {JSON.stringify(selectedRules, null, 2)}
              </pre>
            </div>
          )}

          {createError && (
            <div style={{
              marginBottom: "20px",
              padding: "12px 15px",
              background: "#f8d7da",
              color: "#721c24",
              borderRadius: "6px",
              fontSize: "0.9rem"
            }}>
              {createError}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={handleCreateCampaign}
              disabled={createLoading || !campaignName.trim() || !selectedRules}
              style={{
                background: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "12px 24px",
                fontWeight: "600",
                fontSize: "1rem",
                cursor: createLoading || !campaignName.trim() || !selectedRules ? "not-allowed" : "pointer",
                opacity: createLoading || !campaignName.trim() || !selectedRules ? 0.7 : 1,
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                if (!createLoading && campaignName.trim() && selectedRules) {
                  e.currentTarget.style.background = "#218838";
                }
              }}
              onMouseLeave={(e) => e.currentTarget.style.background = "#28a745"}
            >
              {createLoading ? "Creating..." : "Create Campaign"}
            </button>
          </div>
        </div>
      )}

      
      <div style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
        border: "1px solid #e9ecef"
      }}>
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          marginBottom: "20px"
        }}>
          <h2 style={{ 
            marginTop: 0, 
            marginBottom: 0, 
            color: "#343a40",
            fontSize: "1.5rem",
            fontWeight: "600"
          }}>
            Campaign History
          </h2>
          <div style={{ color: "#6c757d", fontSize: "0.9rem" }}>
            {campaigns.length} campaign{campaigns.length !== 1 ? 's' : ''}
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#6c757d" }}>
            Loading campaigns...
          </div>
        ) : campaigns.length === 0 ? (
          <div style={{ 
            textAlign: "center", 
            padding: "40px 0", 
            color: "#6c757d",
            background: "#f8f9fa",
            borderRadius: "8px"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>📭</div>
            <h3 style={{ marginTop: 0, marginBottom: "10px", color: "#495057" }}>
              No campaigns yet
            </h3>
            <p style={{ marginBottom: "20px" }}>
              Create your first campaign to start reaching your customers
            </p>
            <button
              onClick={() => setShowCreateForm(true)}
              style={{
                background: "#6c63ff",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                fontWeight: "600",
                fontSize: "0.95rem",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#5a52d5"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#6c63ff"}
            >
              Create Campaign
            </button>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ 
              width: "100%", 
              borderCollapse: "collapse",
              fontSize: "0.95rem"
            }}>
              <thead>
                <tr style={{ 
                  background: "#f8f9fa", 
                  color: "#495057",
                  textAlign: "left"
                }}>
                  <th style={thStyle}>Campaign Name</th>
                  <th style={thStyle}>Audience Size</th>
                  <th style={thStyle}>Messages Sent</th>
                  <th style={thStyle}>Messages Failed</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Created</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign._id} style={{ 
                    borderBottom: "1px solid #e9ecef",
                    transition: "background 0.2s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "#f8f9fa"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "#fff"}
                  >
                    <td style={tdStyle}>
                      <div style={{ fontWeight: "600" }}>{campaign.name}</div>
                    </td>
                    <td style={tdStyle}>
                      {campaign.audienceSize?.toLocaleString() || 0}
                    </td>
                    <td style={tdStyle}>
                      {campaign.messagesSent?.toLocaleString() || 0}
                    </td>
                    <td style={tdStyle}>
                      {campaign.messagesFailed?.toLocaleString() || 0}
                    </td>
                    <td style={tdStyle}>
                      <span style={{
                        display: "inline-block",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: "0.8rem",
                        fontWeight: "600",
                        background: `${getStatusColor(campaign.status)}20`,
                        color: getStatusColor(campaign.status)
                      }}>
                        {campaign.status || "N/A"}
                      </span>
                    </td>
                    <td style={{ tdStyle, color: "#6c757d" }}>
                      {formatDate(campaign.createdAt)}
                    </td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => navigate(`/campaigns/${campaign._id}`)}
                        style={{
                          background: "#6c63ff",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          padding: "6px 12px",
                          fontWeight: "600",
                          fontSize: "0.85rem",
                          cursor: "pointer",
                          transition: "all 0.3s ease"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#5a52d5"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "#6c63ff"}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Campaigns;
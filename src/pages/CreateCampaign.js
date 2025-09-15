
import React, { useState, useEffect } from "react";
import API from "../api";

const CreateCampaign = () => {
  const [name, setName] = useState("");
  const [rules, setRules] = useState("");
  const [nlPrompt, setNlPrompt] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [conditions, setConditions] = useState([
    { field: "totalSpend", operator: ">", value: "" }
  ]);
  const [logic, setLogic] = useState("AND");
  const [aiTab, setAiTab] = useState("message");
  const [aiMsgObjective, setAiMsgObjective] = useState("");
  const [aiMsgAudience, setAiMsgAudience] = useState("");
  const [aiMsgSuggestions, setAiMsgSuggestions] = useState([]);
  const [aiMsgLoading, setAiMsgLoading] = useState(false);
  const [aiSentimentText, setAiSentimentText] = useState("");
  const [aiSentimentResult, setAiSentimentResult] = useState(null);
  const [aiSentimentLoading, setAiSentimentLoading] = useState(false);


  const handleAIMsgSuggest = async () => {
    if (!aiMsgObjective.trim() || !aiMsgAudience.trim()) return alert("Enter objective and audience size!");
    setAiMsgLoading(true);
    try {
      const res = await API.post("/ai/message-suggestions", { objective: aiMsgObjective, audienceSize: aiMsgAudience });
      setAiMsgSuggestions(res.data.suggestions || []);
    } catch (err) {
      alert("AI failed: " + (err.response?.data?.error || "Unknown error"));
    }
    setAiMsgLoading(false);
  };

 
  const handleAISentiment = async () => {
    if (!aiSentimentText.trim()) return alert("Enter text for sentiment analysis!");
    setAiSentimentLoading(true);
    try {
      const res = await API.post("/ai/sentiment", { text: aiSentimentText });
      setAiSentimentResult(res.data);
    } catch (err) {
      alert("AI failed: " + (err.response?.data?.error || "Unknown error"));
    }
    setAiSentimentLoading(false);
  };
  
  const handleConditionChange = (idx, key, value) => {
    const updated = [...conditions];
    updated[idx][key] = value;
    setConditions(updated);
  };
  const addCondition = () => {
    setConditions([...conditions, { field: "totalSpend", operator: ">", value: "" }]);
  };
  const removeCondition = (idx) => {
    setConditions(conditions.filter((_, i) => i !== idx));
  };
  const buildRulesJSON = () => {
    // Map UI fields to backend rule types
    const fieldToType = {
      totalSpend: "spend",
      visits: "visits",
      lastOrderDate: "inactiveDays"
    };
    const conds = conditions.map(c => {
      let val = c.value;
      if (["totalSpend", "visits"].includes(c.field)) {
        val = isNaN(Number(c.value)) ? c.value : Number(c.value);
      }
      return {
        type: fieldToType[c.field] || c.field,
        operator: c.operator,
        value: val
      };
    });
    // Add logic field to each rule (for AND/OR support in backend)
    conds.forEach(rule => rule.logic = logic);
    return JSON.stringify(conds, null, 2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/campaigns", { name, rules });
      alert("Campaign created: " + res.data.name);
    } catch (err) {
      console.error(err);
      alert("Failed to create campaign: " + (err.response?.data?.message || "Unknown error"));
    }
  };

 const handleAIGenerate = async () => {
  if (!nlPrompt.trim()) return alert("Enter a prompt!");
  setLoadingAI(true);
  try {
    const res = await API.post("/ai/nl-to-rules", { prompt: nlPrompt });
    setRules(JSON.stringify(res.data.rules, null, 2));
  } catch (err) {
    alert("AI failed: " + (err.response?.data?.error || "Unknown error"));
  }
  setLoadingAI(false);
 };


  return (
  <div style={{ padding: "50px" }}>
      <h1>Create Campaign</h1>
  <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Campaign Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <div style={{ margin: "2rem 0", background: "#f5f7fa", borderRadius: "8px", padding: "1rem" }}>
          <h3 style={{ color: "#2d3e50" }}>Audience Rule Builder</h3>

          <div style={{ marginBottom: "1rem" }}>
            <label style={{ marginRight: "1rem" }}>Combine conditions with:</label>
            <select value={logic} onChange={e => setLogic(e.target.value)}>
              <option value="AND">AND</option>
              <option value="OR">OR</option>
            </select>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {conditions.map((cond, idx) => (
              <div key={idx} style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", padding: "1rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "1rem", minWidth: "320px", transition: "all 0.3s" }}>
                <span style={{ fontWeight: 700, color: "#2d3e50", marginRight: "0.5rem" }}>#{idx + 1}</span>
                <select value={cond.field} onChange={e => handleConditionChange(idx, "field", e.target.value)} style={{ fontWeight: 600, color: "#2d3e50" }}>
                  <option value="totalSpend">💰 Total Spend</option>
                  <option value="visits">👀 Visits</option>
                  <option value="lastOrderDate">📅 Last Order Date</option>
                </select>
                <select value={cond.operator} onChange={e => handleConditionChange(idx, "operator", e.target.value)} style={{ fontWeight: 600, color: "#2d3e50" }}>
                  <option value=">">&gt;</option>
                  <option value="<">&lt;</option>
                  <option value="=">=</option>
                </select>
                <input type="text" value={cond.value} onChange={e => handleConditionChange(idx, "value", e.target.value)} placeholder="Value" style={{ width: "100px", fontWeight: 600, color: "#2d3e50" }} />
                <button type="button" onClick={() => removeCondition(idx)} style={{ background: "#ff6f61", color: "#fff", border: "none", borderRadius: "6px", padding: "0.2rem 0.8rem", fontWeight: 600, cursor: "pointer" }}>Remove</button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addCondition} style={{ background: "#2d3e50", color: "#fff", border: "none", borderRadius: "6px", padding: "0.4rem 1rem", fontWeight: 600, cursor: "pointer", marginTop: "0.5rem" }}>Add Condition</button>
          <div style={{ marginTop: "1rem" }}>
            <label style={{ fontWeight: 600 }}>Preview Rules JSON:</label>
            <textarea
              rows={4}
              value={buildRulesJSON()}
              readOnly
              style={{ width: "100%", marginTop: "0.5rem", fontFamily: "monospace", background: "#e0e7ef", borderRadius: "8px", fontSize: "1rem", color: "#2d3e50", transition: "all 0.3s" }}
            />
            <button type="button" style={{ marginTop: "0.5rem", background: "#ff6f61", color: "#fff", border: "none", borderRadius: "6px", padding: "0.4rem 1rem", fontWeight: 600, cursor: "pointer" }}
              onClick={() => setRules(buildRulesJSON())}
            >Use This Rule</button>
          </div>
        </div>
        <textarea
          rows={2}
          placeholder="Natural language prompt (e.g. 'People who haven’t shopped in 6 months and spent over ₹5K')"
          value={nlPrompt}
          onChange={(e) => setNlPrompt(e.target.value)}
          style={{ width: "100%", marginBottom: "1rem" }}
        />
        <button type="button" onClick={handleAIGenerate} disabled={loadingAI} style={{ marginBottom: "1rem" }}>
          {loadingAI ? "Generating..." : "Generate Rules with AI"}
        </button>
        <textarea
          rows={4}
          placeholder="Rules (JSON)"
          value={rules}
          onChange={(e) => setRules(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "1rem" }}
        />

        <button type="submit">Create</button>
      </form>

    
      <div style={{ marginTop: "3rem", background: "#f5f7fa", borderRadius: "10px", padding: "2rem" }}>
        <h2 style={{ color: "#2d3e50", marginBottom: "1rem" }}>AI Tools</h2>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
          <button type="button" onClick={() => setAiTab("message")}
            style={{ background: aiTab === "message" ? "#2d3e50" : "#e0e7ef", color: aiTab === "message" ? "#fff" : "#2d3e50", border: "none", borderRadius: "6px", padding: "0.5rem 1.5rem", fontWeight: 600, cursor: "pointer" }}>
            Message Suggestions
          </button>
          <button type="button" onClick={() => setAiTab("sentiment")}
            style={{ background: aiTab === "sentiment" ? "#2d3e50" : "#e0e7ef", color: aiTab === "sentiment" ? "#fff" : "#2d3e50", border: "none", borderRadius: "6px", padding: "0.5rem 1.5rem", fontWeight: 600, cursor: "pointer" }}>
            Sentiment Analysis
          </button>
        </div>
      
        {aiTab === "message" && (
          <div style={{ marginBottom: "2rem" }}>
            <h4>Generate Message Suggestions</h4>
            
            <input type="text" placeholder="Objective (e.g. 'Announce new product')" value={aiMsgObjective} onChange={e => setAiMsgObjective(e.target.value)} style={{ marginRight: "1rem" }} />
            <input type="text" placeholder="Audience Size (e.g. '1000')" value={aiMsgAudience} onChange={e => setAiMsgAudience(e.target.value)} style={{ marginRight: "1rem" }} />
            <button type="button" onClick={handleAIMsgSuggest} disabled={aiMsgLoading}>
              {aiMsgLoading ? "Generating..." : "Get Suggestions"}
            </button>
            <div style={{ marginTop: "1rem" }}>
              {aiMsgSuggestions.length > 0 && (
                <ul>
                  {aiMsgSuggestions.map((msg, i) => (
                    <li key={i} style={{ marginBottom: "0.5rem", background: "#fff", borderRadius: "6px", padding: "0.5rem 1rem" }}>{msg}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {aiTab === "sentiment" && (
          <div style={{ marginBottom: "2rem" }}>
            <h4>Sentiment Analysis</h4>
            <textarea
              rows={2}
              placeholder="Enter message text to analyze sentiment"
              value={aiSentimentText}
              onChange={e => setAiSentimentText(e.target.value)}
              style={{ width: "100%", marginBottom: "1rem" }}
            />
            <button type="button" onClick={handleAISentiment} disabled={aiSentimentLoading}>
              {aiSentimentLoading ? "Analyzing..." : "Analyze Sentiment"}
            </button>
            <div style={{ marginTop: "1rem" }}>
              {aiSentimentResult && (
                <div style={{ background: "#fff", borderRadius: "6px", padding: "1rem", display: "inline-block" }}>
                  <strong>Sentiment:</strong> {aiSentimentResult.sentiment} {aiSentimentResult.emoji} <br />
                  {aiSentimentResult.confidence && (<span><strong>Confidence:</strong> {aiSentimentResult.confidence}</span>)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateCampaign;

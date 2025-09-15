import React, { useState } from "react";
import API from "../api";

const CreateCampaign = () => {
  const [name, setName] = useState("");
  const [rules, setRules] = useState("");
  const [conditions, setConditions] = useState([
    { field: "totalSpend", operator: ">", value: "" }
  ]);
  const [logic, setLogic] = useState("AND");

  // Dynamic rule builder handlers
  const handleConditionChange = (idx, key, value) => {
    const updated = [...conditions];
    updated[idx][key] = value;
    setConditions(updated);
  };

  const addCondition = () => {
    setConditions([
      ...conditions,
      { field: "totalSpend", operator: ">", value: "" }
    ]);
  };

  const removeCondition = (idx) => {
    setConditions(conditions.filter((_, i) => i !== idx));
  };

  const buildRulesJSON = () => {
    // Convert UI conditions to MongoDB-like query
    const ops = { ">": "$gt", "<": "$lt", "=": "$eq" };
    const conds = conditions.map((c) => ({
      [c.field]: {
        [ops[c.operator]]: isNaN(Number(c.value)) ? c.value : Number(c.value)
      }
    }));

    if (logic === "AND") return JSON.stringify(Object.assign({}, ...conds), null, 2);
    if (logic === "OR") return JSON.stringify({ $or: conds }, null, 2);
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/campaigns", { name, rules });
      alert("Campaign created: " + res.data.name);
    } catch (err) {
      console.error(err);
      alert(
        "Failed to create campaign: " +
          (err.response?.data?.message || "Unknown error")
      );
    }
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

        {/* Rule Builder */}
        <div
          style={{
            margin: "2rem 0",
            background: "#f5f7fa",
            borderRadius: "8px",
            padding: "1rem"
          }}
        >
          <h3 style={{ color: "#2d3e50" }}>Audience Rule Builder</h3>

          <div style={{ marginBottom: "1rem" }}>
            <label style={{ marginRight: "1rem" }}>
              Combine conditions with:
            </label>
            <select value={logic} onChange={(e) => setLogic(e.target.value)}>
              <option value="AND">AND</option>
              <option value="OR">OR</option>
            </select>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {conditions.map((cond, idx) => (
              <div
                key={idx}
                style={{
                  background: "#fff",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  padding: "1rem",
                  marginBottom: "0.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  minWidth: "320px",
                  transition: "all 0.3s"
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    color: "#2d3e50",
                    marginRight: "0.5rem"
                  }}
                >
                  #{idx + 1}
                </span>
                <select
                  value={cond.field}
                  onChange={(e) =>
                    handleConditionChange(idx, "field", e.target.value)
                  }
                  style={{ fontWeight: 600, color: "#2d3e50" }}
                >
                  <option value="totalSpend">💰 Total Spend</option>
                  <option value="visits">👀 Visits</option>
                  <option value="lastOrderDate">📅 Last Order Date</option>
                </select>
                <select
                  value={cond.operator}
                  onChange={(e) =>
                    handleConditionChange(idx, "operator", e.target.value)
                  }
                  style={{ fontWeight: 600, color: "#2d3e50" }}
                >
                  <option value=">">&gt;</option>
                  <option value="<">&lt;</option>
                  <option value="=">=</option>
                </select>
                <input
                  type="text"
                  value={cond.value}
                  onChange={(e) =>
                    handleConditionChange(idx, "value", e.target.value)
                  }
                  placeholder="Value"
                  style={{
                    width: "100px",
                    fontWeight: 600,
                    color: "#2d3e50"
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeCondition(idx)}
                  style={{
                    background: "#ff6f61",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "0.2rem 0.8rem",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addCondition}
            style={{
              background: "#2d3e50",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              padding: "0.4rem 1rem",
              fontWeight: 600,
              cursor: "pointer",
              marginTop: "0.5rem"
            }}
          >
            Add Condition
          </button>

          {/* Rules JSON Preview */}
          <div style={{ marginTop: "1rem" }}>
            <label style={{ fontWeight: 600 }}>Preview Rules JSON:</label>
            <textarea
              rows={4}
              value={buildRulesJSON()}
              readOnly
              style={{
                width: "100%",
                marginTop: "0.5rem",
                fontFamily: "monospace",
                background: "#e0e7ef",
                borderRadius: "8px",
                fontSize: "1rem",
                color: "#2d3e50",
                transition: "all 0.3s"
              }}
            />
            <button
              type="button"
              style={{
                marginTop: "0.5rem",
                background: "#ff6f61",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "0.4rem 1rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
              onClick={() => setRules(buildRulesJSON())}
            >
              Use This Rule
            </button>
          </div>
        </div>

        {/* Rules Box */}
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
    </div>
  );
};

export default CreateCampaign;

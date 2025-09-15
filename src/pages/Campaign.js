import React, { useEffect, useState } from "react";
import API from "../api";

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await API.get("/campaigns");
        setCampaigns(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCampaigns();
  }, []);

  return (
    <div style={{ padding: "50px" }}>
      <h1>Campaigns</h1>
      <ul>
        {campaigns.map((c) => (
          <li key={c._id}>
            {c.name} | Audience: {c.audienceSize} | Sent: {c.messagesSent} | Failed: {c.messagesFailed}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Campaigns;

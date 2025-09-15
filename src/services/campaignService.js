import API from "../api"; 

export const createCampaign = async (data) => {
  return API.post("/campaigns", data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

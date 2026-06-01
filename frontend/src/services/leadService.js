import API from "./api";

export const getLeads = async (
  page = 1,
  search = "",
  status = ""
) => {
  const response = await API.get(
    `/leads?page=${page}&search=${search}&status=${status}`
  );

  return response.data;
};

export const getLeadById = async (id) => {
  const response = await API.get(`/leads/${id}`);
  return response.data;
};

export const updateLead = async (id, leadData) => {
  const response = await API.put(
    `/leads/${id}`,
    leadData
  );

  return response.data;
};

export const createLead = async (leadData) => {
  const { data } = await API.post(
    "/leads",
    leadData
  );

  return data;
};

export const deleteLead = async (id) => {
  const response = await API.delete(
    `/leads/${id}`
  );

  return response.data;
};

export const addFollowUp = async (
  id,
  followUpData
) => {
  const response = await API.post(
    `/leads/${id}/follow-up`,
    followUpData
  );

  return response.data;
};

export const convertLead = async (id) => {
  const response = await API.put(
    `/leads/${id}/convert`
  );

  return response.data;
};
export const getLeadStats = async () => {
  const response = await API.get(
    "/leads/stats"
  );

  return response.data;
};
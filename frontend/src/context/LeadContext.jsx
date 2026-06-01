import { createContext, useState } from "react";
import * as leadService from "../services/leadService";
import API from "../services/api";
export const LeadContext = createContext();

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState({
    totalLeads: 0,
    convertedLeads: 0,
    followUps: 0,
    conversionRate: 0,
  });

 const fetchLeads = async () => {
  setLoading(true);

  try {
    const data = await leadService.getLeads();

    console.log("LEADS RESPONSE:", data);

    setLeads(data.leads || []);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  const fetchStats = async () => {
  try {
    const data = await API.get("/leads/stats");

    setStats(data.data.stats);

    return data.data.stats;
  } catch (error) {
    console.error(error);
  }
};
  return (
    <LeadContext.Provider
      value={{
        leads,
        setLeads,
        stats,
        loading,
        fetchLeads,
        fetchStats,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};
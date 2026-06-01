import { useEffect, useState } from "react";

import StatsCards from "../components/dashboard/StatsCards";

import { getLeadStats } from "../services/leadService";

const Dashboard = () => {
  const [stats, setStats] =
    useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const data =
        await getLeadStats();

      setStats(data.stats);
    };

    fetchStats();
  }, []);

  if (!stats) {
    return <div>Loading...</div>;
  }

  return (
  <div className="space-y-8">
    <h1 className="text-5xl font-extrabold text-blue-600">
      Dashboard
    </h1>

    <StatsCards stats={stats} />
  </div>
);
};

export default Dashboard;
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
];

const LeadChart = ({ stats }) => {
  const data = [
    {
      name: "New",
      value: stats?.newLeads || 0,
    },
    {
      name: "Contacted",
      value: stats?.contactedLeads || 0,
    },
    {
      name: "Follow-up",
      value: stats?.followUps || 0,
    },
    {
      name: "Converted",
      value: stats?.convertedLeads || 0,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">

      <h2 className="text-xl font-semibold mb-6">
        Lead Status Overview
      </h2>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default LeadChart;
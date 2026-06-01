const StatsCards = ({ stats }) => {
  const cards = [
  {
    title: "Total Leads",
    value: stats.totalLeads,
    color: "text-purple-600",
  },
  {
    title: "Converted",
    value: stats.convertedLeads,
    color: "text-purple-600",
  },
  {
    title: "New Leads",
    value: stats.newLeads,
    color: "text-purple-600",
  },
  {
    title: "Follow-Ups",
    value: stats.followUps,
    color: "text-purple-600",
  },
  {
    title: "Contacted",
    value: stats.contactedLeads,
    color: "text-purple-600",
  },
  {
    title: "Conversion Rate",
    value: `${stats.conversionRate}%`,
    color: "text-purple-600",
  },
];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="
w-full
  bg-white
  p-6
  rounded-2xl
  border
  border-gray-100
  shadow-md
  hover:shadow-xl
  transition-all
  duration-300
"
        >
          <h3 className="text-gray-500">
    {card.title}
  </h3>

  <p
    className={`text-4xl font-bold mt-3 ${card.color}`}
  >
    {card.value}
  </p>
</div>
      ))}
    </div>
  );
};

export default StatsCards;
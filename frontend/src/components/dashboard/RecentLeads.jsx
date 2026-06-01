import { format } from "date-fns";

const RecentLeads = ({ leads }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 overflow-x-auto">

      <div className="flex items-center justify-between mb-4">

        <h2 className="text-xl font-semibold">
          Recent Leads
        </h2>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left py-3">
              Name
            </th>

            <th className="text-left py-3">
              Company
            </th>

            <th className="text-left py-3">
              Status
            </th>

            <th className="text-left py-3">
              Created
            </th>

          </tr>

        </thead>

        <tbody>

          {leads?.length > 0 ? (
            leads.slice(0, 5).map((lead) => (
              <tr
                key={lead._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="py-4">
                  {lead.name}
                </td>

                <td className="py-4">
                  {lead.company || "N/A"}
                </td>

                <td className="py-4">

                  <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                    {lead.status}
                  </span>

                </td>

                <td className="py-4">
                  {format(
                    new Date(lead.createdAt),
                    "dd MMM yyyy"
                  )}
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="text-center py-6 text-gray-500"
              >
                No leads found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
};

export default RecentLeads;
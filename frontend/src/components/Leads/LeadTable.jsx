
import { Link } from "react-router-dom";
import {
  Pencil,
  Trash2,
  CheckCircle,
  Calendar,
} from "lucide-react";

const LeadTable = ({
  leads,
  onEdit,
  onDelete,
  onFollowUp,
  onConvert,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="text-left p-4">
              Name
            </th>

            <th className="text-left p-4">
              Company
            </th>

            <th className="text-left p-4">
              Status
            </th>

            <th className="text-left p-4">
              Follow-Up
            </th>

            <th className="text-left p-4">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {leads.map((lead) => (
            <tr
              key={lead._id}
              className="border-b"
            >

              <td className="p-4">
                {lead.name}
              </td>

              <td className="p-4">
                {lead.company || "N/A"}
              </td>

              <td className="p-4">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                  {lead.status}
                </span>
              </td>

              <td className="p-4">
                {lead.followUpDate
                  ? new Date(
                      lead.followUpDate
                    ).toLocaleDateString()
                  : "N/A"}
              </td>

              <td className="p-4 flex gap-3">

                <Link to={`/leads/edit/${lead._id}`}>
  <Pencil size={18} />
</Link>

                <button
                  onClick={() =>
                    onDelete(lead)
                  }
                >
                  <Trash2
                    size={18}
                    className="text-red-500"
                  />
                </button>

                <button
                  onClick={() =>
                    onFollowUp(lead)
                  }
                >
                  <Calendar
                    size={18}
                    className="text-yellow-500"
                  />
                </button>

                {!lead.converted && (
                  <button
                    onClick={() =>
                      onConvert(lead)
                    }
                  >
                    <CheckCircle
                      size={18}
                      className="text-green-500"
                    />
                  </button>
                )}

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default LeadTable;
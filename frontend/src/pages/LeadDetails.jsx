import { useParams } from "react-router-dom";

const LeadDetails = () => {
  const { id } = useParams();

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold">
        Lead Details
      </h1>

      <p className="mt-4">
        Lead ID: {id}
      </p>

    </div>
  );
};

export default LeadDetails;
import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import SearchBar from "../components/leads/SearchBar";
import LeadTable from "../components/leads/LeadTable";
import DeleteModal from "../components/leads/DeleteModal";
import FollowUpModal from "../components/leads/FollowUpModal";
import Loader from "../components/common/Loader";

import {
  getLeads,
  deleteLead,
  addFollowUp,
  convertLead,
} from "../services/leadService";

const Leads = () => {
  const navigate = useNavigate();

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [selectedLead, setSelectedLead] =
    useState(null);

  const [deleteModal, setDeleteModal] =
    useState(false);

  const [followModal, setFollowModal] =
    useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);

      const data = await getLeads(
        1,
        search,
        status
      );

      setLeads(data.leads || []);
    } catch (error) {
      toast.error("Failed to load leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search, status]);

  const handleDelete = async () => {
    try {
      await deleteLead(selectedLead._id);

      toast.success(
        "Lead deleted successfully"
      );

      setDeleteModal(false);

      fetchData();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const handleFollowUp = async (
    followData
  ) => {
    try {
      await addFollowUp(
        selectedLead._id,
        followData
      );

      toast.success("Follow-up added");

      setFollowModal(false);

      fetchData();
    } catch (error) {
      toast.error(
        "Failed to add follow-up"
      );
    }
  };

  const handleConvert = async (lead) => {
    try {
      await convertLead(lead._id);

      toast.success("Lead converted");

      fetchData();
    } catch (error) {
      toast.error(
        "Conversion failed"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">

      <div className="flex flex-col md:flex-row justify-between gap-4">

        <h1 className="text-3xl font-bold">
          Leads
        </h1>

        <button
          onClick={() =>
            navigate("/leads/create")
          }
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Add Lead
        </button>

      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <LeadTable
        leads={leads}
        onEdit={(lead) =>
          navigate(
            `/leads/edit/${lead._id}`
          )
        }
        onDelete={(lead) => {
          setSelectedLead(lead);
          setDeleteModal(true);
        }}
        onFollowUp={(lead) => {
          setSelectedLead(lead);
          setFollowModal(true);
        }}
        onConvert={handleConvert}
      />

      <DeleteModal
        isOpen={deleteModal}
        onClose={() =>
          setDeleteModal(false)
        }
        onDelete={handleDelete}
      />

      <FollowUpModal
        isOpen={followModal}
        onClose={() =>
          setFollowModal(false)
        }
        onSubmit={handleFollowUp}
      />

    </div>
  );
};

export default Leads;
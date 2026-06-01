import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getLeadById,
  updateLead,
} from "../services/leadService";

function EditLead() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "",
    source: "",
    notes: "",
  });

  useEffect(() => {
    const fetchLead = async () => {
      const data = await getLeadById(id);

      setFormData(data.lead);
    };

    fetchLead();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateLead(id, formData);

    navigate("/leads");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
      />

      <button type="submit">
        Update Lead
      </button>
    </form>
  );
}

export default EditLead;
import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import LeadForm from "../components/leads/LeadForm";

import { createLead } from "../services/leadService";

const CreateLead = () => {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

 const handleSubmit = async (formData) => {
  console.log("FORM DATA:", formData);

  try {
    setLoading(true);

    const result = await createLead(formData);

    console.log("CREATE RESPONSE:", result);

    toast.success("Lead created successfully");

    navigate("/leads");
  } catch (error) {
    console.error("CREATE ERROR:", error);

    toast.error(
      error.response?.data?.message ||
      "Failed to create lead"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Create Lead
      </h1>

      <LeadForm
        onSubmit={handleSubmit}
        loading={loading}
      />

    </div>
  );
};

export default CreateLead;
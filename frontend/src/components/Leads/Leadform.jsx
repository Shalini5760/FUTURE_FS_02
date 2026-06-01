import { useState } from "react";

const LeadForm = ({
  initialData = {},
  onSubmit,
  loading,
}) => {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    email: initialData.email || "",
    phone: initialData.phone || "",
    company: initialData.company || "",
    source: initialData.source || "Website",
    notes: initialData.notes || "",
    followUpDate:
      initialData.followUpDate || "",
    status: initialData.status || "New",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 bg-white p-6 rounded-2xl shadow-sm"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
          type="text"
          name="name"
          placeholder="Lead Name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border rounded-lg px-4 py-3"
          required
        />

        <input
  type="text"
  name="company"
  placeholder="Company"
  value={formData.company}
  onChange={handleChange}
  className="border rounded-lg px-4 py-3"
/>

<select
  name="source"
  value={formData.source}
  onChange={handleChange}
  className="border rounded-lg px-4 py-3"
>
  <option value="Website">Website</option>
  <option value="LinkedIn">LinkedIn</option>
  <option value="Facebook">Facebook</option>
  <option value="Instagram">Instagram</option>
  <option value="Referral">Referral</option>
  <option value="Cold Call">Cold Call</option>
  <option value="Advertisement">Advertisement</option>
</select>

<select
  name="status"
  value={formData.status}
  onChange={handleChange}
  className="border rounded-lg px-4 py-3"
>
          <option value="New">
            New
          </option>

          <option value="Contacted">
            Contacted
          </option>

          <option value="Follow-up">
            Follow-up
          </option>

          <option value="Converted">
            Converted
          </option>

        </select>

      </div>

      <textarea
        name="notes"
        placeholder="Notes..."
        value={formData.notes}
        onChange={handleChange}
        className="w-full border rounded-lg px-4 py-3"
      />

      <input
        type="date"
        name="followUpDate"
        value={formData.followUpDate}
        onChange={handleChange}
        className="border rounded-lg px-4 py-3"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        {loading
          ? "Saving..."
          : "Save Lead"}
      </button>

    </form>
  );
};

export default LeadForm;
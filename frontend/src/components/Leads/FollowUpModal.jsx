import { useState } from "react";

const FollowUpModal = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [note, setNote] = useState("");

  const [followUpDate, setFollowUpDate] =
    useState("");

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      note,
      followUpDate,
    });

    setNote("");
    setFollowUpDate("");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-2xl w-full max-w-md">

        <h2 className="text-2xl font-bold mb-4">
          Add Follow-Up
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <textarea
            placeholder="Follow-up notes..."
            value={note}
            onChange={(e) =>
              setNote(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="date"
            value={followUpDate}
            onChange={(e) =>
              setFollowUpDate(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-3"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default FollowUpModal;
const DeleteModal = ({
  isOpen,
  onClose,
  onDelete,
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-2xl w-full max-w-md">

        <h2 className="text-2xl font-bold mb-4">
          Delete Lead
        </h2>

        <p className="text-gray-600 mb-6">
          Are you sure you want to delete
          this lead?
        </p>

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
};

export default DeleteModal;
const EmptyState = ({
  title = "No Data Found",
  description = "Nothing to display here.",
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-10 text-center shadow-sm">

      <h2 className="text-2xl font-bold mb-3 dark:text-white">
        {title}
      </h2>

      <p className="text-gray-500">
        {description}
      </p>

    </div>
  );
};

export default EmptyState;
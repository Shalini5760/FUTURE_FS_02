const SearchBar = ({
  search,
  setSearch,
  status,
  setStatus,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4">

      <input
        type="text"
        placeholder="Search leads..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="border rounded-lg px-4 py-3 w-full"
      />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
        className="border rounded-lg px-4 py-3"
      >
        <option value="">
          All Status
        </option>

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
  );
};

export default SearchBar;
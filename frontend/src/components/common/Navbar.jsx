import {
  Menu,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";
import { useContext, useState } from "react";

import { AuthContext } from "../../context/AuthContext";

import { useNavigate } from "react-router-dom";

const Navbar = ({ setSidebarOpen }) => {
  const navigate = useNavigate();

  const { user, logout } =
    useContext(AuthContext);

  const [dropdownOpen, setDropdownOpen] =
    useState(false);

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 px-6 py-4 flex items-center justify-between">

      <div className="flex items-center gap-4">

        <button
          className="lg:hidden"
          onClick={() =>
            setSidebarOpen(true)
          }
        >
          <Menu />
        </button>
        

        <h2 className="text-xl font-semibold dark:text-white">
          CRM Dashboard
        </h2>

      </div>

      <div className="relative">

  <button
    onClick={() =>
      setDropdownOpen(!dropdownOpen)
    }
    className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition"
  >

   <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
  {(user?.name || user?.email || "S")
    .charAt(0)
    .toUpperCase()}
</div>
    <div className="hidden md:block text-left">

    <p className="font-medium text-gray-800 dark:text-white">
  {user?.username}
</p>

      <p className="text-xs text-gray-500">
        {user?.email}
      </p>

    </div>

    <ChevronDown
      size={18}
      className={`transition-transform ${
        dropdownOpen ? "rotate-180" : ""
      }`}
    />

  </button>

  {dropdownOpen && (
    <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-900 border dark:border-gray-700 rounded-xl shadow-xl overflow-hidden z-50">

      <div className="px-4 py-3 border-b dark:border-gray-700">

        <p className="font-medium dark:text-white">
          {user?.name}
        </p>

        <p className="text-sm text-gray-500">
          {user?.email}
        </p>

      </div>

      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 transition"
      >

        <LogOut size={18} />

        Logout

      </button>

    </div>
  )}

</div>

    </header>
  );
};

export default Navbar;
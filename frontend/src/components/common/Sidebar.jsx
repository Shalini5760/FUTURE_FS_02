import {
  LayoutDashboard,
  Users,
  PlusCircle,
  Moon,
  Sun,
  X,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import { useContext } from "react";

import { ThemeContext } from "../../context/ThemeContext";

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}) => {
  const location = useLocation();

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Leads",
      path: "/leads",
      icon: <Users size={20} />,
    },
    {
      name: "Create Lead",
      path: "/leads/create",
      icon: <PlusCircle size={20} />,
    },
  ];

  return (
    <>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 z-50 w-72 h-screen bg-white dark:bg-gray-900 border-r dark:border-gray-800 transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        <div className="flex items-center justify-between px-6 py-5 border-b dark:border-gray-800">

          <h1 className="text-2xl font-bold text-blue-600">
            CRM Pro
          </h1>

          <button
            className="lg:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          >
            <X />
          </button>

        </div>

        <nav className="p-4 space-y-2">

          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                location.pathname ===
                link.path
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-200"
              }`}
            >
              {link.icon}

              {link.name}
            </Link>
          ))}

        </nav>
        

        <div className="absolute bottom-6 left-6">

          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 dark:text-white"
          >
            {darkMode ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}

            {darkMode
              ? "Light Mode"
              : "Dark Mode"}
          </button>

        </div>

      </aside>

    </>
  );
};

export default Sidebar;
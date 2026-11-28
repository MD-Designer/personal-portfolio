
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  Settings,
  X,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    title: "Projects",
    path: "/admin/products",
    icon: Package,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-64
          bg-white border-r border-gray-200
          dark:bg-slate-900 dark:border-slate-800
          flex flex-col p-5
          transition-all duration-300
          md:static md:translate-x-0 md:flex
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Admin Panel
          </h2>

          <button
            onClick={onClose}
            className="
              md:hidden
              text-gray-500 hover:text-gray-900
              dark:text-slate-400 dark:hover:text-white
              transition-colors
            "
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {menuItems.map(({ title, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/admin/dashboard"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? "bg-sky-100 text-sky-700 border border-sky-200 dark:bg-sky-900/50 dark:text-sky-400 dark:border-sky-800/60"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              <span className="text-sm font-medium">{title}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="
          mt-auto pt-5
          border-t border-gray-200
          dark:border-slate-800
        ">
          <p className="text-xs text-gray-400 dark:text-slate-500">
            Admin Dashboard v1.0
          </p>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;

import { useState } from "react";
import { Menu, Bell, Search, LogOut, Sun, Moon } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../context/ThemeContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutRequest } from "../../api/auth";

const AdminNavbar = ({ onMenuClick }) => {
  const { data: user, isLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const queryClient = useQueryClient();

  const {
    mutate: logout,
    isPending,
   
  } = useMutation({
    mutationFn: logoutRequest,

    onSuccess: () => {
      queryClient.clear();
      window.location.href = "/admin/login";
    },
  });

  return (
    <header
      className="
      h-16 w-full flex items-center justify-between px-4 md:px-6
      bg-gray-50 border-b border-gray-200
      dark:bg-slate-900 dark:border-slate-800
      transition-colors duration-300
    "
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="
            md:hidden text-gray-600 hover:text-gray-900
            dark:text-slate-300 dark:hover:text-white
            transition-colors
          "
        >
          <Menu size={23} />
        </button>

        <h2
          className="
          text-lg font-semibold
          text-gray-900 dark:text-white
        "
        >
          Dashboard
        </h2>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <button
          className="
          hidden sm:block
          text-gray-500 hover:text-sky-500
          dark:text-slate-400 dark:hover:text-sky-400
          transition-colors
        "
        >
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button
          className="
          relative
          text-gray-500 hover:text-sky-500
          dark:text-slate-400 dark:hover:text-sky-400
          transition-colors
        "
        >
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-sky-400" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="
            p-2 rounded-lg
            text-gray-600 hover:bg-gray-200
            dark:text-gray-300 dark:hover:bg-slate-800
            transition-colors
          "
          title="Toggle Theme"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="
              flex items-center gap-2 p-1 rounded-lg
              hover:bg-gray-200 dark:hover:bg-slate-800
              transition-colors
            "
          >
            <div
              className="
              w-9 h-9 rounded-full
              bg-sky-700
              flex items-center justify-center
              text-white font-semibold
            "
            >
              {isLoading ? "..." : user?.email?.charAt(0).toUpperCase() || "A"}
            </div>
          </button>

          {isOpen && (
            <div
              className="
              absolute right-0 top-12 w-56
              bg-white border border-gray-200
              dark:bg-slate-800 dark:border-slate-700
              rounded-xl shadow-xl p-2 z-50
            "
            >
              {/* User Info */}
              <div
                className="
                px-3 py-3
                border-b border-gray-200
                dark:border-slate-700
              "
              >
                <p
                  className="
                  text-sm font-semibold
                  text-gray-900 dark:text-white
                "
                >
                  Administrator
                </p>

                <p
                  className="
                  text-sm truncate mt-1
                  text-gray-500 dark:text-slate-400
                "
                >
                  {user?.email || "Admin"}
                </p>
              </div>

              {/* Sign Out */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                disabled={isPending}
                className="
                  w-full flex items-center gap-3
                  px-3 py-2.5 mt-1 rounded-lg
                  text-sm font-semibold
                  text-red-500 hover:bg-red-50
                  dark:text-red-300 dark:hover:bg-slate-700
                  transition-colors
                "
              >
                <LogOut size={17} />
                {isPending ? "Signing out..." : "Sign out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;

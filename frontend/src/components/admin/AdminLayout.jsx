
import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";
import { ThemeProvider } from "../../context/ThemeContext";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <ThemeProvider>
      <div className="
        min-h-screen
        bg-gray-50 text-gray-900
        dark:bg-slate-950 dark:text-slate-200
        transition-colors duration-300
      ">
        <AdminNavbar
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="flex min-h-[calc(100vh-64px)]">

          <AdminSidebar
            isOpen={isSidebarOpen}
            onClose={closeSidebar}
          />

          <main className="
            flex-1 min-w-0 p-4 md:p-6 lg:p-8
            transition-colors duration-300
          ">
            <Outlet />
          </main>

        </div>
      </div>
    </ThemeProvider>
  );
};

export default AdminLayout;

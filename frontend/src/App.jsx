import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import UserLayout from "./components/UserLayout";
import AdminLayout from "./components/admin/AdminLayout";

import Dashboard from "./pages/admin/Dashboard";
import HomePage from "./pages/HomePage";
import Projects from "./pages/Projects";
import Notfound from "./pages/Notfound";
import Login from "./pages/admin/Login";
import Products from "./pages/admin/Products";
import Services from "./pages/Services";

const App = () => {
  return (
    <Routes>
      {/* User Layout */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
      </Route>

      {/* Admin Layout */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login" element={<Login />} />

      {/* Not Found */}
      <Route path="*" element={<Notfound />} />
    </Routes>
  );
};

export default App;
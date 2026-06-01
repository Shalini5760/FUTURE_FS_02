import {
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Leads from "../pages/Leads";
import CreateLead from "../pages/CreateLead";
import EditLead from "../pages/EditLead";
import LeadDetails from "../pages/LeadDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";

import DashboardLayout from "../layouts/DashboardLayout";

const AppRoutes = () => {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* DASHBOARD ROUTES */}

      <Route
        path="/"
        element={<DashboardLayout />}
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route
          index
          element={<Dashboard />}
        />

        <Route
          path="leads"
          element={<Leads />}
        />

        <Route
          path="leads/create"
          element={<CreateLead />}
        />

        <Route
          path="leads/:id"
          element={<LeadDetails />}
        />

        <Route
          path="leads/edit/:id"
          element={<EditLead />}
        />

      </Route>
      <Route
  path="/leads/edit/:id"
  element={<EditLead />}
/>

      {/* 404 */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
    
  );
};

export default AppRoutes;
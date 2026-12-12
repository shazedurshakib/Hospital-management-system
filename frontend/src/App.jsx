import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Records from "./pages/Records";
import Prescriptions from "./pages/Prescriptions";
import Billing from "./pages/Billing";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

// ⬇️ নতুন প্যানেলগুলো ইমপোর্ট করুন (মনে রাখবেন ফাইলের নাম যেন হুবহু মিলে)
import DoctorPanel from "./pages/DoctorPanel"; 
import NursePanel from "./pages/NursePanel";
import SuperAdminPanel from "./pages/SuperAdminPanel";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Patient Routes */}
        <Route index element={<Dashboard />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="records" element={<Records />} />
        <Route path="prescriptions" element={<Prescriptions />} />
        <Route path="billing" element={<Billing />} />
        
        {/* Role-Based Panels (এখানে path গুলো নিশ্চিত করুন) */}
        <Route path="doctor" element={<DoctorPanel />} />
        <Route path="nurse" element={<NursePanel />} />
        <Route path="admin" element={<SuperAdminPanel />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
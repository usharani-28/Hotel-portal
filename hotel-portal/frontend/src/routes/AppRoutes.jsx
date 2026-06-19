import { Routes, Route, Navigate } from "react-router-dom";

// Auth
import Login from "../pages/auth/Login";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageRooms from "../pages/admin/ManageRooms";
import ManageBookings from "../pages/admin/ManageBookings";
import Guests from "../pages/admin/Guests";
import Reports from "../pages/admin/Reports";
import BookingHistory from "../pages/admin/BookingHistory";
import CheckOut from "../pages/admin/CheckOut";
import Invoice from "../pages/admin/Invoice";

// User Pages
import UserDashboard from "../pages/user/UserDashboard";
import CheckIn from "../pages/user/CheckIn";

function AppRoutes() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={<Navigate to="/admin/dashboard" replace />}
      />

      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/rooms"
        element={<ManageRooms />}
      />

      <Route
        path="/admin/bookings"
        element={<ManageBookings />}
      />

      <Route
        path="/admin/guests"
        element={<Guests />}
      />

      <Route
        path="/admin/reports"
        element={<Reports />}
      />

      <Route
        path="/admin/history"
        element={<BookingHistory />}
      />

      <Route
        path="/admin/checkout"
        element={<CheckOut />}
      />

      <Route
        path="/admin/invoice"
        element={<Invoice />}
      />

      <Route
        path="/admin/invoice/:id"
        element={<Invoice />}
      />

      {/* User Routes */}
      <Route
        path="/user"
        element={<Navigate to="/user/dashboard" replace />}
      />

      <Route
        path="/user/dashboard"
        element={<UserDashboard />}
      />

      <Route
        path="/user/checkin"
        element={<CheckIn />}
      />
    </Routes>
  );
}

export default AppRoutes;
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useStats } from "../../services/useLocalStore";

function AdminDashboard() {
  // useStats() auto-refreshes whenever guest portal makes any change
  const [stats] = useStats();

  const estimatedRevenue = stats.bookings * 2360;

  return (
    <>
      <Navbar title="Admin Panel" />

      <div className="container mt-4 admin-dashboard">
        <BackButton />

        <div className="welcome-banner mb-5">
          <h2>Welcome Admin 👨‍💼</h2>
          <p className="mb-0">
            Manage hotel operations, registered guests, bookings, and financial
            reports from a unified premium console.
          </p>
        </div>

        <h4 className="mb-4 fw-bold" style={{ letterSpacing: "-0.01em" }}>
          System Metrics
        </h4>
        <div className="row mb-5">

          <div className="col-md-3 col-sm-6">
            <div className="stat-card card-guests">
              <h5>Total Guests</h5>
              <h1>{stats.guests}</h1>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="stat-card card-bookings">
              <h5>Total Bookings</h5>
              <h1>{stats.bookings}</h1>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="stat-card card-revenue">
              <h5>Est. Revenue</h5>
              <h1>₹{estimatedRevenue.toLocaleString()}</h1>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="stat-card card-checkins">
              <h5>Active Stays</h5>
              <h1>{stats.activeStays}</h1>
            </div>
          </div>

        </div>

        <h4 className="mb-4 fw-bold" style={{ letterSpacing: "-0.01em" }}>
          Quick Actions
        </h4>
        <div className="card shadow mb-4">
          <div className="card-body">
            <div className="row g-3 justify-content-center">

              <div className="col-md-4">
                <Link to="/admin/bookings" className="btn btn-success w-100 py-3">
                  📅 Manage Bookings
                </Link>
              </div>

              <div className="col-md-4">
                <Link to="/admin/guests" className="btn btn-info w-100 py-3 text-white">
                  👥 Guests List
                </Link>
              </div>

              <div className="col-md-4">
                <Link to="/admin/reports" className="btn btn-warning w-100 py-3">
                  📊 View Reports
                </Link>
              </div>

              <div className="col-md-4">
                <Link to="/admin/checkout" className="btn btn-danger w-100 py-3 text-white">
                  🚪 Check-Out Desk
                </Link>
              </div>

              <div className="col-md-4">
                <Link to="/admin/history" className="btn btn-primary w-100 py-3 text-white">
                  📜 Booking History
                </Link>
              </div>

              <div className="col-md-4">
                <Link to="/admin/invoice" className="btn btn-secondary w-100 py-3 text-white">
                  🧾 Folio Invoice
                </Link>
              </div>

            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default AdminDashboard;
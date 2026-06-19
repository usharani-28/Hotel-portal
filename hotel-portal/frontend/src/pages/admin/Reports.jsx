import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useStats } from "../../services/useLocalStore";

function Reports() {
  // useStats() auto-refreshes when any portal changes data
  const [stats] = useStats();

  const { bookings: totalBookings, activeStays, checkedOut } = stats;

  return (
    <>
      <Navbar title="Intelligence Reports" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4">
          <div className="card-header bg-warning d-flex justify-content-between align-items-center">
            <h4 className="mb-0 fw-bold" style={{ color: "#ffffff" }}>Performance Analytics</h4>
            <span className="badge bg-dark text-warning px-2 py-1" style={{ fontSize: "0.85rem" }}>
              Live Feed
            </span>
          </div>

          <div className="card-body">
            <div className="row g-4 mb-4">

              <div className="col-md-4">
                <div className="card" style={{ background: "rgba(59,130,246,0.04)", border: "1px solid rgba(59,130,246,0.15)" }}>
                  <div className="card-body p-4 text-center">
                    <h5 className="text-uppercase small fw-bold mb-3" style={{ color: "#93c5fd" }}>Total Reservations</h5>
                    <h1 className="display-4 fw-bold mb-2" style={{ color: "#60a5fa" }}>{totalBookings}</h1>
                    <p className="small mb-0" style={{ color: "#cbd5e1" }}>Across all user portals</p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card" style={{ background: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.15)" }}>
                  <div className="card-body p-4 text-center">
                    <h5 className="text-uppercase small fw-bold mb-3" style={{ color: "#6ee7b7" }}>Active Check-ins</h5>
                    <h1 className="display-4 fw-bold mb-2" style={{ color: "#34d399" }}>{activeStays}</h1>
                    <p className="small mb-0" style={{ color: "#cbd5e1" }}>Rooms occupied currently</p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card" style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.15)" }}>
                  <div className="card-body p-4 text-center">
                    <h5 className="text-uppercase small fw-bold mb-3" style={{ color: "#fcd34d" }}>Checked Out</h5>
                    <h1 className="display-4 fw-bold mb-2" style={{ color: "#fbbf24" }}>{checkedOut}</h1>
                    <p className="small mb-0" style={{ color: "#cbd5e1" }}>Completed departures</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="card mt-4" style={{ background: "rgba(255,255,255,0.01)" }}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0" style={{ color: "#60a5fa" }}>Occupancy Ratio</h5>
                  <span className="fw-bold" style={{ color: "#34d399", fontSize: "1.25rem" }}>
                    {((activeStays / 20) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="progress mb-2" style={{ height: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "6px" }}>
                  <div
                    className="progress-bar bg-primary progress-bar-striped progress-bar-animated"
                    role="progressbar"
                    style={{ width: `${Math.min(100, (activeStays / 20) * 100)}%`, borderRadius: "6px" }}
                  />
                </div>
                <div className="d-flex justify-content-between small">
                  <span style={{ color: "#93c5fd" }}>{activeStays} Active Stays</span>
                  <span style={{ color: "#93c5fd" }}>20 Total Available Rooms</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Reports;
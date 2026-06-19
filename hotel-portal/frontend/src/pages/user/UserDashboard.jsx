import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";
import BackButton from "../../components/BackButton";

function UserDashboard() {
  return (
    <>
      <Navbar title="Guest Console" />

      <div className="container mt-4 user-dashboard">
        <BackButton />

        <div className="user-banner mb-5">
          <h2>Welcome Guest 🏨</h2>
          <p className="mb-0">
            Book your stay and check in directly from your personal dashboard.
          </p>
        </div>

        <div className="row g-4 mb-5 justify-content-center">
          
          <div className="col-md-4 col-sm-8">
            <Link
              to="/user/checkin"
              className="user-card-link"
            >
              <div className="user-card card-checkin">
                <div className="dashboard-icon">🏨</div>
                <h4 className="fw-bold">Check-In</h4>
                <p className="text-muted small mb-0">Book a new suite</p>
              </div>
            </Link>
          </div>

        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="card shadow mb-4">
              <div className="card-header bg-secondary">
                <h5 className="mb-0 fw-bold">Active Stay Summary</h5>
              </div>
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                  <div>
                    <h6 className="fw-bold text-white mb-1">Standard Deluxe Suite</h6>
                    <p className="text-muted small mb-0">Assigned Room: Room 101 • Checked in via Lobby</p>
                  </div>
                  <span 
                    className="badge px-3 py-2" 
                    style={{ 
                      background: 'rgba(59, 130, 246, 0.15)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      color: '#93c5fd',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}
                  >
                    STATUS: ACTIVE STAY
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default UserDashboard;
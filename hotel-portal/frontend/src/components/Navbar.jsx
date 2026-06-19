import { useNavigate } from "react-router-dom";

function Navbar({ title }) {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "Guest";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar sticky-top navbar-expand-lg navbar-dark px-4 mb-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <span className="navbar-brand mb-0 h1">
            ✨ LUXE PORTAL
          </span>
          {title && (
            <span className="text-muted border-start border-secondary ps-2 ms-2 fs-6 d-none d-sm-inline" style={{ borderColor: 'rgba(255,255,255,0.2) !important' }}>
              {title}
            </span>
          )}
        </div>

        <div className="d-flex align-items-center gap-3">
          <span 
            className="badge rounded-pill px-3 py-2 text-uppercase" 
            style={{ 
              background: role === "admin" ? 'rgba(139, 92, 246, 0.15)' : 'rgba(59, 130, 246, 0.15)',
              border: role === "admin" ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid rgba(59, 130, 246, 0.3)',
              color: role === "admin" ? '#a78bfa' : '#93c5fd',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.05em'
            }}
          >
            ● {role}
          </span>

          <button
            className="btn btn-danger btn-sm"
            onClick={handleLogout}
            style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
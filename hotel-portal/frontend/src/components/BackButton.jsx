import { useNavigate, useLocation } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.pathname.startsWith("/admin")) {
      navigate("/admin");
    } else {
      navigate("/user");
    }
  };

  return (
    <button 
      onClick={handleBack} 
      className="btn btn-secondary mb-4 back-btn"
      style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        padding: '0.6rem 1.25rem',
        fontSize: '0.85rem',
        fontWeight: '600',
        borderRadius: '12px',
        color: '#94a3b8'
      }}
    >
      <span>←</span> Back to Dashboard
    </button>
  );
}

export default BackButton;

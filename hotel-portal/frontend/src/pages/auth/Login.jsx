import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });
      if (res.data && res.data.success) {
        const loggedInUser = res.data.user;
        if (loggedInUser.role !== role) {
          alert(`Selected role does not match the chosen login role.`);
          return;
        }
        localStorage.setItem("role", loggedInUser.role);
        if (loggedInUser.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
      } else {
        alert("Invalid Credentials");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login Failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card card">
        <div className="card-header text-center">
          <div className="mb-2" style={{ fontSize: '3rem' }}>✨</div>
          <h3 className="fw-bold mb-1" style={{ letterSpacing: '-0.02em' }}>Grand Luxe Hotel</h3>
          <p className="text-muted small">Management Portal</p>
        </div>

        <div className="card-body">
          <form onSubmit={handleLogin}>
            
            <div className="mb-4">
              <label className="form-label d-block text-center mb-3">Select Login Role</label>
              
              <div className="role-card-grid">
                <div 
                  className={`role-card ${role === "user" ? "active-user" : ""}`}
                  onClick={() => setRole("user")}
                >
                  <div className="role-icon">🏨</div>
                  <div className="role-title">Guest Portal</div>
                </div>
                
                <div 
                  className={`role-card ${role === "admin" ? "active-admin" : ""}`}
                  onClick={() => setRole("admin")}
                >
                  <div className="role-icon">👨‍💼</div>
                  <div className="role-title">Staff Admin</div>
                </div>
              </div>
            </div>

            <div className="mb-3">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-3 fw-bold"
              style={{
                borderRadius: '12px',
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              Sign In
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
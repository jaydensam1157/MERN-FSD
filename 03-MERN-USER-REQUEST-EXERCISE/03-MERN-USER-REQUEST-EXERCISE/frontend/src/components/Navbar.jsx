import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate("/login");
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Bank Loan Requests</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/requests">{user.role === "ADMIN" ? "All Requests" : "My Requests"}</Link>
            {user.role === "USER" && <Link to="/requests/new">New Request</Link>}
            {user.role === "ADMIN" && <Link to="/users">Users</Link>}
            <span className="user-name">{user.name}</span>
            <span className="badge">{user.role}</span>
            <button className="btn small outline" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

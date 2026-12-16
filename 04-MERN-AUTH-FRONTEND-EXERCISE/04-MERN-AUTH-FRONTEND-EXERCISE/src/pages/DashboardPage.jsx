import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getErrorInfo } from "../utils/getErrorInfo";
import ErrorMessage from "../components/ErrorMessage";

export default function DashboardPage() {
  const { user, logout, reloadProfile } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [reloading, setReloading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleReload = async () => {
    setError(null);
    setSuccess("");
    setReloading(true);
    try {
      await reloadProfile();
      setSuccess("Profile reloaded.");
    } catch (err) {
      const info = getErrorInfo(err);
      if (info.status !== 401) setError(info);
    } finally {
      setReloading(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate("/login", { replace: true });
  };

  if (!user) return null;

  return (
    <div className="card">
      <h1>{user.role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
      <ErrorMessage error={error} />
      {success && <div className="alert success">{success}</div>}

      <dl className="profile">
        <dt>Name</dt>
        <dd>{user.name}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Age</dt>
        <dd>{user.age}</dd>
        <dt>Role</dt>
        <dd>{user.role}</dd>
      </dl>

      <div className="row">
        <button className="btn" onClick={handleReload} disabled={reloading || loggingOut}>
          {reloading ? "Please wait..." : "Reload profile"}
        </button>
        <button className="btn danger" onClick={handleLogout} disabled={loggingOut}>
          {loggingOut ? "Please wait..." : "Logout"}
        </button>
      </div>
    </div>
  );
}

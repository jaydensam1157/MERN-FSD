import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function PublicOnlyRoute() {
  const { status } = useAuth();

  if (status === "loading") return <p className="center muted">Checking session...</p>;
  if (status === "authenticated") return <Navigate to="/dashboard" replace />;

  return <Outlet />;
}

import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { status, notice } = useAuth();

  if (status === "loading") return <p className="center muted">Checking session...</p>;
  if (status !== "authenticated") return <Navigate to="/login" replace state={notice} />;

  return <Outlet />;
}

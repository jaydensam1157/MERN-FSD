import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RequestList from "./pages/RequestList";
import RequestForm from "./pages/RequestForm";
import RequestDetail from "./pages/RequestDetail";
import Users from "./pages/Users";
import UserRequests from "./pages/UserRequests";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/requests" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/requests"
            element={
              <ProtectedRoute>
                <RequestList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/new"
            element={
              <ProtectedRoute roles={["USER"]}>
                <RequestForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests/:id"
            element={
              <ProtectedRoute>
                <RequestDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <Users />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:id/requests"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <UserRequests />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<p className="center muted">Page not found</p>} />
        </Routes>
      </main>
    </>
  );
}

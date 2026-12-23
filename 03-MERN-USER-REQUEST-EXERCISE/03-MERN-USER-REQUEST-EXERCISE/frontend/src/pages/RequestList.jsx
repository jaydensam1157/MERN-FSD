import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import ErrorBox from "../components/ErrorBox";
import RequestTable from "../components/RequestTable";
import { STATUSES } from "../format";

export default function RequestList() {
  const { user } = useAuth();
  const isAdmin = user.role === "ADMIN";
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = isAdmin ? api.allRequests : api.myRequests;
    load()
      .then((res) => setRequests(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [isAdmin]);

  if (loading) return <p className="center muted">Loading requests...</p>;

  const visible = filter === "ALL" ? requests : requests.filter((r) => r.status === filter);

  return (
    <div className="card">
      <div className="row-between">
        <h2>{isAdmin ? "All Loan Requests" : "My Loan Requests"} ({visible.length})</h2>
        <div className="row">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="ALL">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {!isAdmin && (
            <Link to="/requests/new" className="btn link-btn">New Request</Link>
          )}
        </div>
      </div>
      <ErrorBox error={error} />
      <RequestTable requests={visible} showUser={isAdmin} />
    </div>
  );
}

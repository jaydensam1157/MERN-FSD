import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import RequestTable from "../components/RequestTable";

export default function UserRequests() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([api.getUser(id), api.getUserRequests(id)])
      .then(([userRes, requestRes]) => {
        setCustomer(userRes.data);
        setRequests(requestRes.data);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="center muted">Loading...</p>;

  return (
    <div className="card">
      <h2>
        {customer ? `${customer.name}'s Requests` : "Requests"} ({requests.length})
      </h2>
      {customer && <p className="muted">{customer.email}</p>}
      <ErrorBox error={error} />
      <RequestTable requests={requests} />
      <p><Link to="/users">Back to users</Link></p>
    </div>
  );
}

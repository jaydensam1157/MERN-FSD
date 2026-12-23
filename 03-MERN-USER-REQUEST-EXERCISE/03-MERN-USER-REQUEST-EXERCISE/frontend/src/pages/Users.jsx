import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");

  const load = async () => {
    try {
      const res = await api.getUsers();
      setUsers(res.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (target) => {
    if (!window.confirm(`Delete ${target.name} and all their requests?`)) return;
    setError(null);
    setSuccess("");
    try {
      const res = await api.deleteUser(target._id);
      setSuccess(`${res.message} (${res.deletedRequests} requests removed)`);
      load();
    } catch (err) {
      setError(err);
    }
  };

  if (loading) return <p className="center muted">Loading users...</p>;

  return (
    <div className="card">
      <h2>All Users ({users.length})</h2>
      <ErrorBox error={error} />
      {success && <div className="alert success">{success}</div>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Role</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.age}</td>
                <td><span className="badge flat">{u.role}</span></td>
                <td>
                  <div className="row">
                    <Link to={`/users/${u._id}/requests`}>Requests</Link>
                    <button
                      className="btn small danger"
                      onClick={() => remove(u)}
                      disabled={u.role === "ADMIN"}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

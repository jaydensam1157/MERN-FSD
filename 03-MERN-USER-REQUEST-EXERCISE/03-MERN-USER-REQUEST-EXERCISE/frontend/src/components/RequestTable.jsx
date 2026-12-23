import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { money, formatDate } from "../format";

export default function RequestTable({ requests, showUser = false }) {
  if (requests.length === 0) return <p className="muted">No requests found.</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {showUser && <th>Customer</th>}
            <th>Loan type</th>
            <th>Amount</th>
            <th>Tenure</th>
            <th>Status</th>
            <th>Created</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {requests.map((item) => (
            <tr key={item._id}>
              {showUser && (
                <td>
                  {item.user && item.user.name ? item.user.name : "-"}
                  {item.user && item.user.email && (
                    <div className="muted small-text">{item.user.email}</div>
                  )}
                </td>
              )}
              <td>{item.loanType}</td>
              <td>{money(item.amount)}</td>
              <td>{item.tenureMonths} months</td>
              <td><StatusBadge status={item.status} /></td>
              <td>{formatDate(item.createdAt)}</td>
              <td><Link to={`/requests/${item._id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

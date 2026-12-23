import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../AuthContext";
import ErrorBox from "../components/ErrorBox";
import StatusBadge from "../components/StatusBadge";
import { LOAN_TYPES, money, formatDate } from "../format";

const EDITABLE = ["loanType", "amount", "tenureMonths", "purpose"];

export default function RequestDetail() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const [request, setRequest] = useState(null);
  const [form, setForm] = useState(null);
  const [decision, setDecision] = useState({ status: "APPROVED", remarks: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await api.getRequest(id);
      setRequest(res.data);
      setForm({
        loanType: res.data.loanType,
        amount: res.data.amount,
        tenureMonths: res.data.tenureMonths,
        purpose: res.data.purpose,
      });
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action) => {
    setError(null);
    setSuccess("");
    setBusy(true);
    try {
      const res = await action();
      setSuccess(res.message);
      await load();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <p className="center muted">Loading request...</p>;
  if (!request) {
    return (
      <div className="card">
        <ErrorBox error={error} />
        <Link to="/requests">Back to requests</Link>
      </div>
    );
  }

  const ownerId = request.user && request.user._id ? request.user._id : request.user;
  const isOwner = ownerId === me._id;
  const isAdmin = me.role === "ADMIN";
  const pending = request.status === "PENDING";

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleEdit = (e) => {
    e.preventDefault();
    const body = {};
    EDITABLE.forEach((key) => {
      if (String(form[key]) !== String(request[key])) {
        body[key] = key === "amount" || key === "tenureMonths" ? Number(form[key]) : form[key];
      }
    });
    if (Object.keys(body).length === 0) {
      setSuccess("");
      setError({ message: "Change at least one field before saving" });
      return;
    }
    run(() => api.updateRequest(id, body));
  };

  const handleCancel = () => {
    if (!window.confirm("Cancel this request? This cannot be undone.")) return;
    run(() => api.cancelRequest(id));
  };

  const handleDecision = (e) => {
    e.preventDefault();
    const body = { status: decision.status };
    if (decision.remarks.trim()) body.remarks = decision.remarks;
    run(() => api.decideRequest(id, body));
  };

  return (
    <div className="stack">
      <div className="card">
        <div className="row-between">
          <h2>Loan Request</h2>
          <StatusBadge status={request.status} />
        </div>
        <ErrorBox error={error} />
        {success && <div className="alert success">{success}</div>}

        <div className="details">
          <div><span>Loan type</span><strong>{request.loanType}</strong></div>
          <div><span>Amount</span><strong>{money(request.amount)}</strong></div>
          <div><span>Tenure</span><strong>{request.tenureMonths} months</strong></div>
          <div><span>Created</span><strong>{formatDate(request.createdAt)}</strong></div>
          <div className="wide"><span>Purpose</span><strong>{request.purpose}</strong></div>
          {request.user && request.user.name && (
            <div className="wide">
              <span>Customer</span>
              <strong>{request.user.name} ({request.user.email})</strong>
            </div>
          )}
          {request.reviewedBy && (
            <div className="wide">
              <span>Reviewed by</span>
              <strong>{request.reviewedBy.name} ({request.reviewedBy.email}) on {formatDate(request.reviewedAt)}</strong>
            </div>
          )}
          {request.remarks && (
            <div className="wide"><span>Remarks</span><strong>{request.remarks}</strong></div>
          )}
        </div>

        <Link to={isAdmin && request.user && request.user._id ? `/users/${request.user._id}/requests` : "/requests"}>
          Back
        </Link>
      </div>

      {!pending && (
        <div className="alert info">
          This request is {request.status} and can no longer be changed.
        </div>
      )}

      {pending && isOwner && (
        <div className="card">
          <h3>Edit details</h3>
          <form onSubmit={handleEdit}>
            <label>Loan type</label>
            <select name="loanType" value={form.loanType} onChange={handleChange}>
              {LOAN_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <label>Amount</label>
            <input name="amount" type="number" value={form.amount} onChange={handleChange} />
            <label>Tenure in months</label>
            <input name="tenureMonths" type="number" value={form.tenureMonths} onChange={handleChange} />
            <label>Purpose</label>
            <textarea name="purpose" rows="3" value={form.purpose} onChange={handleChange} />
            <div className="row">
              <button className="btn" disabled={busy}>Save changes</button>
              <button type="button" className="btn danger" disabled={busy} onClick={handleCancel}>
                Cancel request
              </button>
            </div>
          </form>
        </div>
      )}

      {pending && isAdmin && (
        <div className="card">
          <h3>Decision</h3>
          <form onSubmit={handleDecision}>
            <label>Decision</label>
            <select
              value={decision.status}
              onChange={(e) => setDecision({ ...decision, status: e.target.value })}
            >
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
            <label>
              Remarks {decision.status === "REJECTED" ? "(required)" : "(optional)"}
            </label>
            <textarea
              rows="3"
              value={decision.remarks}
              onChange={(e) => setDecision({ ...decision, remarks: e.target.value })}
            />
            <button className="btn" disabled={busy}>Submit decision</button>
          </form>
        </div>
      )}
    </div>
  );
}

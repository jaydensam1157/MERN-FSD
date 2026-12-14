import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";
import { LOAN_TYPES } from "../format";

export default function RequestForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    loanType: "HOME",
    amount: "",
    tenureMonths: "",
    purpose: "",
  });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await api.createRequest({
        loanType: form.loanType,
        amount: form.amount === "" ? undefined : Number(form.amount),
        tenureMonths: form.tenureMonths === "" ? undefined : Number(form.tenureMonths),
        purpose: form.purpose,
      });
      navigate(`/requests/${res.data._id}`);
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card narrow">
      <h2>New Loan Request</h2>
      <ErrorBox error={error} />
      <form onSubmit={handleSubmit}>
        <label>Loan type</label>
        <select name="loanType" value={form.loanType} onChange={handleChange}>
          {LOAN_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <label>Amount (₹10,000 to ₹1,00,00,000)</label>
        <input name="amount" type="number" value={form.amount} onChange={handleChange} />
        <label>Tenure in months (6 to 360)</label>
        <input name="tenureMonths" type="number" value={form.tenureMonths} onChange={handleChange} />
        <label>Purpose (10 to 200 characters)</label>
        <textarea name="purpose" rows="3" value={form.purpose} onChange={handleChange} />
        <button className="btn" disabled={busy}>{busy ? "Submitting..." : "Submit request"}</button>
      </form>
    </div>
  );
}

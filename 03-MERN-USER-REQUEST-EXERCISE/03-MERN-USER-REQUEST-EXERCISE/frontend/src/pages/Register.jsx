import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import ErrorBox from "../components/ErrorBox";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api.register({ ...form, age: form.age === "" ? undefined : Number(form.age) });
      navigate("/login", { state: { message: "Registered successfully. Please login." } });
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card narrow">
      <h2>Register</h2>
      <ErrorBox error={error} />
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={handleChange} />
        <small className="muted">Min 8 characters with uppercase, lowercase and a special character.</small>
        <label>Age</label>
        <input name="age" type="number" value={form.age} onChange={handleChange} />
        <button className="btn" disabled={busy}>{busy ? "Creating..." : "Register"}</button>
      </form>
      <p className="muted">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

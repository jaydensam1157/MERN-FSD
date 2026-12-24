import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validators";
import { getErrorInfo } from "../utils/getErrorInfo";
import ErrorMessage from "../components/ErrorMessage";

export default function LoginPage() {
  const { login, clearNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const sending = useRef(false);

  const [values, setValues] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const note = location.state?.message;
  const noteKind = location.state?.kind === "error" ? "error" : "success";

  useEffect(() => {
    clearNotice();
  }, [clearNotice]);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending.current) return;

    setServerError(null);
    const errors = validateLogin(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    sending.current = true;
    setSubmitting(true);
    try {
      await login(values.email.trim(), values.password);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setServerError(getErrorInfo(error));
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h1>Login</h1>
      {note && !serverError && <div className={`alert ${noteKind}`}>{note}</div>}
      <ErrorMessage error={serverError} />
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" value={values.email} onChange={handleChange} />
        {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}

        <label htmlFor="password">Password</label>
        <div className="password-row">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={values.password}
            onChange={handleChange}
          />
          <button
            type="button"
            className="btn small outline"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {fieldErrors.password && <p className="field-error">{fieldErrors.password}</p>}

        <button className="btn" disabled={submitting}>
          {submitting ? "Please wait..." : "Login"}
        </button>
      </form>
      <p className="muted">
        New customer? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

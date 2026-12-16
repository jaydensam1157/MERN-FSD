import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { validateRegister } from "../utils/validators";
import { getErrorInfo } from "../utils/getErrorInfo";
import ErrorMessage from "../components/ErrorMessage";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const sending = useRef(false);

  const [values, setValues] = useState({ name: "", email: "", password: "", age: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending.current) return;

    setServerError(null);
    const errors = validateRegister(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    sending.current = true;
    setSubmitting(true);
    try {
      await register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        age: Number(values.age),
      });
      navigate("/login", {
        replace: true,
        state: { message: "Registration successful. Please log in.", kind: "success" },
      });
    } catch (error) {
      setServerError(getErrorInfo(error));
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h1>Register</h1>
      <ErrorMessage error={serverError} />
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
        {fieldErrors.name && <p className="field-error">{fieldErrors.name}</p>}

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
        <p className="hint">At least 8 characters with an uppercase letter, a lowercase letter and a special character.</p>
        {fieldErrors.password && <p className="field-error">{fieldErrors.password}</p>}

        <label htmlFor="age">Age</label>
        <input id="age" name="age" type="number" value={values.age} onChange={handleChange} />
        {fieldErrors.age && <p className="field-error">{fieldErrors.age}</p>}

        <button className="btn" disabled={submitting}>
          {submitting ? "Please wait..." : "Register"}
        </button>
      </form>
      <p className="muted">
        Already registered? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

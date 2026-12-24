const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateName = (value) => {
  if (!value.trim()) return "Name is required";
  return "";
};

export const validateEmail = (value) => {
  if (!value.trim()) return "Email is required";
  if (!EMAIL_PATTERN.test(value.trim())) return "Please enter a valid email address";
  return "";
};

export const validatePassword = (value) => {
  if (!value) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter";
  if (!/[a-z]/.test(value)) return "Password must contain at least one lowercase letter";
  if (!/[^A-Za-z0-9\s]/.test(value)) return "Password must contain at least one special character";
  return "";
};

export const validateAge = (value) => {
  if (String(value).trim() === "") return "Age is required";
  const age = Number(value);
  if (!Number.isInteger(age)) return "Age must be a whole number";
  if (age < 18) return "Age must be 18 or above";
  return "";
};

export const validateLoginPassword = (value) => {
  if (!value) return "Password is required";
  return "";
};

const clean = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message));

export const validateRegister = (values) =>
  clean({
    name: validateName(values.name),
    email: validateEmail(values.email),
    password: validatePassword(values.password),
    age: validateAge(values.age),
  });

export const validateLogin = (values) =>
  clean({
    email: validateEmail(values.email),
    password: validateLoginPassword(values.password),
  });

export const money = (value) => "₹" + Number(value).toLocaleString("en-IN");

export const formatDate = (value) =>
  value ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "-";

export const LOAN_TYPES = ["HOME", "PERSONAL", "EDUCATION", "VEHICLE"];
export const STATUSES = ["PENDING", "APPROVED", "REJECTED", "CANCELLED"];

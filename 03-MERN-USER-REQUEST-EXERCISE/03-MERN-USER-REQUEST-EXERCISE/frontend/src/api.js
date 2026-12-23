const request = async (path, options = {}) => {
  const res = await fetch(`/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }

  if (!res.ok) {
    const err = new Error(data.message || "Something went wrong");
    err.status = res.status;
    err.errors = data.errors || [];
    throw err;
  }
  return data;
};

const send = (method, body) => ({ method, body: JSON.stringify(body) });

export const api = {
  register: (body) => request("/auth/register", send("POST", body)),
  login: (body) => request("/auth/login", send("POST", body)),
  logout: () => request("/auth/logout", { method: "POST" }),
  me: () => request("/auth/me"),

  createRequest: (body) => request("/requests", send("POST", body)),
  myRequests: () => request("/requests/my"),
  allRequests: () => request("/requests"),
  getRequest: (id) => request(`/requests/${id}`),
  updateRequest: (id, body) => request(`/requests/${id}`, send("PATCH", body)),
  cancelRequest: (id) => request(`/requests/${id}/cancel`, { method: "PATCH" }),
  decideRequest: (id, body) => request(`/requests/${id}/status`, send("PATCH", body)),

  getUsers: () => request("/users"),
  getUser: (id) => request(`/users/${id}`),
  getUserRequests: (id) => request(`/users/${id}/requests`),
  deleteUser: (id) => request(`/users/${id}`, { method: "DELETE" }),
};

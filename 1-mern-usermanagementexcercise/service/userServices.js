const API_URL = "/api/users";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}

export async function getUsers() {
  return request(API_URL);
}

export async function getUserById(id) {
  return request(`${API_URL}/${id}`);
}

export async function createUser(user) {
  return request(API_URL, {
    method: "POST",
    body: JSON.stringify(user),
  });
}

export async function updateUser(id, user) {
  return request(`${API_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(user),
  });
}

export async function deleteUser(id) {
  return request(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}

export default {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};

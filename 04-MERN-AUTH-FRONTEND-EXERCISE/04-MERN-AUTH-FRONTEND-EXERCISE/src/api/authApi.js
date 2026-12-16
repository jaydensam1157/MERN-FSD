import axiosClient from "./axiosClient";

export const registerUser = (body) =>
  axiosClient.post("/auth/register", body, { skipUnauthorized: true });

export const loginUser = (body) =>
  axiosClient.post("/auth/login", body, { skipUnauthorized: true });

export const getMe = (options = {}) =>
  axiosClient.get("/auth/me", options);

export const logoutUser = () =>
  axiosClient.post("/auth/logout", null, { skipUnauthorized: true });

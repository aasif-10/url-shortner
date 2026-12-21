import apiClient from "../../../lib/apiClient";

const register = async (name, email, password) => {
  const response = await apiClient.post("/auth/register", {
    name,
    email,
    password,
  });

  return response.data;
};

const login = async (email, password) => {
  const response = await apiClient.post("/auth/login", {
    email,
    password,
  });

  return response.data;
};

const logout = async () => {
  const response = await apiClient.get("/auth/logout");
  return response.data;
};

const genAccessToken = async (refreshToken) => {
  const response = await apiClient.post("/auth/refresh", {
    refreshToken,
  });
  return response.data;
};

const getMe = async () => {
  const response = await apiClient.get("/auth/get-me");
  return response.data;
};

export { register, login, logout, genAccessToken, getMe };

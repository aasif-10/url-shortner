import apiClient from "../../../lib/apiClient";

const createShortUrl = async (url) => {
  const response = await apiClient.post("/urls/create", {
    url,
  });
  return response.data.createdUrl;
};

const createShortUrlWithSlug = async (url, slug) => {
  const response = await apiClient.post(`/urls/create/${slug}`, {
    url,
  });
  return response.data.createdUrl;
};

const getUrls = async () => {
  const response = await apiClient.get("/urls/");
  return response.data.urls;
};

const getStats = async () => {
  const response = await apiClient.get("/urls/stats");
  return response.data;
};

const deleteUrl = async (id) => {
  const response = await apiClient.delete(`/urls/${id}`);
  return response.data;
};

export { createShortUrl, createShortUrlWithSlug, getUrls, getStats, deleteUrl };

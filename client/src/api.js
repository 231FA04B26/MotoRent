// src/api.js
import axios from "axios";

export const BASE_URL = "http://localhost:5000"; // change when deployed

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL + "/api",
});

// Attach token from localStorage to each request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // stored as string
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

import axios from "axios";

const API_BASE = "http://localhost:8085/api/auth";

export const registerUser = (data: {
  fullName: string;
  email: string;
  password: string;
}) => {
  return axios.post(`${API_BASE}/register`, data);
};

export const loginUser = (data: {
  email: string;
  password: string;
}) => {
  return axios.post(`${API_BASE}/login`, data);
};


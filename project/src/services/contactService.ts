import axios from "axios";

const API_BASE = "http://localhost:8085/api/contact";

export const sendContactMessage = (data: {
  name: string;
  email: string;
  message: string;
}) => {
  return axios.post(API_BASE, data);
};
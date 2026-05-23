import axios from "axios";

const API_BASE = "http://localhost:8085/api/bookings";


export const createBooking = (data: {
  fullName: string;
  email: string;
  phone: string;
  fortId: string;
  numberOfPeople: number;
  packageType: string;
  travelDate: string;
  specialRequests: string;
}) => {
  return axios.post(API_BASE, data);
};
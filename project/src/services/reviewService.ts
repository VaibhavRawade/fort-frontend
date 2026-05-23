import axios from "axios";

const API_BASE = "http://localhost:8085/api/reviews";

// ✅ Type for Review
export interface Review {
  id?: number;
  name: string;
  rating: number;
  text: string;
  created_at?: string;
}

// ✅ GET - Fetch all reviews
export const getReviews = async (): Promise<Review[]> => {
  const response = await axios.get(API_BASE);
  return response.data;
};

// ✅ POST - Create review
export const createReview = async (data: Review): Promise<string> => {
  const response = await axios.post(API_BASE, data);
  return response.data;
};
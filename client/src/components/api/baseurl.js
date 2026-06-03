import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/";

const axiosInstance = axios.create({
  baseURL: baseURL,
});
export const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
      Authorization: `Bearer ${token}`
    }
    : {};
};
export default axiosInstance;
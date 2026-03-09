// Axios or Fetch configuration
import axios from "axios";

//create an axios instance
const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1/",
  withCredentials: true, // ✅ Ensures cookies are sent
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;

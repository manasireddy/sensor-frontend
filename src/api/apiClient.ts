import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://sensor-backend-1-1l88.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
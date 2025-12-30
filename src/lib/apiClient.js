import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL,
  timeout: 10000,
});

// Request interceptor to inject Authorization header
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor with 429 retry handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Check if 429 Too Many Requests and we haven't retried yet
    if (error.response && error.response.status === 429 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Wait for 1 second before retrying
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      return apiClient(originalRequest);
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;

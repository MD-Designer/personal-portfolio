import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
  
});



api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;

    // توکن منقضی شده، به جز خود لاگین و me
    if (
      status === 401 &&
      !url?.includes("/auth/login") &&
      !url?.includes("/auth/me")
    ) {
      window.location.href = "/admin/login";
    }

    return Promise.reject(error);
  },
);

export default api;
import axios from "axios";
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api" });
api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
export const errMsgs = (e) => e.response?.data?.details?.map((d) => d.message) || [e.response?.data?.message || "Something went wrong"];
export default api;

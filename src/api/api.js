import axios from "axios";
import i18n from "../i18n";

const server = "http://localhost:3000";

const api = axios.create({
  baseURL: server,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(
  (config) => {
    const currentLanguage = i18n.language || "en";
    config.headers["Accept-Language"] = currentLanguage;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
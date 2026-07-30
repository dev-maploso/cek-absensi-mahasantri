import axios, { type AxiosInstance } from "axios";
import { API } from "@/constants/api";

const api: AxiosInstance = axios.create({
  baseURL: API.BASE_URL,
  timeout: API.TIMEOUT,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default api;
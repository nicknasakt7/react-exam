import axios from 'axios';
import { useAuthStore } from '../stores/useAuthStore';

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

axiosInstance.interceptors.request.use(config => {
  const token = useAuthStore.getState().accessToken;

  //   console.log('token', token);

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

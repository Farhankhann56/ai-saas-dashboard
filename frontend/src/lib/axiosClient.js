import axios from 'axios';
import { axiosConfig } from '../config/axios.config';
import { storage } from './storage';
import { logger } from './logger';

const axiosClient = axios.create(axiosConfig);

// Attach the JWT access token to every outgoing request, if one exists.
axiosClient.interceptors.request.use(
  (config) => {
    const token = storage.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize error responses and handle 401s in one place.
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message || 'Something went wrong';

    if (status === 401) {
      // Access token invalid/expired — clear local session.
      // The AuthContext listens for this via the storage event/callback pattern
      // rather than importing the router here, to avoid circular imports.
      storage.clearSession();
    }

    logger.error(`[API ${status ?? 'ERR'}] ${message}`);

    return Promise.reject({
      status: status ?? 0,
      message,
      errors: error.response?.data?.errors ?? null,
    });
  }
);

export default axiosClient;

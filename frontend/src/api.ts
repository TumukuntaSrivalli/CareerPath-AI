import axios from 'axios';

const getApiBaseUrl = (): string => {
  const rawEnv = (import.meta.env.VITE_API_URL || '').trim();
  if (rawEnv) {
    let normalized = rawEnv.replace(/\/+$/, '');
    if (!/^https?:\/\//i.test(normalized)) {
      normalized = `https://${normalized}`;
    }
    if (!normalized.endsWith('/api')) {
      normalized = `${normalized}/api`;
    }
    try {
      new URL(normalized);
      return normalized;
    } catch {
      // Fall through to safe local default if malformed
    }
  }
  if (
    typeof window !== 'undefined' &&
    window.location.hostname &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    return `${window.location.protocol}//${window.location.hostname}:8000/api`;
  }
  return 'http://127.0.0.1:8000/api';
};

export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to attach Bearer token automatically
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('careerpath_token') || sessionStorage.getItem('careerpath_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to format error messages
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let msg = 'An unexpected error occurred.';
    if (error.response?.data?.detail) {
      if (typeof error.response.data.detail === 'string') {
        msg = error.response.data.detail;
      } else if (Array.isArray(error.response.data.detail)) {
        // Pydantic validation errors list
        msg = error.response.data.detail.map((d: any) => d.msg || JSON.stringify(d)).join('; ');
      } else {
        msg = JSON.stringify(error.response.data.detail);
      }
    } else if (error.response?.data?.message) {
      msg = error.response.data.message;
    } else if (error.message) {
      msg = error.message;
    }
    return Promise.reject(new Error(msg));
  }
);

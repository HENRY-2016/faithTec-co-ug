import axios from 'axios';
import { getToken, isTokenValid, isTokenExpiringSoon, refreshAuthToken, logout } from './authHelpers';
import { APP_URL } from "./Env";

// Create axios instance
const api = axios.create({
    baseURL: APP_URL,
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Request interceptor to add auth token and handle token refresh
api.interceptors.request.use(
    async (config) => {
        const token = getToken();
        if (token) {
            // Check if token is about to expire
            if (isTokenExpiringSoon() && !config.url.includes('/auth/refresh')) {
                if (!isRefreshing) {
                    isRefreshing = true;
                    try {
                        const newToken = await refreshAuthToken();
                        config.headers.Authorization = `Bearer ${newToken}`;
                        processQueue(null, newToken);
                    } catch (error) {
                        processQueue(error, null);
                        logout();
                        window.location.href = '/login';
                        return Promise.reject(error);
                    } finally {
                        isRefreshing = false;
                    }
                } else {
                    // If token is already being refreshed, queue the request
                    return new Promise((resolve, reject) => {
                        failedQueue.push({ resolve, reject });
                    }).then(token => {
                        config.headers.Authorization = `Bearer ${token}`;
                        return config;
                    }).catch(err => {
                        return Promise.reject(err);
                    });
                }
            } else {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle token refresh on 401 errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            if (originalRequest.url.includes('/auth/refresh')) {
                // Refresh token failed, logout user
                logout();
                window.location.href = '/login';
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            if (!isRefreshing) {
                isRefreshing = true;
                try {
                    const newToken = await refreshAuthToken();
                    // Update the original request with new token
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    // Process queued requests
                    processQueue(null, newToken);
                    // Retry the original request
                    return api(originalRequest);
                } catch (refreshError) {
                    processQueue(refreshError, null);
                    logout();
                    window.location.href = '/login';
                    return Promise.reject(refreshError);
                } finally {
                    isRefreshing = false;
                }
            } else {
                // If token is already being refreshed, queue the request
                return new Promise((resolve, reject) => {
                    failedQueue.push({
                        resolve: (token) => {
                            originalRequest.headers.Authorization = `Bearer ${token}`;
                            resolve(api(originalRequest));
                        },
                        reject
                    });
                });
            }
        }

        return Promise.reject(error);
    }
);

// Add timeout
api.defaults.timeout = 10000;

// Add request timeout handling
api.interceptors.request.use(
    config => {
        config.timeout = config.timeout || 10000;
        return config;
    },
    error => Promise.reject(error)
);

export default api;
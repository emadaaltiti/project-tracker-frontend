import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL;

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));
        if (token && user) {
            if (token) config.headers.Authorization = `Bearer ${token}`;
            if (user?.organizationId) config.headers['X-Organization-Id'] = user.organizationId;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;

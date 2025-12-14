import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth Service
export const authService = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (email, password, name) => {
        const response = await api.post('/auth/register', { email, password, name });
        return response.data;
    },
};

// Sweet Service
export const sweetService = {
    getAll: async () => {
        const response = await api.get('/sweets');
        return response.data.sweets;
    },

    search: async (params) => {
        const response = await api.get('/sweets/search', { params });
        return response.data.sweets;
    },

    create: async (sweetData) => {
        const response = await api.post('/sweets', sweetData);
        return response.data.sweet;
    },

    update: async (id, sweetData) => {
        const response = await api.put(`/sweets/${id}`, sweetData);
        return response.data.sweet;
    },

    delete: async (id) => {
        const response = await api.delete(`/sweets/${id}`);
        return response.data;
    },

    purchase: async (id, quantity) => {
        const response = await api.post(`/sweets/${id}/purchase`, { quantity });
        return response.data.sweet;
    },

    restock: async (id, quantity) => {
        const response = await api.post(`/sweets/${id}/restock`, { quantity });
        return response.data.sweet;
    },
};

export default api;

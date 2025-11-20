import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const linkService = {
  // Create a new short link
  createLink: async (targetUrl, shortCode = null) => {
    const payload = { targetUrl };
    if (shortCode) {
      payload.shortCode = shortCode;
    }
    const response = await api.post('/api/links', payload);
    return response.data;
  },

  getAllLinks: async (search = '') => {
    const params = search ? { search } : {};
    const response = await api.get('/api/links', { params });
    return response.data;
  },

  getLinkByCode: async (code) => {
    const response = await api.get(`/api/links/${code}`);
    return response.data;
  },
  
  deleteLink: async (code) => {
    const response = await api.delete(`/api/links/${code}`);
    return response.data;
  },
};

export default api;


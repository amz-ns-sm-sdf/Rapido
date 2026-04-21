import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE_URL });

export const adminAPI = {
  getStats: () => api.get('/admin/stats').then(r => r.data),
  getUsers: () => api.get('/admin/users').then(r => r.data),
  getCaptains: () => api.get('/admin/captains').then(r => r.data),
  getRides: () => api.get('/admin/rides').then(r => r.data),
  getAnalytics: () => api.get('/admin/analytics').then(r => r.data),
  updateUser: (id, data) => api.patch(`/admin/users/${id}`, data).then(r => r.data),
  updateCaptain: (id, data) => api.patch(`/admin/captains/${id}`, data).then(r => r.data),
};

export default api;

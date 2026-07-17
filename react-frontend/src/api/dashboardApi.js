import api from './axiosConfig';
export const getDashboardStats = () => api.get('/dashboard/stats');

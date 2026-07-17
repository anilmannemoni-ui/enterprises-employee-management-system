import api from './axiosConfig';
export const getAllRoles = () => api.get('/roles/users');
export const assignRole = (userId, role) => api.put(`/roles/users/${userId}`, { role });

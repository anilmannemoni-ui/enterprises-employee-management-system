import api from './axiosConfig';
export const getAllPerformances = () => api.get('/performances');
export const getPerformanceByEmployee = (empId) => api.get(`/performances/employee/${empId}`);
export const createPerformance = (data) => api.post('/performances', data);
export const updatePerformance = (id, data) => api.put(`/performances/${id}`, data);
export const deletePerformance = (id) => api.delete(`/performances/${id}`);

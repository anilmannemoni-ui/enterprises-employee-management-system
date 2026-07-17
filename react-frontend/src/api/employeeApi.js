import api from './axiosConfig';

export const getEmployees = (search) =>
  api.get('/employees', { params: { search } });

export const getEmployee = (id) => api.get(`/employees/${id}`);

export const createEmployee = (data) => api.post('/employees', data);

export const updateEmployee = (id, data) => api.put(`/employees/${id}`, data);

export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

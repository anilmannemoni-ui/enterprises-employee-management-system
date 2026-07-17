import api from './axiosConfig';

export const getSalaries = () => api.get('/salaries');
export const getSalariesByEmployee = (employeeId) => api.get(`/salaries/employee/${employeeId}`);
export const createSalary = (data) => api.post('/salaries', data);
export const deleteSalary = (id) => api.delete(`/salaries/${id}`);

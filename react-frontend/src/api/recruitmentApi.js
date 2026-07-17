import api from './axiosConfig';
export const getAllRecruitments = () => api.get('/recruitments');
export const createRecruitment = (data) => api.post('/recruitments', data);
export const updateRecruitment = (id, data) => api.put(`/recruitments/${id}`, data);
export const deleteRecruitment = (id) => api.delete(`/recruitments/${id}`);

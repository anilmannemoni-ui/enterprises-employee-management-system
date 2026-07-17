import api from './axiosConfig';

export const getMyLeaves = () => api.get('/leaves');
export const getAllLeaves = (status) => api.get('/leaves', { params: status ? { status } : {} });
export const applyLeave = (data) => api.post('/leaves', data);
export const updateLeaveStatus = (id, status) => api.patch(`/leaves/${id}/status`, { status });
export const getPendingLeaves = () => api.get('/leaves', { params: { status: 'PENDING' } });

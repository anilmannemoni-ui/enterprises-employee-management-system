import api from './axiosConfig';

export const markAttendance = (data) => api.post('/attendance', data);
export const getMyAttendance = (employeeId) => api.get(`/attendance/employee/${employeeId}`);
export const getAllAttendance = (date) => api.get('/attendance', { params: date ? { date } : {} });
export const getAttendanceByEmployee = (employeeId) => api.get(`/attendance/employee/${employeeId}`);

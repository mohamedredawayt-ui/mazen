import axios from 'axios';

// استخدم هذا الرابط بعد نشر السيرفر
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Bookings API
export const getHourlyBookings = () => api.get('/api/bookings/hourly');
export const getHourlyBooking = (id) => api.get(`/api/bookings/hourly/${id}`);
export const updateBookingStatus = (id, data) => api.put(`/api/bookings/hourly/${id}/status`, data);
export const deleteBooking = (id) => api.delete(`/api/bookings/hourly/${id}`);
export const getBookingsByStatus = (status) => api.get(`/api/bookings/status/${status}`);
export const getMonthlyContracts = () => api.get('/api/bookings/monthly');

// Workers API
export const getWorkers = () => api.get('/api/workers');
export const getWorker = (id) => api.get(`/api/workers/${id}`);
export const createWorker = (data) => api.post('/api/workers', data);
export const updateWorker = (id, data) => api.put(`/api/workers/${id}`, data);
export const deleteWorker = (id) => api.delete(`/api/workers/${id}`);

// Stats API
export const getStats = () => api.get('/api/stats');
export const getStatsRange = (start, end) => api.get(`/api/stats/range?start_date=${start}&end_date=${end}`);

// Visitors API
export const getVisitors = (limit) => api.get(`/api/visitors?limit=${limit || 50}`);
export const getVisitorStats = () => api.get('/api/visitors/stats');

export default api;
